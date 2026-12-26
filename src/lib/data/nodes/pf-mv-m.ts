import type { NodeDef } from '#lib/types.js';
import { cell } from '../groups';

export const PF_MV_M_NODES: readonly NodeDef[] = [
	{
		id: 'mv_m_path', ...cell('pf_mv_m', 0, 0, 108, 16), name: 'M.Path', kind: 'inductive',
		tagline: 'Path in blank infinite tree',
		eli5: 'Either stop at a data sticker on this node (`root`), or step into child $j$ and keep walking (`child`).',
		details: 'Uses equality hypothesis `h : PFunctor.M.dest x = ⟨a, f⟩` because `PFunctor.M` is coinductive.',
		code: `inductive M.Path : P.last.M → Fin2 n → Type u\n  | root x a f (h : PFunctor.M.dest x = ⟨a, f⟩) i c\n  | child x a f (h : PFunctor.M.dest x = ⟨a, f⟩) j i c`,
		helpers: ['M.Path.inhabited']
	},
	{
		id: 'mv_mp', ...cell('pf_mv_m', 1, 0, 108, 16), name: 'MvPFunctor.mp', kind: 'def',
		tagline: 'M-type as `MvPFunctor n`',
		eli5: 'The whole $n$-ary M-type is itself a polynomial functor: shape = blank infinite tree, slots = all GPS paths!',
		details: 'Also reused as the polynomial representation `P := q.P.mp` in `MvQPF.mvqpfCofix`!',
		code: `def mp : MvPFunctor n where\n  A := P.last.M\n  B := M.Path P`,
		helpers: ['castDropB', 'castLastB']
	},
	{
		id: 'mv_m_type', ...cell('pf_mv_m', 0, 1, 108, 16), name: 'MvPFunctor.M', kind: 'def',
		tagline: '$n$-ary M-type $= P.\\mathrm{mp}\\,\\alpha$',
		eli5: 'A potentially infinite blank tree paired with a function painting data from $\\alpha$ onto every path.',
		details: 'Gets `MvFunctor` and `Inhabited` automatically via `P.mp`. Underlying carrier of `MvQPF.Cofix`.',
		code: `def M (α : TypeVec n) : Type _ := P.mp α\ninstance mvfunctorM : MvFunctor P.M`,
		helpers: ['mvfunctorM', 'inhabitedM', 'M.dest_map', 'M.map_dest']
	},
	{
		id: 'mv_m_corec', ...cell('pf_mv_m', 1, 1, 108, 16), name: 'M.corec / dest / mk', kind: 'ops',
		tagline: 'Build & unfold $n$-ary M',
		eli5: '`corec` grows shape and paints data lazily from a state $\\beta$; `dest` peels off the root.',
		details: 'Splits corecursion into `corecShape` and `corecContents`. Defines `M.mk` in terms of `M.corec`.',
		code: `def M.corec (g : β → P (α.append1 β)) : β → P.M α\ndef M.dest (x : P.M α) : P (α ::: P.M α)\ndef M.mk : P (α.append1 (P.M α)) → P.M α`,
		helpers: ['M.corecShape', 'M.corecContents', 'M.corec\'', 'M.dest\'', 'M.dest_corec']
	},
	{
		id: 'mv_m_bisim', ...cell('pf_mv_m', 'center', 2, 108, 16), name: "M.bisim / bisim₀ / bisim'", kind: 'ops',
		tagline: 'Equality for $n$-ary M',
		eli5: 'Two infinite painted trees agree if their tops match and their children can be matched forever.',
		details: '`bisim₀` and `bisim\'` lift the relation through `Quot.mk R` and `Relation.EqvGen R`.',
		code: `theorem M.bisim (R : P.M α → P.M α → Prop)\n    (h : ∀ x y, R x y → ∃ a f f₁ f₂, ...) : R x y → x = y`,
		helpers: ['M.bisim_lemma', 'M.bisim₀', 'M.bisim\'']
	}
];
