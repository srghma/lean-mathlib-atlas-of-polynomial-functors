<script lang="ts">
	import { Info, Sparkles } from '@lucide/svelte';
	import RichText from './ui/RichText.svelte';
</script>

<div
	class="absolute flex flex-col justify-between rounded-3xl border-2 border-slate-200 bg-white/92 p-5 shadow-sm"
	style="left: 2160px; top: 1380px; width: 460px; height: 425px;"
>
	<div>
		<div class="mb-3 flex items-center gap-2.5 text-slate-900">
			<div class="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-100 text-amber-700">
				<Sparkles class="h-4 w-4" />
			</div>
			<div>
				<h3 class="text-sm font-bold leading-tight">Atlas Reading Guide (ELI5)</h3>
				<p class="text-[11px] text-slate-500">16 Mathlib files · 5 architectural columns</p>
			</div>
		</div>

		<div class="space-y-2 text-[12px] leading-snug text-slate-700">
			<div class="flex items-start gap-2">
				<span class="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-slate-500"></span>
				<RichText content="**Col 0 — Foundations:** Core Lean types, `WType`, and `MvFunctor`." />
			</div>
			<div class="flex items-start gap-2">
				<span class="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-indigo-500"></span>
				<RichText content={"**Col 1 — Univariate:** `PFunctor` ($P(\\alpha)=\\Sigma a, \\alpha^{B\\,a}$), `M` ($\\nu P$), and univariate `QPF`."} />
			</div>
			<div class="flex items-start gap-2">
				<span class="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-sky-500"></span>
				<RichText content="**Col 2 — Multivariate PF:** Splits $n+1$ slots into `drop` (data) + `last` (blank tree skeleton)." />
			</div>
			<div class="flex items-start gap-2">
				<span class="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-blue-600"></span>
				<RichText content="**Col 3 — MvQPF Combinators:** `Prj`, `Const`, `Quot1`, `Comp`, `Sigma`, `Pi` preserve `MvQPF`." />
			</div>
			<div class="flex items-start gap-2">
				<span class="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-emerald-600"></span>
				<RichText content={"**Col 4 — MvQPF Fixpoints:** `Fix` ($\\mu F$) quotients `P.W`; `Cofix` ($\\nu F$) quotients `P.M` via `Mcongr`."} />
			</div>
		</div>
	</div>

	<div class="flex items-center justify-between border-t border-slate-200 pt-3 text-[11px] text-slate-600">
		<div class="flex items-center gap-3">
			<span class="inline-flex items-center gap-1.5">
				<span class="h-0.5 w-5 rounded bg-emerald-500"></span>
				Built from
			</span>
			<span class="inline-flex items-center gap-1.5">
				<span class="h-0.5 w-5 rounded bg-amber-500"></span>
				Used by
			</span>
		</div>
		<span class="inline-flex items-center gap-1 text-slate-400">
			<Info class="h-3.5 w-3.5" />
			Click any node
		</span>
	</div>
</div>
