<script lang="ts">
	import { Check, Copy } from '@lucide/svelte';
	import { highlightCode } from '#lib/highlight.js';
	import Button from './Button.svelte';

	let { code, label = 'Lean 4 (highlighted as Haskell)' }: { code: string; label?: string } =
		$props();

	let copied = $state(false);
	const html = $derived(highlightCode(code));

	function copy() {
		navigator.clipboard.writeText(code);
		copied = true;
		setTimeout(() => (copied = false), 1400);
	}
</script>

<div>
	<div class="mb-1.5 flex items-center justify-between">
		<span class="text-xs font-bold tracking-wider text-slate-500 uppercase">{label}</span>
		<Button variant="secondary" class="px-2 py-0.5 text-[11px]" onclick={copy}>
			{#if copied}
				<Check class="h-3 w-3 text-emerald-600" />
				<span class="text-emerald-700">Copied</span>
			{:else}
				<Copy class="h-3 w-3" />
				Copy
			{/if}
		</Button>
	</div>
	<pre
		class="hljs overflow-x-auto rounded-xl border border-slate-800 p-3.5 font-mono text-[12px] leading-relaxed shadow-inner"
	><code>{@html html}</code></pre>
</div>
