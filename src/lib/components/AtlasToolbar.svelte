<script lang="ts">
	import { Compass, GitBranch, List, Map as MapIcon, Search, X } from '@lucide/svelte';
	import type { EdgeMode, ViewMode } from '#lib/types.js';

	let {
		view,
		search = $bindable(''),
		edgeMode,
		nodeCount,
		onViewChange,
		onEdgeModeChange
	}: {
		view: ViewMode;
		search: string;
		edgeMode: EdgeMode;
		nodeCount: number;
		onViewChange: (v: ViewMode) => void;
		onEdgeModeChange: (m: EdgeMode) => void;
	} = $props();

	const edgeModes: readonly { id: EdgeMode; label: string }[] = [
		{ id: 'smart', label: 'Focus' },
		{ id: 'cross', label: 'Cross-file' },
		{ id: 'all', label: 'All' },
		{ id: 'none', label: 'Off' }
	];
</script>

<header class="z-50 flex h-14 shrink-0 items-center justify-between gap-3 border-b border-slate-200 bg-white/95 px-3 backdrop-blur sm:px-4">
	<div class="flex min-w-0 items-center gap-2.5">
		<div class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-600 to-teal-500 shadow-sm">
			<Compass class="h-4 w-4 text-white" />
		</div>
		<div class="hidden min-w-0 sm:block">
			<h1 class="truncate text-sm leading-tight font-bold tracking-tight text-slate-900">
				PFunctor & QPF Atlas
			</h1>
			<p class="truncate text-[10.5px] leading-tight text-slate-500">
				Mathlib · 16 files + refs ({nodeCount} nodes)
			</p>
		</div>
	</div>

	<div class="relative max-w-sm flex-1">
		<Search class="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
		<input
			type="text"
			bind:value={search}
			placeholder="Search structures, ELI5, code..."
			class="h-8 w-full rounded-lg border border-slate-200 bg-slate-100 pr-7 pl-8 text-xs text-slate-800 placeholder-slate-400 transition focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-100 focus:outline-none"
		/>
		{#if search}
			<button
				type="button"
				onclick={() => (search = '')}
				class="absolute top-1/2 right-2 -translate-y-1/2 cursor-pointer text-slate-400 hover:text-slate-700"
			>
				<X class="h-3.5 w-3.5" />
			</button>
		{/if}
	</div>

	<div class="flex shrink-0 items-center gap-1.5">
		{#if view === 'map'}
			<div class="hidden items-center gap-1 rounded-lg border border-slate-200 bg-slate-100 p-0.5 text-[11px] lg:flex">
				<GitBranch class="ml-1.5 h-3 w-3 text-slate-400" />
				{#each edgeModes as opt}
					<button
						type="button"
						onclick={() => onEdgeModeChange(opt.id)}
						class="cursor-pointer rounded-md px-2 py-1 font-medium transition
							{edgeMode === opt.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-800'}"
					>
						{opt.label}
					</button>
				{/each}
			</div>
		{/if}

		<div class="flex items-center rounded-lg border border-slate-200 bg-slate-100 p-0.5 text-xs">
			<button
				type="button"
				onclick={() => onViewChange('map')}
				class="inline-flex cursor-pointer items-center gap-1 rounded-md px-2.5 py-1 font-medium transition
					{view === 'map' ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'}"
			>
				<MapIcon class="h-3.5 w-3.5" />
				<span class="hidden md:inline">Atlas</span>
			</button>
			<button
				type="button"
				onclick={() => onViewChange('list')}
				class="inline-flex cursor-pointer items-center gap-1 rounded-md px-2.5 py-1 font-medium transition
					{view === 'list' ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'}"
			>
				<List class="h-3.5 w-3.5" />
				<span class="hidden md:inline">Index</span>
			</button>
		</div>
	</div>
</header>
