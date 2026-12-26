<script lang="ts">
	import { Layers } from '@lucide/svelte';
	import type { GroupDef, NodeKind, ViewMode } from '#lib/types.js';

	let {
		view,
		kindFilter,
		groups,
		filteredCount,
		totalCount,
		onKindChange,
		onJumpGroup
	}: {
		view: ViewMode;
		kindFilter: 'all' | NodeKind;
		groups: readonly GroupDef[];
		filteredCount: number;
		totalCount: number;
		onKindChange: (k: 'all' | NodeKind) => void;
		onJumpGroup: (g: GroupDef) => void;
	} = $props();

	const options: readonly { id: 'all' | NodeKind; label: string }[] = [
		{ id: 'all', label: 'All' },
		{ id: 'structure', label: 'structure' },
		{ id: 'class', label: 'class' },
		{ id: 'inductive', label: 'inductive' },
		{ id: 'def', label: 'def' },
		{ id: 'abbrev', label: 'abbrev' },
		{ id: 'ops', label: 'ops' },
		{ id: 'tactic', label: 'tactic' },
		{ id: 'external', label: 'refs' }
	];
</script>

<div class="z-30 flex h-10 shrink-0 items-center justify-between gap-3 overflow-x-auto border-b border-slate-200/80 bg-white/90 px-3 sm:px-4">
	<div class="flex shrink-0 items-center gap-1">
		<Layers class="mr-1 h-3.5 w-3.5 text-slate-400" />
		{#each options as opt}
			<button
				type="button"
				onclick={() => onKindChange(opt.id)}
				class="cursor-pointer rounded-full border px-2 py-0.5 text-[11px] font-medium whitespace-nowrap transition
					{kindFilter === opt.id
						? 'border-slate-900 bg-slate-900 text-white'
						: 'border-slate-200 bg-white text-slate-600 hover:bg-slate-100'}"
			>
				{opt.label}
			</button>
		{/each}
	</div>

	{#if view === 'map'}
		<div class="hidden shrink-0 items-center gap-1 xl:flex">
			<span class="mr-1 text-[10px] font-semibold tracking-wider text-slate-400 uppercase">Jump:</span>
			{#each groups as g (g.id)}
				<button
					type="button"
					onclick={() => onJumpGroup(g)}
					class="cursor-pointer rounded px-1.5 py-0.5 text-[10px] font-medium whitespace-nowrap transition hover:opacity-85 {g.badgeClass}"
				>
					{g.shortTitle}
				</button>
			{/each}
		</div>
	{:else}
		<div class="shrink-0 text-[11px] text-slate-500">
			Showing <span class="font-semibold text-slate-800">{filteredCount}</span> of {totalCount}
		</div>
	{/if}
</div>
