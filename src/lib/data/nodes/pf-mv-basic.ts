import type { NodeDef } from '#lib/types.js';
import { cell } from '../groups';

export const PF_MV_BASIC_NODES: readonly NodeDef[] = [
	{
		id: 'mv_pfunc', ...cell('pf_mv_basic', 0, 0, 104), name: 'MvPFunctor n', kind: 'structure',
		tagline: '$n$-slot polynomial functor',
		eli5: 'Like `PFunctor`, but every box shape has $n$ differently colored slot types instead of just one.',
		details: 'Maps `TypeVec n → Type u`. Every `MvPFunctor n` is trivially an `MvQPF` via `MvPFunctor.instMvQPFObj`.',
		code: `structure MvPFunctor (n : ℕ) where\n  A : Type u\n  B : A → TypeVec.{u} n`,
		helpers: ['Inhabited (MvPFunctor n)', 'instMvQPFObj']
	},
	{
		id: 'mv_obj', ...cell('pf_mv_basic', 1, 0, 104), name: 'MvPFunctor.Obj', kind: 'def',
		tagline: '$P\\,\\alpha = \\Sigma a, P.B\\,a \\Longrightarrow \\alpha$',
		eli5: 'A filled multi-colored box: pick shape $a$, then fill every color $i$ from compartment $\\alpha\\,i$.',
		details: 'Coerced via `CoeFun` so `P α` means `P.Obj α`.',
		code: `@[coe]\ndef Obj (α : TypeVec.{u} n) : Type u :=\n  Σ a : P.A, P.B a ⟹ α`,
		helpers: ['Obj.inhabited']
	},
	{
		id: 'mv_map', ...cell('pf_mv_basic', 0, 1, 104), name: 'MvPFunctor.map', kind: 'def',
		tagline: 'Map $n$ functions at once',
		eli5: 'Run a separate function on each color of slot without changing the box shape.',
		details: 'Instantiates `MvFunctor` and `LawfulMvFunctor`. Also proves `liftP_iff`, `liftR_iff`, and `supp_eq`.',
		code: `def map {α β : TypeVec n} (f : α ⟹ β) : P α → P β :=\n  fun ⟨a, g⟩ => ⟨a, TypeVec.comp f g⟩`,
		helpers: ['id_map', 'comp_map', 'liftP_iff', 'liftR_iff', 'supp_eq']
	},
	{
		id: 'mv_const', ...cell('pf_mv_basic', 1, 1, 104), name: 'MvPFunctor.const', kind: 'def',
		tagline: 'Constant functor (0 slots)',
		eli5: 'A solid brick labeled from $A$ with zero slots (`PEmpty`), so it ignores $\\alpha$.',
		details: 'Underlying polynomial functor for `MvQPF.Const n A`.',
		code: `def const (n : ℕ) (A : Type u) : MvPFunctor n :=\n  { A, B := fun _ _ => PEmpty }`,
		helpers: ['const.mk', 'const.get', 'const.get_map', 'const.mk_get']
	},
	{
		id: 'mv_comp', ...cell('pf_mv_basic', 0, 2, 104), name: 'MvPFunctor.comp', kind: 'def',
		tagline: 'Multi-sorted composition',
		eli5: 'Outer box $P$ where each colored slot $j$ holds its own inner box $Q\\,j$, fused into one blueprint.',
		details: 'Underlying polynomial functor for `MvQPF.Comp F G`.',
		code: `def comp (P : MvPFunctor n) (Q : Fin2 n → MvPFunctor m) :\n    MvPFunctor m where\n  A := Σ a₂ : P.A, ∀ i, P.B a₂ i → (Q i).A\n  B a i := Σ j b, (Q j).B (a.snd j b) i`,
		helpers: ['comp.mk', 'comp.get', 'comp.get_map']
	},
	{
		id: 'mv_drop', ...cell('pf_mv_basic', 1, 2, 104), name: 'MvPFunctor.drop', kind: 'def',
		tagline: 'Data slots (first $n$ of $n+1$)',
		eli5: 'Keep only the first $n$ colors — those are the **data stickers** stored on each tree node.',
		details: 'Separates non-recursive parameters $\\alpha : \\mathrm{TypeVec}\\,n$ from the recursive child slot.',
		code: `def drop (P : MvPFunctor.{u} (n + 1)) : MvPFunctor n where\n  A := P.A\n  B a := (P.B a).drop`,
		helpers: ['TypeVec.drop']
	},
	{
		id: 'mv_last', ...cell('pf_mv_basic', 0, 3, 104), name: 'MvPFunctor.last', kind: 'def',
		tagline: 'Child slot (last of $n+1$)',
		eli5: 'Keep *only* the last color — a univariate blueprint describing the blank tree skeleton!',
		details: '`P.last.M` and `P.last.W` supply the dataless tree shapes for `MvPFunctor.M` and `MvPFunctor.W`.',
		code: `def last (P : MvPFunctor.{u} (n + 1)) : PFunctor where\n  A := P.A\n  B a := (P.B a).last`,
		helpers: ['TypeVec.last', 'P.last.M', 'P.last.W']
	},
	{
		id: 'mv_append', ...cell('pf_mv_basic', 1, 3, 104), name: 'appendContents', kind: 'abbrev',
		tagline: 'Glue `drop` + `last` arrows',
		eli5: 'Zipper the $n$ data colors and the child color back together into one complete node filler.',
		details: 'Shorthand for `splitFun f\' f : P.B a ⟹ (α ::: β)`.',
		code: `abbrev appendContents (f' : P.drop.B a ⟹ α)\n    (f : P.last.B a → β) : P.B a ⟹ (α ::: β) :=\n  splitFun f' f`,
		helpers: ['TypeVec.splitFun']
	}
];
