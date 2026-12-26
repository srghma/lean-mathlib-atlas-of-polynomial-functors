import type { NodeDef } from '#lib/types.js';
import { cell } from '../groups';

export const W_BASIC_NODES: readonly NodeDef[] = [
	{
		id: 'wtype', ...cell('w_basic', 0, 0, 126), name: 'WType', kind: 'inductive',
		tagline: 'Well-founded tree type',
		eli5: 'A finite LEGO tree: pick a brick label $a : \\alpha$, then attach one smaller finished tree for every socket in $\\beta\\,a$.',
		details: 'Standalone inductive definition in `Mathlib/Data/W/Basic.lean`, re-exported as `PFunctor.W`. `equivSigma` proves $W\\,\\beta \\simeq \\Sigma a, (\\beta\\,a \\to W\\,\\beta)$.',
		code: `inductive WType {α : Type*} (β : α → Type*)\n  | mk (a : α) (f : β a → WType β) : WType β\n\ndef equivSigma : WType β ≃ Σ a : α, β a → WType β`,
		helpers: ['toSigma', 'ofSigma', 'equivSigma', 'elim', 'elim_injective', 'depth', 'infinite_of_nonempty_of_isEmpty']
	},
	{
		id: 'wtype_prime', ...cell('w_basic', 1, 0, 126), name: "WType'", kind: 'abbrev',
		tagline: 'Trees of depth $\\le n$',
		eli5: 'A shelf that only keeps LEGO trees that are $n$ stories tall or shorter — easy to number floor by floor!',
		details: 'Private bounded-depth subtype in `Data/W/Basic.lean` used to prove `Encodable (WType β)` by induction on $n$.',
		code: `private abbrev WType' {α : Type*} (β : α → Type*)\n    [∀ a : α, Fintype (β a)] (n : ℕ) :=\n  { t : WType β // t.depth ≤ n }`,
		helpers: ['encodable_zero', 'encodable_succ', 'f', 'finv']
	}
];
