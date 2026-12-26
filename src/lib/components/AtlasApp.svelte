<script lang="ts">
	import { onMount } from 'svelte';
	import { FileCode2, Maximize2, ZoomIn, ZoomOut } from '@lucide/svelte';
	import { ATLAS } from '#lib/data/index.js';
	import {
		buildGroupMap,
		buildNodeMap,
		computeEdgePath,
		getIncoming,
		getOutgoing,
		requireGroup,
		requireNode
	} from '#lib/graph.js';
	import type { EdgeMode, GroupDef, NodeDef, NodeKind, ViewMode } from '#lib/types.js';
	import { assertNever } from '#lib/utils.js';
	import AtlasEdges, { type ComputedEdge } from './AtlasEdges.svelte';
	import AtlasNodeCard from './AtlasNodeCard.svelte';
	import AtlasToolbar from './AtlasToolbar.svelte';
	import FilterBar from './FilterBar.svelte';
	import Inspector from './Inspector.svelte';
	import LegendCard from './LegendCard.svelte';
	import ListView from './ListView.svelte';

	const groupMap = buildGroupMap(ATLAS.groups);
	const nodeMap = buildNodeMap(ATLAS.nodes);

	let view = $state<ViewMode>('map');
	let search = $state('');
	let kindFilter = $state<'all' | NodeKind>('all');
	let edgeMode = $state<EdgeMode>('smart');
	let selectedId = $state<string | null>('mvqpf');
	let hoveredId = $state<string | null>(null);

	let scale = $state(0.6);
	let panX = $state(24);
	let panY = $state(20);
	let isDragging = $state(false);
	let dragStart = { x: 0, y: 0, panX: 0, panY: 0 };
	let dragMoved = false;
	let viewportEl = $state<HTMLDivElement | null>(null);

	const matchingIds = $derived.by(() => {
		const q = search.trim().toLowerCase();
		const s = new Set<string>();
		for (const n of ATLAS.nodes) {
			const okKind = kindFilter === 'all' || n.kind === kindFilter;
			const g = requireGroup(groupMap, n.group);
			const okQuery =
				!q ||
				n.name.toLowerCase().includes(q) ||
				n.tagline.toLowerCase().includes(q) ||
				n.eli5.toLowerCase().includes(q) ||
				n.details.toLowerCase().includes(q) ||
				n.code.toLowerCase().includes(q) ||
				g.title.toLowerCase().includes(q) ||
				n.helpers.some((h) => h.toLowerCase().includes(q));
			if (okKind && okQuery) s.add(n.id);
		}
		return s;
	});

	const filteredNodes = $derived(ATLAS.nodes.filter((n) => matchingIds.has(n.id)));
	const activeId = $derived(hoveredId ?? selectedId);

	const relatedSet = $derived.by(() => {
		const s = new Set<string>();
		if (!activeId) return s;
		s.add(activeId);
		for (const e of ATLAS.edges) {
			if (e.from === activeId) s.add(e.to);
			if (e.to === activeId) s.add(e.from);
		}
		return s;
	});

	const incomingForActive = $derived.by(() => {
		const s = new Set<string>();
		if (!activeId) return s;
		for (const e of ATLAS.edges) if (e.to === activeId) s.add(e.from);
		return s;
	});

	const outgoingForActive = $derived.by(() => {
		const s = new Set<string>();
		if (!activeId) return s;
		for (const e of ATLAS.edges) if (e.from === activeId) s.add(e.to);
		return s;
	});

	const selectedNode = $derived(selectedId ? requireNode(nodeMap, selectedId) : null);
	const selectedGroup = $derived(selectedNode ? requireGroup(groupMap, selectedNode.group) : null);
	const selectedIncoming = $derived(
		selectedId ? getIncoming(selectedId, ATLAS.edges, nodeMap) : []
	);
	const selectedOutgoing = $derived(
		selectedId ? getOutgoing(selectedId, ATLAS.edges, nodeMap) : []
	);

	function isEdgeVisible(mode: EdgeMode, isCross: boolean, isActive: boolean): boolean {
		switch (mode) {
			case 'all':
				return true;
			case 'cross':
				return isCross || isActive;
			case 'smart':
				return activeId ? isActive : isCross;
			case 'none':
				return false;
			default:
				return assertNever(mode, 'EdgeMode');
		}
	}

	const computedEdges = $derived<ComputedEdge[]>(
		ATLAS.edges.map((e, idx) => {
			const fromNode = requireNode(nodeMap, e.from);
			const toNode = requireNode(nodeMap, e.to);
			const isCross = fromNode.group !== toNode.group;
			const isIncoming = activeId !== null && e.to === activeId;
			const isOutgoing = activeId !== null && e.from === activeId;
			const isActive = isIncoming || isOutgoing;
			const bothMatch = matchingIds.has(e.from) && matchingIds.has(e.to);
			const visible = isEdgeVisible(edgeMode, isCross, isActive) && (bothMatch || isActive);
			return {
				idx,
				label: e.label,
				isCross,
				isIncoming,
				isOutgoing,
				isActive,
				visible,
				geom: computeEdgePath(fromNode, toNode)
			};
		})
	);

	function fitToView() {
		if (!viewportEl) return;
		const rect = viewportEl.getBoundingClientRect();
		const availW = Math.max(320, rect.width - (selectedId ? 440 : 0));
		const sx = (availW - 40) / ATLAS.canvasW;
		const sy = (rect.height - 60) / ATLAS.canvasH;
		scale = Math.max(0.24, Math.min(1, Math.min(sx, sy)));
		panX = (availW - ATLAS.canvasW * scale) / 2;
		panY = (rect.height - 20 - ATLAS.canvasH * scale) / 2;
	}

	function focusBox(box: GroupDef) {
		if (!viewportEl) return;
		const rect = viewportEl.getBoundingClientRect();
		const availW = Math.max(320, rect.width - (selectedId ? 440 : 0));
		const targetScale = Math.max(
			0.38,
			Math.min(1.05, Math.min((availW - 70) / box.w, (rect.height - 90) / box.h))
		);
		scale = targetScale;
		panX = availW / 2 - (box.x + box.w / 2) * scale;
		panY = rect.height / 2 - (box.y + box.h / 2) * scale;
	}

	function focusNode(node: NodeDef) {
		view = 'map';
		requestAnimationFrame(() => {
			if (!viewportEl) return;
			const rect = viewportEl.getBoundingClientRect();
			const availW = Math.max(320, rect.width - 440);
			scale = Math.max(scale, 0.85);
			panX = availW / 2 - (node.x + node.w / 2) * scale;
			panY = rect.height / 2 - (node.y + node.h / 2) * scale;
		});
	}

	function selectNode(id: string) {
		const node = requireNode(nodeMap, id);
		selectedId = id;
		if (view === 'map' && viewportEl) {
			const rect = viewportEl.getBoundingClientRect();
			const availW = Math.max(320, rect.width - 440);
			const sx = panX + (node.x + node.w / 2) * scale;
			const sy = panY + (node.y + node.h / 2) * scale;
			if (sx > availW - 40 || sx < 40 || sy > rect.height - 60 || sy < 30) {
				focusNode(node);
			}
		}
	}

	function zoomBy(factor: number) {
		if (!viewportEl) return;
		const rect = viewportEl.getBoundingClientRect();
		const cx = (rect.width - (selectedId ? 440 : 0)) / 2;
		const cy = rect.height / 2;
		const next = Math.max(0.22, Math.min(1.65, scale * factor));
		panX = cx - ((cx - panX) / scale) * next;
		panY = cy - ((cy - panY) / scale) * next;
		scale = next;
	}

	function onWheel(e: WheelEvent) {
		if (view !== 'map' || !viewportEl) return;
		e.preventDefault();
		const rect = viewportEl.getBoundingClientRect();
		const mx = e.clientX - rect.left;
		const my = e.clientY - rect.top;
		const next = Math.max(0.22, Math.min(1.65, scale * (e.deltaY < 0 ? 1.1 : 0.9)));
		panX = mx - ((mx - panX) / scale) * next;
		panY = my - ((my - panY) / scale) * next;
		scale = next;
	}

	function onPointerDown(e: PointerEvent) {
		if (e.button !== 0) return;
		const target = e.target as HTMLElement;
		if (target.closest('button, input, aside')) return;
		isDragging = true;
		dragMoved = false;
		dragStart = { x: e.clientX, y: e.clientY, panX, panY };
	}

	function onPointerMove(e: PointerEvent) {
		if (!isDragging) return;
		const dx = e.clientX - dragStart.x;
		const dy = e.clientY - dragStart.y;
		if (Math.abs(dx) > 4 || Math.abs(dy) > 4) dragMoved = true;
		panX = dragStart.panX + dx;
		panY = dragStart.panY + dy;
	}

	function onCanvasClick(e: MouseEvent) {
		if (dragMoved) return;
		const target = e.target as HTMLElement;
		if (target.closest('[data-node-card]')) return;
		selectedId = null;
	}

	onMount(() => {
		fitToView();
	});
