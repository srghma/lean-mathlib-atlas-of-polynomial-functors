import type { KindMeta, NodeKind } from '#lib/types.js';

export const KIND_META: Readonly<Record<NodeKind, KindMeta>> = {
	structure: { label: 'structure', badgeClass: 'bg-indigo-100 text-indigo-700 border-indigo-200' },
	class: { label: 'class', badgeClass: 'bg-cyan-100 text-cyan-800 border-cyan-200' },
	inductive: { label: 'inductive', badgeClass: 'bg-fuchsia-100 text-fuchsia-700 border-fuchsia-200' },
	def: { label: 'def / type', badgeClass: 'bg-sky-100 text-sky-700 border-sky-200' },
	abbrev: { label: 'abbrev', badgeClass: 'bg-amber-100 text-amber-800 border-amber-200' },
	ops: { label: 'ops / proofs', badgeClass: 'bg-emerald-100 text-emerald-700 border-emerald-200' },
	tactic: { label: 'tactic', badgeClass: 'bg-rose-100 text-rose-700 border-rose-200' },
	external: { label: 'ref / core', badgeClass: 'bg-slate-200 text-slate-700 border-slate-300' }
};
