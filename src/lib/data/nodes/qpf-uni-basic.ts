import type { NodeDef } from '#lib/types.js';
import { cell } from '../groups';

export const QPF_UNI_BASIC_NODES: readonly NodeDef[] = [
	{
		id: 'qpf_uni', ...cell('qpf_uni_basic', 0, 0, 102), name: 'QPF', kind: 'class',
		tagline: 'Quotient of a `PFunctor`',
		eli5: 'A functor `F` that can be represented by a box blueprint `P`, allowing two *different* boxes to count as the same `F` value (`abs`).',
		details: 'Think `Multiset α` = quotient of `List α`. Requires `abs (repr x) = x` and naturality `abs_map`. Every `QPF` is a `LawfulFunctor` (modulo `map_const`).',
		code: `class QPF (F : Type u → Type v) extends Functor F where\n  P : PFunctor.{u, u'}\n  abs : ∀ {α}, P α → F α\n  repr : ∀ {α}, F α → P α\n  abs_repr : ∀ {α} (x : F α), abs (repr x) = x\n  abs_map : ∀ {α β} (f : α → β) (p : P α),\n    abs (P.map f p) = f <$> abs p`,
		helpers: ['id_map', 'comp_map', 'lawfulFunctor', 'liftp_iff', 'liftr_iff']
	},
	{
		id: 'qpf_uni_wequiv', ...cell('qpf_uni_basic', 1, 0, 102), name: 'Wequiv / Wsetoid', kind: 'inductive',
		tagline: 'Quotient rel on `q.P.W`',
		eli5: 'Declares two concrete `P`-trees to be "the same `F`-tree" if `abs` collapses their nodes or their subtrees match.',
		details: '`Wrepr := recF (PFunctor.W.mk ∘ repr)` maps every tree to a canonical representative. `Wsetoid` packages `Wequiv` as a `Setoid`.',
		code: `inductive Wequiv : q.P.W → q.P.W → Prop\n  | ind a f f' : (∀ x, Wequiv (f x) (f' x)) → Wequiv ⟨a, f⟩ ⟨a, f'⟩\n  | abs a f a' f' : abs (.mk a f) = abs (.mk a' f') → ...\n  | trans u v w : Wequiv u v → Wequiv v w → Wequiv u w`,
		helpers: ['recF', 'Wrepr', 'Wrepr_equiv', 'Wsetoid']
	},
	{
		id: 'qpf_uni_fix', ...cell('qpf_uni_basic', 0, 1, 102), name: 'QPF.Fix', kind: 'def',
		tagline: 'Initial algebra $\\mu F$',
		eli5: 'Builds finite trees whose *branching itself* is a quotient (like trees whose children are unordered `Multiset`s)!',
		details: 'Defined as `Quotient (Wsetoid : Setoid q.P.W)`. Proves `Fix.mk_dest`, `Fix.dest_mk`, `Fix.rec_unique`, and `Fix.ind`.',
		code: `def Fix (F : Type u → Type u) [q : QPF F] :=\n  Quotient (Wsetoid : Setoid q.P.W)\ndef Fix.rec (g : F α → α) : Fix F → α\ndef Fix.mk : F (Fix F) → Fix F\ndef Fix.dest : Fix F → F (Fix F)`,
		helpers: ['fixToW', 'Fix.rec_eq', 'Fix.ind_rec', 'Fix.rec_unique', 'Fix.ind']
	},
	{
		id: 'qpf_uni_precongr', ...cell('qpf_uni_basic', 1, 1, 102), name: 'IsPrecongr / Mcongr', kind: 'def',
		tagline: 'Weakest bisimulation on `M`',
		eli5: 'Two infinite `P`-trees represent the same `F`-tree if they stay indistinguishable under `abs` forever!',
		details: '`corecF` builds `q.P.M` from `g : α → F α`. `Mcongr` is the union of all pre-congruences `IsPrecongr`.',
		code: `def IsPrecongr (r : q.P.M → q.P.M → Prop) : Prop :=\n  ∀ ⦃x y⦄, r x y →\n    abs (q.P.map (Quot.mk r) (M.dest x)) =\n    abs (q.P.map (Quot.mk r) (M.dest y))\ndef Mcongr x y : Prop := ∃ r, IsPrecongr r ∧ r x y`,
		helpers: ['corecF', 'corecF_eq']
	},
	{
		id: 'qpf_uni_cofix', ...cell('qpf_uni_basic', 0, 2, 102), name: 'QPF.Cofix', kind: 'def',
		tagline: 'Final coalgebra $\\nu F$',
		eli5: 'Possibly infinite trees whose nodes follow a quotient functor `F` — equality is proven by bisimulation.',
		details: 'Defined as `Quot (@Mcongr F q)`. Equipped with `corec`, `dest`, `dest_corec`, `bisim_rel`, `bisim`, and `bisim\'`.',
		code: `def Cofix (F : Type u → Type u) [q : QPF F] :=\n  Quot (@Mcongr F q)\ndef Cofix.corec (g : α → F α) (x : α) : Cofix F\ndef Cofix.dest : Cofix F → F (Cofix F)`,
		helpers: ['Cofix.dest_corec', 'Cofix.bisim_rel', 'Cofix.bisim', 'Cofix.bisim\'']
	},
	{
		id: 'qpf_uni_comp', ...cell('qpf_uni_basic', 1, 2, 102), name: 'QPF.comp', kind: 'def',
		tagline: 'Composition of QPFs',
		eli5: 'Nesting one QPF inside another gives a brand-new QPF using `PFunctor.comp`.',
		details: 'Defines `QPF (Functor.Comp F₂ F₁)` with `P := PFunctor.comp q₂.P q₁.P`.',
		code: `def comp : QPF (Functor.Comp F₂ F₁) where\n  P := PFunctor.comp q₂.P q₁.P`,
		helpers: ['Functor.Comp']
	},
	{
		id: 'qpf_uni_quot', ...cell('qpf_uni_basic', 0, 3, 102), name: 'QPF.quotientQPF', kind: 'def',
		tagline: 'Quotient of a QPF',
		eli5: 'If you have a well-behaved surjection from a QPF `F` to `G`, then `G` is automatically a QPF too!',
		details: 'Reuses the same `q.P`, composing `FG_abs ∘ abs` and `repr ∘ FG_repr`.',
		code: `def quotientQPF (FG_abs_repr) (FG_abs_map) : QPF G where\n  P := q.P\n  abs p := FG_abs (abs p)\n  repr x := repr (FG_repr x)`,
		helpers: ['abs_repr', 'abs_map']
	},
	{
		id: 'qpf_uni_uniform', ...cell('qpf_uni_basic', 1, 3, 102), name: 'IsUniform / Preservation', kind: 'def',
		tagline: 'Uniformity & `supp`',
		eli5: 'A QPF is *uniform* if two boxes representing the same object always contain the exact same set of toys (no hidden junk!).',
		details: 'Proves the equivalence: `SuppPreservation ↔ IsUniform ↔ LiftpPreservation`.',
		code: `def IsUniform : Prop :=\n  ∀ a a' f f', abs (.mk a f) = abs (.mk a' f') →\n    f '' univ = f' '' univ`,
		helpers: ['LiftpPreservation', 'SuppPreservation', 'supp_eq_of_isUniform', 'supp_map']
	}
];
