import type { NodeDef } from '#lib/types.js';
import { cell } from '../groups';

export const QPF_MV_COMBINATORS_NODES: readonly NodeDef[] = [
	// Comp.lean
	{
		id: 'qpf_comp', ...cell('qpf_mv_comp', 0, 0, 106), name: 'MvQPF.Comp', kind: 'def',
		tagline: 'Nested functors $F(G_0,\\dots,G_{n-1})$',
		eli5: 'Plugs an entire row of inner functors `G i` directly into every slot of an outer functor `F`.',
		details: 'Defined in `Constructions/Comp.lean` with `Comp.mk`, `Comp.get`, and `Comp.map` via `Comp.map\'`.',
		code: `def Comp (F : TypeVec.{u} n → Type*)\n    (G : Fin2 n → TypeVec.{u} m → Type u)\n    (v : TypeVec.{u} m) : Type _ :=\n  F fun i : Fin2 n ↦ G i v`,
		helpers: ['Comp.mk', 'Comp.get', 'Comp.map\'', 'Comp.map', 'Comp.map_mk']
	},
	{
		id: 'qpf_comp_inst', ...cell('qpf_mv_comp', 1, 0, 106), name: 'instance : MvQPF (Comp F G)', kind: 'ops',
		tagline: 'Backed by `MvPFunctor.comp`',
		eli5: 'Just fuse the outer blueprint and inner blueprints using `MvPFunctor.comp`!',
		details: 'Composes `abs` / `repr` layer-by-layer and proves `abs_repr` and `abs_map` via `map_map`.',
		code: `instance [MvQPF F] [∀ i, MvQPF (G i)] : MvQPF (Comp F G) where\n  P := MvPFunctor.comp (P F) fun i ↦ P (G i)\n  abs := Comp.mk ∘ (map fun _ ↦ abs) ∘ abs ∘ comp.get`,
		helpers: ['comp.get_mk', 'comp.get_map']
	},

	// Sigma.lean
	{
		id: 'qpf_sigma', ...cell('qpf_mv_sigma', 0, 0, 112), name: 'MvQPF.Sigma', kind: 'def',
		tagline: 'Dependent sum $\\Sigma a, F\\,a\\,v$',
		eli5: 'Pick a tag $a : A$ (like `nil` vs `cons`), then hold a value from the matching functor $F\\,a$.',
		details: 'Represents tagged unions (coproducts) as QPFs! `Sigma.P` takes the sigma of all head types.',
		code: `def Sigma (v : TypeVec.{u} n) : Type u := Σ α : A, F α v\nprotected def Sigma.P : MvPFunctor n :=\n  ⟨Σ a, (P (F a)).A, fun x => (P (F x.1)).B x.2⟩`,
		helpers: ['Sigma.abs', 'Sigma.repr', 'Sigma.inhabited']
	},
	{
		id: 'qpf_pi', ...cell('qpf_mv_sigma', 1, 0, 112), name: 'MvQPF.Pi', kind: 'def',
		tagline: 'Dependent product $\\forall a, F\\,a\\,v$',
		eli5: 'A bundle holding *one* value of $F\\,a$ for every single index $a : A$ (generalizes tuples/records!).',
		details: 'Represents products/function spaces as QPFs! `Pi.P` combines child slots with `Σ a, (P (F a)).B (x a) i`.',
		code: `def Pi (v : TypeVec.{u} n) : Type u := ∀ α : A, F α v\nprotected def Pi.P : MvPFunctor n :=\n  ⟨∀ a, (P (F a)).A, fun x i => Σ a, (P (F a)).B (x a) i⟩`,
		helpers: ['Pi.abs', 'Pi.repr', 'Pi.inhabited']
	}
];
