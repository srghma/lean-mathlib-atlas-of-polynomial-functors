<script lang="ts">
	import { ChevronRight, FileCode2, Sparkles } from '@lucide/svelte';
	import type { GroupDef, NodeDef } from '#lib/types.js';
	import { KIND_META } from '#lib/data/meta.js';
	import { renderInlineMath } from '#lib/markdown.js';
	import Badge from './ui/Badge.svelte';
	import RichText from './ui/RichText.svelte';

	let {
		groups,
		nodes,
		selectedId,
		onSelect
	}: {
		groups: readonly GroupDef[];
		nodes: readonly NodeDef[];
		selectedId: string | null;
		onSelect: (id: string) => void;
	} = $props();

	const grouped = $derived(
		groups
			.map((group) => ({ group, items: nodes.filter((n) => n.group === group.id) }))
			.filter((entry) => entry.items.length > 0)
	);
</script>

<div class="mx-auto max-w-7xl space-y-6 px-4 py-6 pb-20 sm:px-6">
	{#if grouped.length === 0}
		<div class="py-20 text-center text-slate-400">
			No structures match the current search or filter.
		</div>
	{:else}
		{#each grouped as { group, items } (group.id)}
			<section
				class="overflow-hidden rounded-2xl border bg-white shadow-sm"
				style="border-color: {group.border};"
			>
				<div
					class="flex flex-wrap items-center justify-between gap-2 border-b px-5 py-3.5"
					style="background-color: {group.headerBg}; border-color: {group.border};"
				>
					<div class="flex min-w-0 items-center gap-2.5">
						<FileCode2 class="h-4 w-4 shrink-0" style="color: {group.accent};" />
						<div class="min-w-0">
							<h2 class="font-mono text-sm font-bold text-slate-900">{group.title}</h2>
							<p class="mt-0.5 text-xs text-slate-600">{group.summary}</p>
						</div>
					</div>
					<span class="rounded-full border border-slate-200 bg-white/80 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
						{items.length} nodes
					</span>
				</div>

				<div class="grid grid-cols-1 gap-3 p-4 md:grid-cols-2 xl:grid-cols-3">
					{#each items as node (node.id)}
						{@const kindMeta = KIND_META[node.kind]}
						{@const isSelected = selectedId === node.id}
						<button
							type="button"
							onclick={() => onSelect(node.id)}
							class="group flex cursor-pointer flex-col gap-2 rounded-xl border p-3.5 text-left transition
								{isSelected
									? 'border-indigo-500 bg-indigo-50/40 ring-2 ring-indigo-200'
									: 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-md'}"
						>
							<div class="flex items-start justify-between gap-2">
								<div class="min-w-0">
									<div class="truncate font-mono text-sm font-bold text-slate-900">{node.name}</div>
									<div class="mt-0.5 text-[11px] text-slate-500 [&_.katex]:text-[1em]">
										<!-- eslint-disable-next-line svelte/no-at-html-tags -->
										{@html renderInlineMath(node.tagline)}
									</div>
								</div>
								<Badge class={kindMeta.badgeClass}>{kindMeta.label}</Badge>
							</div>

							<div class="flex items-start gap-1.5 rounded-lg border border-amber-100 bg-amber-50/70 p-2">
								<Sparkles class="mt-0.5 h-3 w-3 shrink-0 text-amber-600" />
								<RichText content={node.eli5} class="line-clamp-3 text-[11.5px] leading-snug text-amber-950/90" />
							</div>

							<div class="mt-auto flex items-center justify-between pt-1 text-[11px] text-slate-400">
								<span class="truncate font-mono">{group.shortTitle}</span>
								<span class="inline-flex items-center gap-0.5 font-medium text-slate-500 group-hover:text-indigo-600">
									Inspect
									<ChevronRight class="h-3 w-3" />
								</span>
							</div>
						</button>
					{/each}
				</div>
			</section>
		{/each}
	{/if}
</div>
