<script lang="ts">
	import {
		X, ArrowRight, ArrowLeft, Crosshair, FileCode2,
		Sparkles, BookOpen, Wrench
	} from '@lucide/svelte';
	import type { GroupDef, NodeDef } from '#lib/types.js';
	import type { NodeConnection } from '#lib/graph.js';
	import { KIND_META } from '#lib/data/meta.js';
	import { renderInlineMath } from '#lib/markdown.js';
	import Badge from './ui/Badge.svelte';
	import Button from './ui/Button.svelte';
	import CodeBlock from './ui/CodeBlock.svelte';
	import RichText from './ui/RichText.svelte';

	let {
		node,
		group,
		incoming,
		outgoing,
		onClose,
		onSelect,
		onFocus
	}: {
		node: NodeDef;
		group: GroupDef;
		incoming: readonly NodeConnection[];
		outgoing: readonly NodeConnection[];
		onClose: () => void;
		onSelect: (id: string) => void;
		onFocus: (node: NodeDef) => void;
	} = $props();

	const kindMeta = $derived(KIND_META[node.kind]);
</script>

<aside
	class="fixed top-14 right-0 bottom-0 z-40 flex w-full max-w-[440px] flex-col border-l border-slate-200 bg-white shadow-2xl"
>
	<div
		class="flex items-start justify-between gap-3 border-b border-slate-200 px-5 py-4"
		style="background: linear-gradient(135deg, {group.bg}, #ffffff);"
	>
		<div class="min-w-0">
			<div class="mb-1.5 flex flex-wrap items-center gap-1.5">
				<Badge class={kindMeta.badgeClass}>{kindMeta.label}</Badge>
				<Badge class={group.badgeClass}>
					<FileCode2 class="h-3 w-3" />
					{group.shortTitle}
				</Badge>
			</div>
			<h2 class="truncate font-mono text-xl font-bold tracking-tight text-slate-900">
				{node.name}
			</h2>
			<p class="mt-0.5 truncate font-mono text-xs text-slate-500">{group.path}</p>
		</div>

		<div class="flex shrink-0 items-center gap-1">
			<Button class="p-1.5" title="Center map on node" onclick={() => onFocus(node)}>
				<Crosshair class="h-4 w-4" />
			</Button>
			<Button class="p-1.5" title="Close inspector" onclick={onClose}>
				<X class="h-4 w-4" />
			</Button>
		</div>
	</div>

	<div class="flex-1 space-y-5 overflow-y-auto px-5 py-4">
		<section class="rounded-xl border border-amber-200 bg-amber-50/80 p-3.5">
			<div class="mb-1.5 flex items-center gap-1.5 text-xs font-bold tracking-wider text-amber-800 uppercase">
				<Sparkles class="h-3.5 w-3.5" />
				ELI5 Explanation
			</div>
			<RichText content={node.eli5} class="text-sm text-amber-950" />
		</section>

		<section>
			<div class="mb-1.5 flex items-center gap-1.5 text-xs font-bold tracking-wider text-slate-500 uppercase">
				<BookOpen class="h-3.5 w-3.5" />
				In the Source File
			</div>
			<RichText content={node.details} class="text-sm text-slate-700" />
		</section>

		<section>
			<CodeBlock code={node.code} />
		</section>

		{#if node.helpers.length > 0}
			<section>
				<div class="mb-2 flex items-center gap-1.5 text-xs font-bold tracking-wider text-slate-500 uppercase">
					<Wrench class="h-3.5 w-3.5" />
					Related Defs, Instances & Lemmas
				</div>
				<div class="flex flex-wrap gap-1.5">
					{#each node.helpers as helper}
						<span class="rounded-md border border-slate-200 bg-slate-100 px-2 py-0.5 font-mono text-[11px] text-slate-700">
							{helper}
						</span>
					{/each}
				</div>
			</section>
		{/if}

		<section>
			<div class="mb-2 flex items-center gap-1.5 text-xs font-bold tracking-wider text-emerald-700 uppercase">
				<ArrowLeft class="h-3.5 w-3.5" />
				Built From / References ({incoming.length})
			</div>
			{#if incoming.length === 0}
				<p class="text-xs text-slate-400 italic">No upstream dependencies inside this atlas.</p>
			{:else}
				<div class="flex flex-col gap-1.5">
					{#each incoming as item}
						<button
							type="button"
							onclick={() => onSelect(item.node.id)}
							class="flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg border border-emerald-200 bg-emerald-50/70 px-3 py-2 text-left transition hover:bg-emerald-100/80"
						>
							<div class="min-w-0">
								<div class="truncate font-mono text-xs font-semibold text-emerald-950">{item.node.name}</div>
								<div class="truncate text-[11px] text-emerald-700/80 [&_.katex]:text-[1em]">
									<!-- eslint-disable-next-line svelte/no-at-html-tags -->
									{@html renderInlineMath(item.node.tagline)}
								</div>
							</div>
							<span class="shrink-0 rounded border border-emerald-200 bg-white/80 px-1.5 py-0.5 text-[10px] font-medium text-emerald-800">
								{item.label}
							</span>
						</button>
					{/each}
				</div>
			{/if}
		</section>

		<section class="pb-4">
			<div class="mb-2 flex items-center gap-1.5 text-xs font-bold tracking-wider text-amber-700 uppercase">
				<ArrowRight class="h-3.5 w-3.5" />
				Used By ({outgoing.length})
			</div>
			{#if outgoing.length === 0}
				<p class="text-xs text-slate-400 italic">Leaf concept — nothing else in this atlas builds on it.</p>
			{:else}
				<div class="flex flex-col gap-1.5">
					{#each outgoing as item}
						<button
							type="button"
							onclick={() => onSelect(item.node.id)}
							class="flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg border border-amber-200 bg-amber-50/70 px-3 py-2 text-left transition hover:bg-amber-100/80"
						>
							<div class="min-w-0">
								<div class="truncate font-mono text-xs font-semibold text-amber-950">{item.node.name}</div>
								<div class="truncate text-[11px] text-amber-700/80 [&_.katex]:text-[1em]">
									<!-- eslint-disable-next-line svelte/no-at-html-tags -->
									{@html renderInlineMath(item.node.tagline)}
								</div>
							</div>
							<span class="shrink-0 rounded border border-amber-200 bg-white/80 px-1.5 py-0.5 text-[10px] font-medium text-amber-800">
								{item.label}
							</span>
						</button>
					{/each}
				</div>
			{/if}
		</section>
	</div>
</aside>