</script>

<svelte:window onpointermove={onPointerMove} onpointerup={() => (isDragging = false)} />

<div class="flex h-screen w-screen flex-col overflow-hidden bg-slate-50 text-slate-900 select-none">
	<AtlasToolbar
		{view}
		bind:search
		{edgeMode}
		nodeCount={ATLAS.nodes.length}
		onViewChange={(v) => (view = v)}
		onEdgeModeChange={(m) => (edgeMode = m)}
	/>

	<FilterBar
		{view}
		{kindFilter}
		groups={ATLAS.groups}
		filteredCount={filteredNodes.length}
		totalCount={ATLAS.nodes.length}
		onKindChange={(k) => (kindFilter = k)}
		onJumpGroup={focusBox}
	/>

	<main class="relative flex-1 overflow-hidden">
		{#if view === 'map'}
			<!-- svelte-ignore a11y_click_events_have_key_events -->
			<!-- svelte-ignore a11y_no_static_element_interactions -->
			<div
				bind:this={viewportEl}
				onwheel={onWheel}
				onpointerdown={onPointerDown}
				onclick={onCanvasClick}
				class="atlas-grid relative h-full w-full overflow-hidden {isDragging ? 'cursor-grabbing' : 'cursor-grab'}"
			>
				<div
					class="absolute top-0 left-0 origin-top-left will-change-transform"
					style="width: {ATLAS.canvasW}px; height: {ATLAS.canvasH}px; transform: translate({panX}px, {panY}px) scale({scale});"
				>
					{#each ATLAS.groups as g (g.id)}
						<div
							class="absolute rounded-3xl border-2 shadow-sm {g.isExternal ? 'border-dashed' : 'border-solid'}"
							style="left: {g.x}px; top: {g.y}px; width: {g.w}px; height: {g.h}px; background: {g.bg}; border-color: {g.border};"
						>
							<div
								class="flex items-center justify-between gap-2 rounded-t-[22px] border-b px-4 py-2.5"
								style="background: {g.headerBg}; border-color: {g.border};"
							>
								<div class="min-w-0">
									<div class="flex items-center gap-2">
										<FileCode2 class="h-4 w-4 shrink-0" style="color: {g.accent};" />
										<span class="truncate font-mono text-[13px] font-bold text-slate-900">{g.title}</span>
									</div>
									<p class="mt-0.5 truncate text-[10.5px] text-slate-600">{g.summary}</p>
								</div>
								<span class="shrink-0 rounded-full border border-white bg-white/85 px-2 py-0.5 text-[10px] font-bold text-slate-700">
									{ATLAS.nodes.filter((n) => n.group === g.id).length}
								</span>
							</div>
						</div>
					{/each}

					<LegendCard />

					<AtlasEdges
						width={ATLAS.canvasW}
						height={ATLAS.canvasH}
						edges={computedEdges}
						hasActiveNode={activeId !== null}
						layer="background"
					/>

					{#each ATLAS.nodes as node (node.id)}
						{@const group = requireGroup(groupMap, node.group)}
						{@const isSelected = selectedId === node.id}
						{@const dimmed =
							!matchingIds.has(node.id) ||
							(activeId !== null && !relatedSet.has(node.id) && edgeMode === 'smart')}
						<AtlasNodeCard
							{node}
							{group}
							{isSelected}
							isIncoming={activeId !== null && !isSelected && incomingForActive.has(node.id)}
							isOutgoing={activeId !== null && !isSelected && outgoingForActive.has(node.id)}
							{dimmed}
							onSelect={selectNode}
							onHover={(id) => (hoveredId = id)}
						/>
					{/each}

					<div class="pointer-events-none absolute inset-0 z-40">
						<AtlasEdges
							width={ATLAS.canvasW}
							height={ATLAS.canvasH}
							edges={computedEdges}
							hasActiveNode={activeId !== null}
							layer="foreground"
						/>
					</div>
				</div>

				<div class="absolute bottom-4 left-4 z-30 flex items-center gap-1 rounded-xl border border-slate-200 bg-white/95 p-1 shadow-md backdrop-blur">
					<button
						type="button"
						onclick={() => zoomBy(0.84)}
						title="Zoom out"
						class="cursor-pointer rounded-lg p-1.5 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
					>
						<ZoomOut class="h-4 w-4" />
					</button>
					<span class="w-11 text-center font-mono text-[11px] font-semibold text-slate-700">
						{Math.round(scale * 100)}%
					</span>
					<button
						type="button"
						onclick={() => zoomBy(1.18)}
						title="Zoom in"
						class="cursor-pointer rounded-lg p-1.5 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
					>
						<ZoomIn class="h-4 w-4" />
					</button>
					<div class="mx-0.5 h-4 w-px bg-slate-200"></div>
					<button
						type="button"
						onclick={fitToView}
						title="Fit entire atlas"
						class="cursor-pointer rounded-lg p-1.5 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
					>
						<Maximize2 class="h-4 w-4" />
					</button>
				</div>
			</div>
		{:else}
			<div class="h-full overflow-y-auto bg-slate-50">
				<ListView
					groups={ATLAS.groups}
					nodes={filteredNodes}
					{selectedId}
					onSelect={selectNode}
				/>
			</div>
		{/if}

		{#if selectedNode && selectedGroup}
			<Inspector
				node={selectedNode}
				group={selectedGroup}
				incoming={selectedIncoming}
				outgoing={selectedOutgoing}
				onClose={() => (selectedId = null)}
				onSelect={selectNode}
				onFocus={focusNode}
			/>
		{/if}
	</main>
</div>
