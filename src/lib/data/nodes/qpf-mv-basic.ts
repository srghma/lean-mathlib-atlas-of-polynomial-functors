import type { NodeDef } from '#lib/types.js';
import { cell } from '../groups';

export const QPF_MV_BASIC_NODES: readonly NodeDef[] = [
	{
		id: 'mvqpf', ...cell('qpf_mv_basic', 0, 0, 106, 16), name: 'MvQPF', kind: 'class',
		tagline: 'Multivariate QPF class',
		eli5: 'An $n$-ary functor `F` represented as a quotient of an `MvPFunctor n` — the LEGO toolkit for defining exotic trees in Lean!',
		details: 'Mix-and-match building block closed under `Fix`, `Cofix`, `Quot`, `Comp`, `Sigma`, `Pi`, `Prj`, and `Const` (e.g. `Tree a := Fix (node a (Multiset ·))`).',
		code: `class MvQPF {n : ℕ} (F : TypeVec.{u} n → Type*)\n    extends MvFunctor F where\n  P : MvPFunctor.{u} n\n  abs : ∀ {α}, P α → F α\n  repr : ∀ {α}, F α → P α\n  abs_repr : ∀ {α} (x : F α), abs (repr x) = x\n  abs_map : ∀ {α β} (f : α ⟹ β) (p : P α),\n    abs (f <$$> p) = f <$$> abs p`,
		helpers: ['MvQPF.id_map', 'MvQPF.comp_map']
	},
	{
		id: 'mvqpf_lawful', ...cell('qpf_mv_basic', 1, 0, 106, 16), name: 'lawfulMvFunctor', kind: 'ops',
		tagline: 'Every `MvQPF` is lawful',
		eli5: 'Just by inheriting from a box blueprint `P`, every `MvQPF` automatically obeys the functor laws!',
		details: 'Global instance (priority 100) proved in 2 lines each via `abs_repr` and `abs_map`.',
		code: `instance (priority := 100) lawfulMvFunctor :\n    LawfulMvFunctor F where\n  id_map := @MvQPF.id_map n F _\n  comp_map := @comp_map n F _`,
		helpers: ['MvQPF.id_map', 'MvQPF.comp_map']
	},
	{
		id: 'mvqpf_lift', ...cell('qpf_mv_basic', 0, 1, 106, 16), name: 'liftP / liftR / supp', kind: 'ops',
		tagline: 'QPF lifting theorems',
		eli5: 'Tests a rule on `x : F α` by checking it on some box representation `abs ⟨a, f⟩ = x`.',
		details: 'Also proves `has_good_supp_iff` characterizing when `LiftP` is determined strictly by `supp`.',
		code: `theorem liftP_iff (p : ∀ ⦃i⦄, α i → Prop) (x : F α) :\n    LiftP p x ↔ ∃ a f, x = abs ⟨a, f⟩ ∧ ∀ i j, p (f i j)`,
		helpers: ['liftR_iff', 'mem_supp', 'supp_eq', 'has_good_supp_iff']
	},
	{
		id: 'mvqpf_uniform', ...cell('qpf_mv_basic', 1, 1, 106, 16), name: 'IsUniform / Preservation', kind: 'def',
		tagline: 'Same value ⇒ same items',
		eli5: 'No matter which box representation you pick for `x`, the set of items of each color `i` is identical.',
		details: 'Equivalence: `SuppPreservation ↔ IsUniform ↔ LiftPPreservation`.',
		code: `def IsUniform : Prop :=\n  ∀ a a' f f', abs ⟨a, f⟩ = abs ⟨a', f'⟩ →\n    ∀ i, f i '' univ = f' i '' univ`,
		helpers: ['LiftPPreservation', 'SuppPreservation', 'supp_eq_of_isUniform', 'supp_map']
	},
	{
		id: 'mvqpf_of_equiv', ...cell('qpf_mv_basic', 0, 2, 106, 16), name: 'MvQPF.ofEquiv', kind: 'def',
		tagline: 'Transport QPF across `≃`',
		eli5: 'If `F` is a renamed twin of an `MvQPF` `F\'`, then `F` inherits `MvQPF` immediately.',
		details: 'Composes `abs` with `(eqv _).symm` and `repr` with `eqv _`.',
		code: `def ofEquiv {F F' : TypeVec.{u} n → Type*}\n    [q : MvQPF F'] [MvFunctor F] (eqv : ∀ α, F α ≃ F' α) :\n    MvQPF F`,
		helpers: ['MvFunctor.ofEquiv']
	},
	{
		id: 'mvqpf_inst_pf', ...cell('qpf_mv_basic', 1, 2, 106, 16), name: 'instMvQPFObj', kind: 'ops',
		tagline: 'Every `MvPFunctor` is QPF',
		eli5: 'Every raw box blueprint is trivially a quotient of itself (glue nothing together!).',
		details: 'Sets `P := P`, `abs := id`, `repr := id`.',
		code: `instance MvPFunctor.instMvQPFObj {n} (P : MvPFunctor n) :\n    MvQPF P where\n  P := P; abs := id; repr := id`,
		helpers: ['MvPFunctor']
	}
];
