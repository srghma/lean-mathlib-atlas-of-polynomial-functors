<script lang="ts">
	import type { GroupDef, NodeDef } from '#lib/types.js';
	import { KIND_META } from '#lib/data/meta.js';
	import { renderInlineMath } from '#lib/markdown.js';
	import { cn } from '#lib/utils.js';
	import Badge from './ui/Badge.svelte';

	let {
		node,
		group,
		isSelected,
		isIncoming,
		isOutgoing,
		dimmed,
		onSelect,
		onHover
	}: {
		node: NodeDef;
		group: GroupDef;
		isSelected: boolean;
		isIncoming: boolean;
		isOutgoing: boolean;
		dimmed: boolean;
		onSelect: (id: string) => void;
		onHover: (id: string | null) => void;
	} = $props();

	const kindMeta = $derived(KIND_META[node.kind]);
</script>

<button
	type="button"
	data-node-card
	onclick={() => onSelect(node.id)}
	onmouseenter={() => onHover(node.id)}
	onmouseleave={() => onHover(null)}
	class={cn(
		'absolute flex cursor-pointer flex-col justify-between rounded-xl border bg-white p-2.5 text-left transition-all duration-150',
		isSelected
			? 'z-20 scale-[1.03] border-indigo-500 shadow-xl ring-2 ring-indigo-500'
			: isIncoming
				? 'z-10 border-emerald-400 shadow-md ring-2 ring-emerald-400/80'
				: isOutgoing
					? 'z-10 border-amber-400 shadow-md ring-2 ring-amber-400/80'
					: 'border-slate-200 shadow-sm hover:border-slate-400 hover:shadow-md',
		dimmed ? 'opacity-25' : 'opacity-100'
	)}
	style="left: {node.x}px; top: {node.y}px; width: {node.w}px; height: {node.h}px; border-left: 4px solid {group.accent};"
>
	<div class="flex w-full items-start justify-between gap-1.5">
		<span class="truncate font-mono text-[11.5px] leading-tight font-bold text-slate-900">
			{node.name}
		</span>
		<Badge class={cn('shrink-0 px-1.5 py-0.5 text-[9px]', kindMeta.badgeClass)}>
			{kindMeta.label}
		</Badge>
	</div>

	<div class="overflow-hidden whitespace-nowrap text-[10.5px] leading-tight font-medium text-slate-600 [&_.katex]:text-[1em]">
		<!-- eslint-disable-next-line svelte/no-at-html-tags -->
		{@html renderInlineMath(node.tagline)}
	</div>

	{#if node.h >= 96}
		<div class="line-clamp-2 rounded-md border border-slate-100 bg-slate-50 px-1.5 py-1 text-[9.5px] leading-snug text-slate-500 [&_.katex]:text-[1em]">
			<!-- eslint-disable-next-line svelte/no-at-html-tags -->
			{@html renderInlineMath(node.eli5.replace(/[`*]/g, ''))}
		</div>
	{/if}
</button>
