import type { AtlasGraph, EdgeDef, GroupDef, NodeDef } from './types';
import { fail } from './utils';

export const GROUP_HEADER_H = 74;

export interface BezierGeom {
	readonly d: string;
	readonly mx: number;
	readonly my: number;
}

export interface NodeConnection {
	readonly node: NodeDef;
	readonly label: string;
}

export function buildGroupMap(groups: readonly GroupDef[]): ReadonlyMap<string, GroupDef> {
	const map = new Map<string, GroupDef>();
	for (const g of groups) {
		if (map.has(g.id)) fail(`Duplicate group id: "${g.id}"`);
		map.set(g.id, g);
	}
	return map;
}

export function buildNodeMap(nodes: readonly NodeDef[]): ReadonlyMap<string, NodeDef> {
	const map = new Map<string, NodeDef>();
	for (const n of nodes) {
		if (map.has(n.id)) fail(`Duplicate node id: "${n.id}"`);
		map.set(n.id, n);
	}
	return map;
}

export function requireGroup(map: ReadonlyMap<string, GroupDef>, id: string): GroupDef {
	const g = map.get(id);
	if (!g) fail(`Unknown group id: "${id}"`);
	return g;
}

export function requireNode(map: ReadonlyMap<string, NodeDef>, id: string): NodeDef {
	const n = map.get(id);
	if (!n) fail(`Unknown node id: "${id}"`);
	return n;
}

function overlaps(a: NodeDef, b: NodeDef): boolean {
	return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

/**
 * Validates structural and geometric invariants of the atlas at startup.
 * Throws early and loudly on any broken reference, overflow, or overlap.
 */
export function validateAtlas(atlas: AtlasGraph): AtlasGraph {
	const groupMap = buildGroupMap(atlas.groups);
	const nodeMap = buildNodeMap(atlas.nodes);

	for (const n of atlas.nodes) {
		const g = requireGroup(groupMap, n.group);
		if (
			n.x < g.x ||
			n.y < g.y + GROUP_HEADER_H ||
			n.x + n.w > g.x + g.w ||
			n.y + n.h > g.y + g.h
		) {
			fail(`Node "${n.id}" overflows group "${g.id}" bounds`);
		}
	}

	for (let i = 0; i < atlas.nodes.length; i++) {
		for (let j = i + 1; j < atlas.nodes.length; j++) {
			const a = atlas.nodes[i]!;
			const b = atlas.nodes[j]!;
			if (overlaps(a, b)) {
				fail(`Nodes "${a.id}" and "${b.id}" overlap on canvas`);
			}
		}
	}

	for (const e of atlas.edges) {
		requireNode(nodeMap, e.from);
		requireNode(nodeMap, e.to);
		if (e.from === e.to) fail(`Self-loop edge on "${e.from}"`);
	}

	return atlas;
}

export function computeEdgePath(fromNode: NodeDef, toNode: NodeDef): BezierGeom {
	const fx = fromNode.x + fromNode.w / 2;
	const fy = fromNode.y + fromNode.h / 2;
	const tx = toNode.x + toNode.w / 2;
	const ty = toNode.y + toNode.h / 2;
	const dx = tx - fx;
	const dy = ty - fy;

	if (Math.abs(dx) >= Math.abs(dy) * 0.7) {
		const dir = dx >= 0 ? 1 : -1;
		const x1 = dx >= 0 ? fromNode.x + fromNode.w : fromNode.x;
		const x2 = dx >= 0 ? toNode.x : toNode.x + toNode.w;
		const bend = Math.max(42, Math.abs(x2 - x1) * 0.44);
		const c1x = x1 + bend * dir;
		const c2x = x2 - bend * dir;
		return {
			d: `M ${x1} ${fy} C ${c1x} ${fy}, ${c2x} ${ty}, ${x2} ${ty}`,
			mx: (x1 + 3 * c1x + 3 * c2x + x2) / 8,
			my: (fy + 3 * fy + 3 * ty + ty) / 8
		};
	}

	const dir = dy >= 0 ? 1 : -1;
	const y1 = dy >= 0 ? fromNode.y + fromNode.h : fromNode.y;
	const y2 = dy >= 0 ? toNode.y : toNode.y + toNode.h;
	const bend = Math.max(36, Math.abs(y2 - y1) * 0.44);
	const c1y = y1 + bend * dir;
	const c2y = y2 - bend * dir;
	return {
		d: `M ${fx} ${y1} C ${fx} ${c1y}, ${tx} ${c2y}, ${tx} ${y2}`,
		mx: (fx + 3 * fx + 3 * tx + tx) / 8,
		my: (y1 + 3 * c1y + 3 * c2y + y2) / 8
	};
}

export function getIncoming(
	nodeId: string,
	edges: readonly EdgeDef[],
	nodeMap: ReadonlyMap<string, NodeDef>
): NodeConnection[] {
	return edges
		.filter((e) => e.to === nodeId)
		.map((e) => ({ node: requireNode(nodeMap, e.from), label: e.label }));
}

export function getOutgoing(
	nodeId: string,
	edges: readonly EdgeDef[],
	nodeMap: ReadonlyMap<string, NodeDef>
): NodeConnection[] {
	return edges
		.filter((e) => e.from === nodeId)
		.map((e) => ({ node: requireNode(nodeMap, e.to), label: e.label }));
}
