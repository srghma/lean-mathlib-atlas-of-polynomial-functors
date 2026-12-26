import type { NodeDef } from '#lib/types.js';
import { cell } from '../groups';

export const MV_FUNCTOR_NODES: readonly NodeDef[] = [
	{
		id: 'mv_functor', ...cell('ctrl_mv_functor', 0, 0, 104, 16), name: 'MvFunctor', kind: 'class',
		tagline: 'n-ary functor (`<$$>`)',
		eli5: 'Like `Functor`, except it transforms $n$ different kinds of items inside the same box all at once.',
		details: 'Defined in `Control/Functor/Multivariate.lean`. Provides scoped infix notation `f <$$> x`.',
		code: `class MvFunctor {n : ℕ} (F : TypeVec n → Type*) where\n  map : ∀ {α β : TypeVec n}, α ⟹ β → F α → F β\n-- infixr:100 " <$$> " => MvFunctor.map`,
		helpers: ['MvFunctor.map', '<$$>']
	},
	{
		id: 'lawful_mv_functor', ...cell('ctrl_mv_functor', 1, 0, 104, 16), name: 'LawfulMvFunctor', kind: 'class',
		tagline: 'Identity & comp laws',
		eli5: 'Promises doing nothing changes nothing, and doing two steps one-by-one equals doing them together.',
		details: 'Automatically satisfied by every `MvPFunctor` and every `MvQPF`.',
		code: `class LawfulMvFunctor {n : ℕ} (F : TypeVec n → Type*)\n    [MvFunctor F] : Prop where\n  id_map : ∀ {α} (x : F α), TypeVec.id <$$> x = x\n  comp_map : ∀ {α β γ} (g : α ⟹ β) (h : β ⟹ γ) (x : F α),\n    (h ⊚ g) <$$> x = h <$$> g <$$> x`,
		helpers: ['MvFunctor.id_map', 'MvFunctor.id_map\'', 'MvFunctor.map_map']
	},
	{
		id: 'mv_liftp', ...cell('ctrl_mv_functor', 0, 1, 104, 16), name: "LiftP / LiftP'", kind: 'def',
		tagline: 'Predicate lifting',
		eli5: 'Checks a separate rule for every compartment (e.g. *all apples are red and all numbers are even*).',
		details: "`LiftP'` adapts `LiftP` to `TypeVec` arrows. `LiftP_PredLast_iff` bridges `LiftP'` and `LiftP` on the last slot.",
		code: `def LiftP {α : TypeVec n} (P : ∀ i, α i → Prop) (x : F α) : Prop :=\n  ∃ u : F (fun i => Subtype (P i)),\n    (fun i => @Subtype.val _ (P i)) <$$> u = x\ndef LiftP' (P : α ⟹ repeat n Prop) : F α → Prop`,
		helpers: ['LiftP_def', 'LiftP_PredLast_iff', 'exists_iff_exists_of_mono']
	},
	{
		id: 'mv_liftr', ...cell('ctrl_mv_functor', 1, 1, 104, 16), name: "LiftR / LiftR'", kind: 'def',
		tagline: 'Relation lifting',
		eli5: 'Checks two boxes have the exact same shape and every paired item satisfies a matching rule $R$.',
		details: "`LiftR'` accepts product arrows `α ⊗ α ⟹ repeat n Prop`. Used directly by `Cofix.bisim` and `Cofix.bisim₂`.",
		code: `def LiftR {α : TypeVec n} (R : ∀ ⦃i⦄, α i → α i → Prop)\n    (x y : F α) : Prop :=\n  ∃ u : F (fun i => { p : α i × α i // R p.1 p.2 }), ...`,
		helpers: ['LiftR_def', 'LiftR_RelLast_iff']
	},
	{
		id: 'mv_supp', ...cell('ctrl_mv_functor', 0, 2, 104, 16), name: 'MvFunctor.supp', kind: 'def',
		tagline: 'Contents at slot $i$',
		eli5: 'Lists every item of color $i$ trapped inside the container $x$.',
		details: 'Defined universally via `LiftP`: $y \\in \\mathrm{supp}(x, i)$ iff every predicate lifted to $x$ holds on $y$.',
		code: `def supp {α : TypeVec n} (x : F α) (i : Fin2 n) : Set (α i) :=\n  { y : α i | ∀ ⦃P⦄, LiftP P x → P i y }`,
		helpers: ['of_mem_supp']
	},
	{
		id: 'mv_of_equiv', ...cell('ctrl_mv_functor', 1, 2, 104, 16), name: 'MvFunctor.ofEquiv', kind: 'def',
		tagline: 'Transport across `≃`',
		eli5: 'If your type is just a renamed twin of an existing functor, it gets `<$$>` for free!',
		details: 'Mirrored by `MvQPF.ofEquiv` in `Data/QPF/Multivariate/Basic.lean`.',
		code: `def ofEquiv {F F' : TypeVec.{u} n → Type*} [MvFunctor F']\n    (eqv : ∀ α, F α ≃ F' α) : MvFunctor F where\n  map f x := (eqv _).symm <| f <$$> eqv _ x`,
		helpers: ['MvQPF.ofEquiv']
	}
];
