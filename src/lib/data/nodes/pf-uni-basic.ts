import type { NodeDef } from '#lib/types.js';
import { cell } from '../groups';

export const PF_UNI_BASIC_NODES: readonly NodeDef[] = [
	{
		id: 'pfunc', ...cell('pf_uni_basic', 0, 0, 104, 16), name: 'PFunctor', kind: 'structure',
		tagline: 'Shape $A$ + slots $B\\,a$',
		eli5: 'A blueprint for boxes: $A$ names every shape, and $B\\,a$ counts the empty slots on shape $a$.',
		details: 'Represents the polynomial functor $P(\\alpha) = \\sum_{a:A} \\alpha^{B\\,a}$ with independent universes `uA`, `uB`.',
		code: `@[pp_with_univ]\nstructure PFunctor where\n  A : Type uA\n  B : A → Type uB`,
		helpers: ['Inhabited PFunctor']
	},
	{
		id: 'pfunc_obj', ...cell('pf_uni_basic', 1, 0, 104, 16), name: 'PFunctor.Obj', kind: 'def',
		tagline: '$P\\,\\alpha = \\Sigma a, B\\,a \\to \\alpha$',
		eli5: 'A real box filled with $\\alpha$ items: pick one shape $a$, then fill every slot in $B\\,a$.',
		details: 'Coerced via `CoeFun`. Prefer `Obj.mk`, `Obj.fst`, `Obj.snd`, `Obj.rec` over raw `Sigma` constructors.',
		code: `def Obj (α : Type v) : Type (max v uA uB) :=\n  Σ x : P.A, P.B x → α\ndef Obj.mk (a : P.A) (f : P.B a → α) : P α := ⟨a, f⟩`,
		helpers: ['Obj.mk', 'Obj.rec', 'Obj.fst', 'Obj.snd', 'Obj.eta', 'Obj.iget']
	},
	{
		id: 'pfunc_map', ...cell('pf_uni_basic', 0, 1, 104, 16), name: 'PFunctor.map', kind: 'def',
		tagline: 'Map $f$ over all slots',
		eli5: 'Keep the exact same box shape and run $f$ on every toy sitting in its slots.',
		details: 'Universe-polymorphic map powering `Functor` and `LawfulFunctor` instances, plus `liftp_iff`, `liftr_iff`, and `supp_eq`.',
		code: `def map (f : α → β) : P α → P β :=\n  fun x => .mk x.fst (f ∘ x.snd)`,
		helpers: ['map_eq_map', 'id_map', 'map_map', 'iget_map', 'liftp_iff', 'liftr_iff', 'supp_eq']
	},
	{
		id: 'pfunc_w', ...cell('pf_uni_basic', 1, 1, 104, 16), name: 'PFunctor.W', kind: 'def',
		tagline: 'Alias for `WType P.B`',
		eli5: 'Keep plugging `P` boxes into their own slots until you hit zero-slot leaves — a finite tree!',
		details: 'Packages `WType` from `Data/W/Basic.lean` with `W.head`, `W.children`, `W.dest`, and `W.mk`.',
		code: `def W : Type (max uA uB) := WType P.B\ndef W.dest : W P → P (W P) | ⟨a, f⟩ => ⟨a, f⟩\ndef W.mk : P (W P) → W P | ⟨a, f⟩ => ⟨a, f⟩`,
		helpers: ['W.head', 'W.children', 'W.dest', 'W.mk', 'W.dest_mk', 'W.mk_dest']
	},
	{
		id: 'pfunc_idx', ...cell('pf_uni_basic', 0, 2, 104, 16), name: 'PFunctor.Idx', kind: 'def',
		tagline: 'Address $\\langle \\text{shape}, \\text{slot} \\rangle$',
		eli5: 'A single GPS pin saying "look at shape $a$, specifically slot $i$ inside it."',
		details: 'Indexes into `P α` (used by `Obj.iget`) and serves as the step alphabet for `Approx.Path := List F.Idx`.',
		code: `def Idx : Type (max uA uB) :=\n  Σ x : P.A, P.B x`,
		helpers: ['Idx.inhabited', 'Obj.iget']
	},
	{
		id: 'pfunc_comp', ...cell('pf_uni_basic', 1, 2, 104, 16), name: 'PFunctor.comp', kind: 'def',
		tagline: 'Composition $P_2 \\circ P_1$',
		eli5: 'An outer box $P_2$ whose slots each hold an inner box $P_1$, flattened into one mega-blueprint.',
		details: 'Used directly by `QPF.comp` to compose two univariate QPFs.',
		code: `def comp (P₂ P₁ : PFunctor) : PFunctor where\n  A := Σ a₂ : P₂.A, P₂.B a₂ → P₁.A\n  B a₂a₁ := Σ u : P₂.B a₂a₁.1, P₁.B (a₂a₁.2 u)`,
		helpers: ['comp.mk', 'comp.get']
	}
];
