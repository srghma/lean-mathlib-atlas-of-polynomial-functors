import type { NodeDef } from '#lib/types.js';
import { cell } from '../groups';

export const EXTERNAL_NODES: readonly NodeDef[] = [
	{
		id: 'sigma', ...cell('ext', 0, 0, 72), name: 'Sigma (Σ)', kind: 'external',
		tagline: 'Dependent pair ⟨a, b⟩',
		eli5: 'A box with a label $a : A$ on the outside; what fits inside depends on that label ($b : B\\,a$).',
		details: 'Core dependent pair structure backing `PFunctor.Obj`, `PFunctor.Idx`, `PFunctor.comp`, `MvPFunctor.Obj`, `WType.equivSigma`, `Fix.drec`, and `MvQPF.Sigma`.',
		code: `structure Sigma {α : Sort u} (β : α → Sort v) where\n  fst : α\n  snd : β fst`,
		helpers: ['Sigma.eta', 'Sigma.mk.inj_iff']
	},
	{
		id: 'functor', ...cell('ext', 1, 0, 72), name: 'Functor / Lawful', kind: 'external',
		tagline: 'Mappable container class',
		eli5: 'Any container you can run a function over every item inside without changing its shape (`<$>`).',
		details: 'Extended by `QPF` and instantiated by `PFunctor.Obj`. Also used with `Functor.Comp` in `QPF.comp`.',
		code: `instance : Functor P.Obj where map := @map P\ninstance : LawfulFunctor (Obj.{v} P) where\n  map_const := rfl\n  id_map x := P.id_map x\n  comp_map f g x := (P.map_map f g x).symm`,
		helpers: ['Functor.Comp', 'Functor.mapConst', 'id_map']
	},
	{
		id: 'liftp_uni', ...cell('ext', 0, 1, 72), name: 'Liftp / Liftr / supp', kind: 'external',
		tagline: 'Univariate liftings',
		eli5: '`Liftp` checks *every* item passes a test; `Liftr` matches items in two boxes; `supp` collects all items inside.',
		details: 'Characterized for both `PFunctor` and `QPF` in `Univariate/Basic.lean`.',
		code: `theorem liftp_iff (p : α → Prop) (x : P α) :\n    Liftp p x ↔ ∃ a f, x = .mk a f ∧ ∀ i, p (f i)`,
		helpers: ['Functor.Liftp', 'Functor.Liftr', 'Functor.supp']
	},
	{
		id: 'inhabited', ...cell('ext', 1, 1, 72), name: 'Inhabited / DecEq', kind: 'external',
		tagline: 'Fallback & eq classes',
		eli5: 'Promises at least one fallback value (`default`), at most one (`Subsingleton`), or yes/no equality (`DecidableEq`).',
		details: 'Covers `Inhabited`, `Nonempty`, `Subsingleton`, and `DecidableEq` used throughout `M.lean`, `Obj.iget`, and `Fix`/`Cofix`.',
		code: `class Inhabited (α : Sort u) where default : α\nclass Nonempty (α : Sort u) : Prop\nclass Subsingleton (α : Sort u) : Prop\nclass DecidableEq (α : Sort u)`,
		helpers: ['Inhabited.default', 'Nonempty', 'Subsingleton', 'DecidableEq']
	},
	{
		id: 'list', ...cell('ext', 0, 2, 72), name: 'List', kind: 'external',
		tagline: 'Finite ordered sequence',
		eli5: 'A chain of step-by-step directions like `["left", "door 2", "right"]`.',
		details: 'Used in `Univariate/M.lean` to define `Approx.Path F := List F.Idx`.',
		code: `def Path (F : PFunctor.{uA, uB}) := List F.Idx`,
		helpers: ['List.nil', 'List.cons', 'List.length']
	},
	{
		id: 'nat', ...cell('ext', 1, 2, 72), name: 'Nat (ℕ)', kind: 'external',
		tagline: '0, 1, 2, … depth index',
		eli5: 'Counting numbers telling you *how many floors deep* to draw a tree snapshot right now.',
		details: 'Indexes `CofixA`, `Agree`, `Agree\'`, `WType.depth`, `WType\' β n`, and arity `n` of `MvPFunctor n` / `MvQPF`.',
		code: `inductive CofixA : ℕ → Type (max uA uB)\n  | continue : CofixA 0\n  | intro {n} : ∀ a, (F.B a → CofixA n) → CofixA (succ n)`,
		helpers: ['Nat.zero', 'Nat.succ']
	},
	{
		id: 'sum', ...cell('ext', 0, 3, 72), name: 'Sum (⊕)', kind: 'external',
		tagline: 'Either Left or Right',
		eli5: 'A fork in the road: hand back a finished tree (`inl`) or keep growing another step (`inr`).',
		details: 'Powers short-circuiting corecursors `PFunctor.M.corec\'` and `MvQPF.Cofix.corec\'`.',
		code: `def Cofix.corec' (g : β → F (α.append1 (Cofix F α ⊕ β)))\n    (x : β) : Cofix F α`,
		helpers: ['Sum.inl', 'Sum.inr', 'Sum.elim', 'Sum.bind']
	},
	{
		id: 'pempty', ...cell('ext', 1, 3, 72), name: 'PEmpty / Empty / Unit', kind: 'external',
		tagline: '0-slot & 1-slot types',
		eli5: '`PEmpty`/`Empty` means zero doors; `Unit` means one plain label.',
		details: 'Used in `MvPFunctor.const` (`B := fun _ _ => PEmpty`) and `WType`’s default/base encodability proofs.',
		code: `def const (n : ℕ) (A : Type u) : MvPFunctor n :=\n  { A, B := fun _ _ => PEmpty }`,
		helpers: ['PEmpty.elim', 'Empty.elim', 'Unit.unit']
	},
	{
		id: 'set', ...cell('ext', 0, 4, 72), name: 'Set (univ, image)', kind: 'external',
		tagline: 'Collection of elements',
		eli5: 'A bag showing *which* values appear inside a container, ignoring order and duplicates.',
		details: 'Used in `supp_eq`, `supp_map`, and uniformity theorems across `PFunctor` and `QPF`.',
		code: `supp (.mk a f : P α) = f '' univ`,
		helpers: ['Set.univ', 'Set.image', 'image_comp']
	},
	{
		id: 'fin2', ...cell('ext', 1, 4, 72), name: 'Fin2 n', kind: 'external',
		tagline: 'Slot index $0 \\dots n-1$',
		eli5: 'Numbered stickers from $0$ to $n-1$ telling you *which* compartment of a `TypeVec n` you mean.',
		details: 'Indexes type arguments of `MvPFunctor n`, `MvQPF`, `Prj i`, `Comp`, `M.Path`, and `WPath`.',
		code: `def Prj (i : Fin2 n) (v : TypeVec.{u} n) : Type u := v i`,
		helpers: ['Fin2.fz', 'Fin2.fs']
	},
	{
		id: 'typevec', ...cell('ext', 0, 5, 72), name: 'TypeVec n', kind: 'external',
		tagline: 'Vector of $n$ types',
		eli5: 'A tray with $n$ labeled compartments: apples in slot 0, numbers in slot 1, child trees in the last slot.',
		details: 'From `Mathlib.Data.TypeVec`. Supplies arrows `⟹`, composition `⊚`, `:::`, `drop`, `last`, `splitFun`, `appendFun`, `⊗`, `Subtype_`, `PredLast`, `RelLast`.',
		code: `-- TypeVec n = Fin2 n → Type u\n-- α ⟹ β = ∀ i : Fin2 n, α i → β i\n-- α ::: β = TypeVec.append1 α β`,
		helpers: ['TypeVec.comp', 'TypeVec.drop', 'TypeVec.last', 'splitFun', 'appendFun', 'Subtype_', 'RelLast', 'PredLast']
	},
	{
		id: 'quot', ...cell('ext', 1, 5, 72), name: 'Quot / EqvGen', kind: 'external',
		tagline: 'Quotient & equiv closure',
		eli5: 'Glues together things treated as "the same" under rule `r`, so you only keep what matters.',
		details: 'Backs `Cofix := Quot Mcongr`, `Quot1 := Quot R`, and `M.bisim₀`/`bisim\'` (`Relation.EqvGen`, `Quot.lift`, `Quot.out`).',
		code: `def Cofix (F : TypeVec (n + 1) → Type u) [MvQPF F] (α : TypeVec n) :=\n  Quot (@Mcongr _ F _ α)`,
		helpers: ['Quot.mk', 'Quot.lift', 'Quot.sound', 'Quot.out', 'Quot.factor_mk_eq', 'Relation.EqvGen']
	},
	{
		id: 'encodable', ...cell('ext', 0, 6, 72), name: 'Encodable / Fintype', kind: 'external',
		tagline: 'Finite & number-coded',
		eli5: '`Fintype` lists all elements finitely; `Encodable` assigns every element a unique ID number.',
		details: 'Used in `Data/W/Basic.lean` to show `WType β` is `Encodable`.',
		code: `instance [Encodable α] [∀ a, Fintype (β a)]\n    [∀ a, Encodable (β a)] : Encodable (WType β)`,
		helpers: ['Encodable.ofLeftInverse', 'Fintype']
	},
	{
		id: 'finset', ...cell('ext', 1, 6, 72), name: 'Finset', kind: 'external',
		tagline: 'Finite set (for sup)',
		eli5: 'A finite pile so you can always find the tallest child tree without searching forever.',
		details: 'Used in `WType.depth` via `Finset.sup Finset.univ`.',
		code: `def depth : WType β → ℕ\n  | ⟨_, f⟩ => (Finset.sup Finset.univ fun n => depth (f n)) + 1`,
		helpers: ['Finset.sup', 'Finset.univ', 'Finset.le_sup']
	},
	{
		id: 'punit_ulift', ...cell('ext', 0, 7, 72), name: 'PUnit / ULift / PLift', kind: 'external',
		tagline: 'Universe & Prop wrappers',
		eli5: 'Tiny cardboard adapters that lift a yes/no fact (`Prop`) or a small type up into a bigger universe slot.',
		details: 'Used in `MvQPF.Prj.P` (`A := PUnit`, `B _ j := ULift <| PLift <| i = j`).',
		code: `def Prj.P : MvPFunctor.{u} n where\n  A := PUnit\n  B _ j := ULift <| PLift <| i = j`,
		helpers: ['PUnit', 'ULift', 'PLift']
	},
	{
		id: 'setoid', ...cell('ext', 1, 7, 72), name: 'Setoid / Quotient', kind: 'external',
		tagline: 'Packaged equiv relation',
		eli5: 'A rulebook bundling a relation together with proofs of reflexive, symmetric, and transitive — ready to quotient.',
		details: 'Used in `QPF.Wsetoid` / `QPF.Fix` and `MvQPF.wSetoid` / `MvQPF.Fix`.',
		code: `def Fix (F : Type u → Type u) [q : QPF F] :=\n  Quotient (Wsetoid : Setoid q.P.W)`,
		helpers: ['Setoid', 'Quotient', 'Quotient.lift', 'Quotient.ind']
	}
];
