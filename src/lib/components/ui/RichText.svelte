<script lang="ts">
	import { renderMarkdown } from '#lib/markdown.js';
	import { cn } from '#lib/utils.js';

	let { content, class: className = '' }: { content: string; class?: string } = $props();

	const html = $derived(renderMarkdown(content));
</script>

<div class={cn('prose prose-sm max-w-none prose-p:my-0 prose-code:text-[11px]', className)}>
	{@html html}
</div>
