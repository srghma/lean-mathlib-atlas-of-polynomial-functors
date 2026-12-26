import type { NodeDef } from '#lib/types.js';
import { cell } from '../groups';

export const QPF_MV_FIX_NODES: readonly NodeDef[] = [
	{
		id: 'mvfix_recf', ...cell('qpf_mv_fix', 0, 0, 106), name: 'MvQPF.recF', kind: 'def',
		tagline: 'Fold `q.P.W α` using `F`',
		eli5: 'Walks a concrete `W`-tree bottom-up, wrapping each node with `abs` so your step function `g` only sees `F`.',
		details: 'Foundation for `Fix.rec` and `wrepr`. Satisfies `recF_eq` and `recF_eq\'` (via `wDest\'`).',
		code: `def recF (g : F (α.append1 β) → β) : q.P.W α → β :=\n  q.P.wRec fun a f' _f rec => g (abs ⟨a, splitFun f' rec⟩)`,
		helpers: ['recF_eq', 'recF_eq\'', 'recF_eq_of_wEquiv']
	},
	{
		id: 'mvfix_wequiv', ...cell('qpf_mv_fix', 1, 0, 106), name: 'MvQPF.WEquiv', kind: 'inductive',
		tagline: 'Quotient rel on `q.P.W α`',
		eli5: 'Says two concrete finite trees represent the *same* `Fix F` value whenever `abs` merges their nodes or their children match.',
		details: 'Inductive congruence with `ind`, `abs`, and `trans`. Preserved by `MvFunctor.map` (`wEquiv_map`).',
		code: `inductive WEquiv : q.P.W α → q.P.W α → Prop\n  | ind a f' f₀ f₁ : (∀ x, WEquiv (f₀ x) (f₁ x)) → ...\n  | abs ... : abs ⟨a₀, appendContents f'₀ f₀⟩ = abs ... → ...\n  | trans u v w : WEquiv u v → WEquiv v w → WEquiv u w`,
		helpers: ['wEquiv.abs\'', 'wEquiv.refl', 'wEquiv.symm', 'wEquiv_map']
	},
	{
		id: 'mvfix_wrepr', ...cell('qpf_mv_fix', 0, 1, 106), name: 'MvQPF.wrepr', kind: 'def',
		tagline: 'Canonical `W` representative',
		eli5: 'Cleans up a messy tree by picking one standard `repr` spelling for every node!',
		details: 'Always `WEquiv` to its input (`wrepr_equiv`). Lifts to `fixToW : Fix F α → q.P.W α`.',
		code: `def wrepr {α : TypeVec n} : q.P.W α → q.P.W α :=\n  recF (q.P.wMk' ∘ repr)`,
		helpers: ['wrepr_wMk', 'wrepr_equiv']
	},
	{
		id: 'mvfix_wsetoid', ...cell('qpf_mv_fix', 1, 1, 106), name: 'MvQPF.wSetoid', kind: 'def',
		tagline: '`Setoid (q.P.W α)`',
		eli5: 'Bundles `WEquiv` with its proofs of reflexivity, symmetry, and transitivity so Lean can divide by it.',
		details: 'Local instance used directly to define `Fix F α := Quotient (wSetoid α)`.',
		code: `def wSetoid (α : TypeVec n) : Setoid (q.P.W α) :=\n  ⟨WEquiv, wEquiv.refl, wEquiv.symm _ _, WEquiv.trans _ _ _⟩`,
		helpers: ['Setoid']
	},
	{
		id: 'mvfix', ...cell('qpf_mv_fix', 0, 2, 106), name: 'MvQPF.Fix', kind: 'def',
		tagline: 'Least fixed point $\\mu F$',
		eli5: 'Solves `Fix F a b = F a b (Fix F a b)` for **finite** trees — turning an $(n+1)$-ary QPF into an $n$-ary QPF!',
		details: 'Supports nesting inductives inside quotients (like unordered finite trees `node : a → Multiset Tree → Tree`)!',
		code: `def Fix {n : ℕ} (F : TypeVec (n + 1) → Type*)\n    [q : MvQPF F] (α : TypeVec n) :=\n  Quotient (wSetoid α : Setoid (q.P.W α))`,
		helpers: ['Fix.map', 'Fix.mvfunctor']
	},
	{
		id: 'mvfix_ops', ...cell('qpf_mv_fix', 1, 2, 106), name: 'Fix.mk / dest / rec / ind', kind: 'ops',
		tagline: 'Algebra & induction API',
		eli5: 'Build with `Fix.mk`, peek with `Fix.dest`, fold bottom-up with `Fix.rec`, and prove properties with `Fix.ind`!',
		details: 'Proves `Fix.mk_dest`, `Fix.dest_mk`, `Fix.rec_eq`, `Fix.rec_unique`, and `Fix.ind_rec`.',
		code: `def Fix.rec (g : F (α ::: β) → β) : Fix F α → β\ndef fixToW : Fix F α → q.P.W α\ndef Fix.mk : F (append1 α (Fix F α)) → Fix F α\ndef Fix.dest : Fix F α → F (append1 α (Fix F α))`,
		helpers: ['Fix.rec_eq', 'Fix.ind_aux', 'Fix.ind_rec', 'Fix.rec_unique', 'Fix.mk_dest', 'Fix.dest_mk', 'Fix.ind']
	},
	{
		id: 'mvfix_drec', ...cell('qpf_mv_fix', 0, 3, 106), name: 'Fix.drec', kind: 'ops',
		tagline: 'Dependent recursor',
		eli5: 'Like `Fix.rec`, except the answer type `β x` is allowed to depend on *which* tree `x` you are inspecting!',
		details: 'Implemented by calling `Fix.rec` into `Sigma β` and casting via `Fix.ind_rec` showing `y.1 = x`.',
		code: `def Fix.drec {β : Fix F α → Type u}\n    (g : ∀ x : F (α ::: Sigma β),\n      β (Fix.mk <| (id ::: Sigma.fst) <$$> x))\n    (x : Fix F α) : β x`,
		helpers: ['Sigma']
	},
	{
		id: 'mvfix_mvqpf', ...cell('qpf_mv_fix', 1, 3, 106), name: 'instance mvqpfFix', kind: 'ops',
		tagline: '`Fix F` is again an `MvQPF`!',
		eli5: 'Because `Fix F` stays an `MvQPF`, you can compose it and take *another* `Fix` or `Cofix` right on top!',
		details: 'Uses `P := q.P.wp`, `abs := Quot.mk WEquiv`, `repr := fixToW`.',
		code: `instance mvqpfFix : MvQPF (Fix F) where\n  P := q.P.wp\n  abs α := Quot.mk WEquiv α\n  repr α := fixToW α`,
		helpers: ['MvPFunctor.wp', 'wrepr_equiv']
	}
];
