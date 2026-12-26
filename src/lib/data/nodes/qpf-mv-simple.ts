import type { NodeDef } from '#lib/types.js';
import { cell } from '../groups';

export const QPF_MV_SIMPLE_NODES: readonly NodeDef[] = [
	// Prj.lean
	{
		id: 'qpf_prj', ...cell('qpf_mv_prj', 0, 0, 106), name: 'MvQPF.Prj', kind: 'def',
		tagline: 'Pick slot $i$: `v i`',
		eli5: 'A simple wire that ignores every other color in the tray and hands back only compartment $i$!',
		details: 'Defined in `Constructions/Prj.lean`. Gives `Prj i` both `MvFunctor` and `MvQPF` instances.',
		code: `def Prj (i : Fin2 n) (v : TypeVec.{u} n) : Type u := v i\ndef Prj.map (f : α ⟹ β) : Prj i α → Prj i β := f _`,
		helpers: ['Prj.inhabited', 'Prj.map', 'Prj.mvfunctor', 'Prj.abs', 'Prj.repr']
	},
	{
		id: 'qpf_prj_p', ...cell('qpf_mv_prj', 1, 0, 106), name: 'Prj.P / Prj.mvqpf', kind: 'def',
		tagline: 'Single-slot `MvPFunctor`',
		eli5: 'One boring shape (`PUnit`) with exactly one door — only open when `j = i`!',
		details: 'Uses `ULift <| PLift <| i = j` to place the equality proof into universe `u`.',
		code: `def Prj.P : MvPFunctor.{u} n where\n  A := PUnit\n  B _ j := ULift <| PLift <| i = j\ninstance Prj.mvqpf : MvQPF (Prj i)`,
		helpers: ['Prj.abs', 'Prj.repr']
	},

	// Const.lean
	{
		id: 'qpf_const', ...cell('qpf_mv_const', 0, 0, 106), name: 'MvQPF.Const', kind: 'def',
		tagline: 'Constant functor `A`',
		eli5: 'Turns a plain type like `Nat` into an $n$-ary functor that always ignores the input tray and returns `Nat`.',
		details: 'Defined in `Constructions/Const.lean` with `Const.mk`, `Const.get`, and identity `Const.map`.',
		code: `def Const (n : ℕ) (A : Type*) (_v : TypeVec.{u} n) : Type _ := A\nprotected def Const.map : Const n A α → Const n A β := id`,
		helpers: ['Const.mk', 'Const.get', 'Const.map', 'Const.inhabited']
	},
	{
		id: 'qpf_const_inst', ...cell('qpf_mv_const', 1, 0, 106), name: 'Const.mvqpf', kind: 'ops',
		tagline: 'Backed by `MvPFunctor.const`',
		eli5: 'Zero-slot bricks are trivially represented by `MvPFunctor.const n A`!',
		details: 'Uses `const.get` as `abs` and `const.mk n` as `repr`.',
		code: `instance Const.mvqpf : @MvQPF _ (Const n A) where\n  P := MvPFunctor.const n A\n  abs x := MvPFunctor.const.get x\n  repr x := MvPFunctor.const.mk n x`,
		helpers: ['const.get_mk', 'const.get_map']
	},

	// Quot.lean
	{
		id: 'qpf_quot1', ...cell('qpf_mv_quot', 0, 0, 116), name: 'MvQPF.Quot1', kind: 'def',
		tagline: 'Functorial quotient',
		eli5: 'Glues together elements of `F α` under a rule `R` (like ignoring order in a `List` to get a `Multiset`!).',
		details: 'Defined in `Constructions/Quot.lean`. Needs `Hfunc` proving `R` is preserved by `<$$>` to build `Quot1.mvFunctor`.',
		code: `def Quot1 (R : ∀ ⦃α⦄, F α → F α → Prop) (α : TypeVec n) :=\n  Quot (@R α)\ndef Quot1.mvFunctor (Hfunc) : MvFunctor (Quot1 R)`,
		helpers: ['Quot1.inhabited', 'Quot1.map', 'Quot1.mvFunctor']
	},
	{
		id: 'qpf_quot_ops', ...cell('qpf_mv_quot', 1, 0, 116), name: 'quotientQPF / relQuot', kind: 'def',
		tagline: 'Quotient preserves QPF',
		eli5: 'Any quotient of an `MvQPF` is *still* an `MvQPF` — reusing the exact same blueprint `q.P`!',
		details: '`relQuot` is `noncomputable` because it uses `Quot.out` as the right inverse of `Quot.mk`.',
		code: `def quotientQPF (FG_abs_repr) (FG_abs_map) : MvQPF G\nnoncomputable def relQuot (Hfunc) : @MvQPF _ (Quot1 R) :=\n  @quotientQPF ... Quot.mk Quot.out ...`,
		helpers: ['Quot.out', 'Quot.out_eq']
	}
];
