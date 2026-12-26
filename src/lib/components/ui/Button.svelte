<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLButtonAttributes } from 'svelte/elements';
	import { cn } from '#lib/utils.js';

	type Variant = 'default' | 'ghost' | 'outline' | 'secondary';

	let {
		variant = 'ghost',
		class: className = '',
		children,
		...rest
	}: HTMLButtonAttributes & { variant?: Variant; children: Snippet } = $props();

	const variants: Record<Variant, string> = {
		default: 'bg-slate-900 text-white hover:bg-slate-800 border border-slate-900',
		ghost: 'bg-transparent text-slate-600 hover:bg-slate-200/70 hover:text-slate-900',
		outline: 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100',
		secondary: 'bg-slate-100 text-slate-700 border border-slate-200 hover:bg-slate-200'
	};
</script>

<button
	type="button"
	class={cn(
		'inline-flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition cursor-pointer disabled:opacity-50',
		variants[variant],
		className
	)}
	{...rest}
>
	{@render children()}
</button>
