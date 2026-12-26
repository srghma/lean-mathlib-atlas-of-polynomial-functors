import type { NodeDef } from '#lib/types.js';
import { cell } from '../groups';

export const PF_UNI_M_NODES: readonly NodeDef[] = [
	{
		id: 'cofixa', ...cell('pf_uni_m', 0, 0, 98), name: 'Approx.CofixA', kind: 'inductive',
		tagline: 'Depth-$n$ tree snapshot',
		eli5: 'You cannot draw an infinite tree at once, so draw only the top $n$ floors. Floor 0 just writes `...`.',
		details: 'Finite approximation type indexed by $n : \\mathbb{N}$. `CofixA F 0` is a `Subsingleton`.',
		code: `inductive CofixA : ℕ → Type (max uA uB)\n  | continue : CofixA 0\n  | intro {n} : ∀ a, (F.B a → CofixA n) → CofixA (succ n)`,
		helpers: ['CofixA.default', 'head\'', 'children\'', 'truncate', 'sCorec', 'Approx.sMk']
	},
	{
		id: 'agree', ...cell('pf_uni_m', 1, 0, 98), name: 'Approx.Agree', kind: 'inductive',
		tagline: 'Snapshot $n$ matches $n+1$',
		eli5: 'Checks that floor $n+1$ did not secretly redraw anything already fixed at floor $n$.',
		details: 'Inductive consistency relation between `CofixA F n` and `CofixA F (n + 1)`. Equivalent to `truncate y = x`.',
		code: `inductive Agree : ∀ {n}, CofixA F n → CofixA F (n + 1) → Prop\n  | continu x y : Agree x y\n  | intro x x' : (∀ i, Agree (x i) (x' i)) →\n      Agree (.intro a x) (.intro a x')`,
		helpers: ['agree_trivial', 'agree_children', 'truncate_eq_of_agree']
	},
	{
		id: 'allagree', ...cell('pf_uni_m', 0, 1, 98), name: 'Approx.AllAgree', kind: 'def',
		tagline: 'Every layer agrees',
		eli5: 'An infinite flipbook of snapshots where every single page strictly agrees with the page before it.',
		details: 'Required invariant on `MIntl.approx` so the sequence defines one coherent infinite tree.',
		code: `def AllAgree (x : ∀ n, CofixA F n) :=\n  ∀ n, Agree (x n) (x (succ n))`,
		helpers: ['head_succ\'', 'P_corec', 'Approx.P_mk']
	},
	{
		id: 'approx_path', ...cell('pf_uni_m', 1, 1, 98), name: 'Approx.Path', kind: 'def',
		tagline: '`List F.Idx` route',
		eli5: 'A treasure map of pins walking from the root down to any node inside an infinite tree.',
		details: 'Used by `M.isubtree`, `M.iselect`, and `M.ext` (two trees match iff every path yields the same head).',
		code: `def Path (F : PFunctor.{uA, uB}) := List F.Idx`,
		helpers: ['Path.inhabited', 'isubtree', 'iselect']
	},
	{
		id: 'mintl', ...cell('pf_uni_m', 0, 2, 98), name: 'MIntl', kind: 'structure',
		tagline: 'Internal `M` record',
		eli5: 'The filing cabinet holding the stack of snapshots plus a certificate that they all match.',
		details: 'Named `MIntl` to avoid clashes between generated structure names and `M.mk` / `M.casesOn`.',
		code: `structure MIntl where\n  approx : ∀ n, CofixA F n\n  consistent : AllAgree approx`,
		helpers: ['MIntl.inhabited', 'M.default_consistent']
	},
	{
		id: 'uni_m_type', ...cell('pf_uni_m', 1, 2, 98), name: 'PFunctor.M', kind: 'def',
		tagline: 'Potentially infinite tree',
		eli5: 'Like `W`, except branches can keep growing downward forever (streams, infinite game trees, …)!',
		details: 'Final coalgebra ($\\nu F$) of `PFunctor`. Provides `corec`, `corec₁`, `corec\'`, `dest`, `mk`, `casesOn\'`, `ext`, and `corec_unique`.',
		code: `def M := MIntl F\ndef dest : M F → F (M F)\nprotected def mk : F (M F) → M F\nprotected def corec (f : X → F X) (i : X) : M F`,
		helpers: ['M.head', 'M.children', 'M.dest', 'M.mk', 'M.corec', 'M.corec₁', 'M.corec\'', 'M.ext']
	},
	{
		id: 'agree_prime', ...cell('pf_uni_m', 0, 3, 98), name: "M.Agree'", kind: 'inductive',
		tagline: 'Equal up to depth $n$',
		eli5: 'Two infinite trees look identical for the top $n$ floors — whatever happens deeper doesn’t matter yet.',
		details: 'Proven equivalent to `Agree (x.approx n) (y.approx (n + 1))` in `agree_iff_agree\'`.',
		code: `inductive Agree' : ℕ → M F → M F → Prop\n  | trivial x y : Agree' 0 x y\n  | step x y : x' = .mk ⟨a, x⟩ → y' = .mk ⟨a, y⟩ →\n      (∀ i, Agree' n (x i) (y i)) → Agree' (succ n) x' y'`,
		helpers: ['agree\'_refl', 'agree_iff_agree\'', 'ext_aux']
	},
	{
		id: 'ispath', ...cell('pf_uni_m', 1, 3, 98), name: 'M.IsPath', kind: 'inductive',
		tagline: 'Valid path in `x : M F`',
		eli5: 'Checks your treasure map doesn’t walk off a cliff — every door actually exists on tree `x`.',
		details: 'Invalid paths return `head default` in `iselect_eq_default`.',
		code: `inductive IsPath : Path F → M F → Prop\n  | nil x : IsPath [] x\n  | cons xs x f i : x = M.mk (.mk a f) →\n      IsPath xs (f i) → IsPath (⟨a, i⟩ :: xs) x`,
		helpers: ['isPath_cons', 'isPath_cons\'', 'iselect_eq_default']
	},
	{
		id: 'isbisim', ...cell('pf_uni_m', 'center', 4, 98), name: 'M.IsBisimulation', kind: 'structure',
		tagline: 'Coinductive eq proof',
		eli5: 'Check the tops match, and promise you can play the same matching game on every pair of subtrees!',
		details: 'Prop structure powering `eq_of_bisim`, `M.bisim`, `M.bisim\'`, and `corec_unique`.',
		code: `structure IsBisimulation : Prop where\n  head : M.mk (.mk a f) ~ M.mk (.mk a' f') → a = a'\n  tail : M.mk (.mk a f) ~ M.mk (.mk a f') → ∀ i, f i ~ f' i`,
		helpers: ['nth_of_bisim', 'eq_of_bisim', 'M.bisim', 'M.bisim\'', 'corec_unique']
	}
];
