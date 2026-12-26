<script lang="ts">
	import type { BezierGeom } from '#lib/graph.js';

	export interface ComputedEdge {
		readonly idx: number;
		readonly label: string;
		readonly isCross: boolean;
		readonly isIncoming: boolean;
		readonly isOutgoing: boolean;
		readonly isActive: boolean;
		readonly visible: boolean;
		readonly geom: BezierGeom;
	}

	let {
		width,
		height,
		edges,
		hasActiveNode,
		layer = 'background'
	}: {
		width: number;
		height: number;
		edges: readonly ComputedEdge[];
		hasActiveNode: boolean;
		layer?: 'background' | 'foreground';
	} = $props();

	const shown = $derived(
		edges.filter((e) => (layer === 'foreground' ? e.isActive : !e.isActive))
	);
</script>

<svg {width} {height} class="pointer-events-none absolute inset-0 overflow-visible">
	{#if layer === 'background'}
		<defs>
			<marker id="arrow-muted" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
				<path d="M 0 1 L 10 5 L 0 9 z" fill="#94a3b8" />
			</marker>
			<marker id="arrow-in" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
				<path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981" />
			</marker>
			<marker id="arrow-out" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
				<path d="M 0 1 L 10 5 L 0 9 z" fill="#f59e0b" />
			</marker>
		</defs>
	{/if}

	{#each shown as edge (edge.idx)}
		{#if edge.visible}
			{@const stroke = edge.isIncoming ? '#10b981' : edge.isOutgoing ? '#f59e0b' : '#94a3b8'}
			{@const marker = edge.isIncoming ? 'url(#arrow-in)' : edge.isOutgoing ? 'url(#arrow-out)' : 'url(#arrow-muted)'}
			{@const sw = edge.isActive ? 2.6 : edge.isCross ? 1.5 : 1.15}
			{@const op = edge.isActive ? 0.96 : hasActiveNode ? 0.16 : edge.isCross ? 0.44 : 0.35}
			<path
				d={edge.geom.d}
				fill="none"
				{stroke}
				stroke-width={sw}
				stroke-opacity={op}
				stroke-dasharray={edge.isActive ? undefined : edge.isCross ? '5 4' : undefined}
				marker-end={marker}
			/>
		{/if}
	{/each}

	{#each shown as edge (edge.idx)}
		{#if edge.visible && edge.isActive && edge.label}
			{@const pillW = Math.max(48, edge.label.length * 6.6 + 16)}
			<g transform="translate({edge.geom.mx}, {edge.geom.my})">
				<rect
					x={-pillW / 2}
					y="-9"
					width={pillW}
					height="18"
					rx="9"
					fill={edge.isIncoming ? '#ecfdf5' : '#fffbeb'}
					stroke={edge.isIncoming ? '#10b981' : '#f59e0b'}
					stroke-width="1"
				/>
				<text
					text-anchor="middle"
					dominant-baseline="central"
					font-size="9.5"
					font-weight="600"
					font-family="ui-monospace, SFMono-Regular, Menlo, monospace"
					fill={edge.isIncoming ? '#065f46' : '#92400e'}
				>
					{edge.label}
				</text>
			</g>
		{/if}
	{/each}
</svg>
