import type { NodeDef } from '#lib/types.js';
import { cell } from '../groups';

export const QPF_MV_COFIX_NODES: readonly NodeDef[] = [
	{
		id: 'mvcofix_corecf', ...cell('qpf_mv_cofix', 0, 0, 100), name: 'MvQPF.corecF', kind: 'def',
		tagline: 'Unfold `q.P.M α` via `F`',
		eli5: 'Grows a concrete infinite `M`-tree from seed `β`, turning each `F` step into a `P` step using `repr`.',
		details: 'Basis for `Cofix.corec` and `mRepr := corecF (abs ∘ M.dest q.P)`.',
		code: `def corecF (g : β → F (α.append1 β)) : β → q.P.M α :=\n  M.corec _ fun x => repr (g x)`,
		helpers: ['corecF_eq', 'mRepr']
	},
	{
		id: 'mvcofix_precongr', ...cell('qpf_mv_cofix', 1, 0, 100), name: 'MvQPF.IsPrecongr', kind: 'def',
		tagline: 'Bisimulation relation on `M`',
		eli5: 'Checks that if `r` relates two infinite `P`-trees, then `abs` makes their top layers look identical modulo `r`.',
		details: 'Uses `appendFun id (Quot.mk r)` to keep data slots fixed while quotienting only recursive child slots.',
		code: `def IsPrecongr (r : q.P.M α → q.P.M α → Prop) : Prop :=\n  ∀ ⦃x y⦄, r x y →\n    abs (appendFun id (Quot.mk r) <$$> M.dest q.P x) =\n    abs (appendFun id (Quot.mk r) <$$> M.dest q.P y)`,
		helpers: ['Quot.mk']
	},
	{
		id: 'mvcofix_mcongr', ...cell('qpf_mv_cofix', 0, 1, 100), name: 'MvQPF.Mcongr', kind: 'def',
		tagline: 'Weakest bisimulation',
		eli5: 'Calls two infinite `P`-trees equivalent if *some* pre-congruence rule `r` links them together.',
		details: 'Exists-quantified union of all `IsPrecongr` relations on `q.P.M α`.',
		code: `def Mcongr {α : TypeVec n} (x y : q.P.M α) : Prop :=\n  ∃ r, IsPrecongr r ∧ r x y`,
		helpers: ['IsPrecongr']
	},
	{
		id: 'mvcofix', ...cell('qpf_mv_cofix', 1, 1, 100), name: 'MvQPF.Cofix', kind: 'def',
		tagline: 'Greatest fixed point $\\nu F$',
		eli5: 'Solves `Cofix F a b = F a b (Cofix F a b)` for **possibly infinite** trees (like infinite unordered trees)!',
		details: 'Note: `Cofix.lean`’s module docstring has a typo saying "least fixed point / `Fix F`"; the actual code defines the **greatest** fixed point `Quot (@Mcongr _ F _ α)`.',
		code: `def Cofix (F : TypeVec (n + 1) → Type u)\n    [MvQPF F] (α : TypeVec n) :=\n  Quot (@Mcongr _ F _ α)`,
		helpers: ['Cofix.map', 'Cofix.mvfunctor', 'Inhabited (Cofix F α)']
	},
	{
		id: 'mvcofix_ops', ...cell('qpf_mv_cofix', 0, 2, 100), name: 'Cofix.corec / dest / mk', kind: 'ops',
		tagline: 'Coinductive API',
		eli5: '`corec` builds lazily (with `corec\'`/`corec₁` for short-circuiting via `⊕`); `dest` peeks one layer; `mk` wraps one layer.',
		details: 'Proves `dest_corec`, `dest_corec\'`, `dest_corec₁`, `mk_dest`, `dest_mk`, `abs_repr`, `ext`, and `corec_roll`.',
		code: `def Cofix.corec (g : β → F (α.append1 β)) : β → Cofix F α\ndef Cofix.corec' (g : β → F (α.append1 (Cofix F α ⊕ β)))\ndef Cofix.dest : Cofix F α → F (α.append1 (Cofix F α))\ndef Cofix.mk : F (α.append1 (Cofix F α)) → Cofix F α`,
		helpers: ['Cofix.abs', 'Cofix.repr', 'Cofix.corec\'₁', 'Cofix.corec₁', 'Cofix.mk_dest', 'Cofix.dest_mk', 'Cofix.abs_repr', 'corec_roll']
	},
	{
		id: 'mvcofix_bisim', ...cell('qpf_mv_cofix', 1, 2, 100), name: 'Cofix.bisim / bisim₂', kind: 'ops',
		tagline: 'Bisimulation proof rules',
		eli5: 'Four flavors of the same infinite matching game: with `Quot.mk`, `LiftR`, `LiftR\'`, or explicit state `Q`.',
		details: 'Includes `Cofix.bisim_rel`, `Cofix.bisim`, `Cofix.bisim₂`, and `Cofix.bisim\'` (using `bisim_aux` internally).',
		code: `theorem Cofix.bisim (r : Cofix F α → Cofix F α → Prop)\n    (h : ∀ x y, r x y →\n      LiftR (RelLast α r) (Cofix.dest x) (Cofix.dest y)) :\n    ∀ x y, r x y → x = y`,
		helpers: ['Cofix.bisim_aux', 'Cofix.bisim_rel', 'Cofix.bisim₂', 'Cofix.bisim\'']
	},
	{
		id: 'mvcofix_liftr_map', ...cell('qpf_mv_cofix', 0, 3, 100), name: 'liftR_map / _last', kind: 'ops',
		tagline: 'Step lemmas for bisim',
		eli5: 'Shortcuts proving two mapped boxes relate on their last (recursive) slot while keeping data slots equal!',
		details: 'Used immediately inside `mv_bisim` proofs such as `Cofix.abs_repr`, `corec_roll`, and `Cofix.dest_corec\'`.',
		code: `theorem liftR_map_last (R : ι' → ι' → Prop)\n    (x : F (α ::: ι)) (f g : ι → ι') (hh : ∀ x, R (f x) (g x)) :\n    LiftR' (RelLast' _ R) ((id ::: f) <$$> x) ((id ::: g) <$$> x)`,
		helpers: ['liftR_map', 'liftR_map_last\'']
	},
	{
		id: 'mvcofix_tactic', ...cell('qpf_mv_cofix', 1, 3, 100), name: 'mv_bisim (tactic)', kind: 'tactic',
		tagline: 'Automated bisimulation',
		eli5: 'A Lean tactic that automatically sets up the matching-game relation `R` for any goal `u x = v x`!',
		details: 'Defined in `namespace Mathlib.Tactic.MvBisim`. Generalizes term `e`, defines existential relation `R`, and applies `Cofix.bisim₂`.',
		code: `syntax "mv_bisim" (ppSpace colGt term)\n  (" with" (ppSpace colGt binderIdent)+)? : tactic`,
		helpers: ['Mathlib.Tactic.MvBisim']
	},
	{
		id: 'mvcofix_mvqpf', ...cell('qpf_mv_cofix', 'center', 4, 100), name: 'instance mvqpfCofix', kind: 'ops',
		tagline: '`Cofix F` is again an `MvQPF`!',
		eli5: 'Because `Cofix F` stays an `MvQPF`, you can freely mix `Fix`, `Cofix`, `Quot`, and `Comp` in any order!',
		details: 'Uses `P := q.P.mp`, `abs := Quot.mk Mcongr`, `repr := Cofix.repr`.',
		code: `instance mvqpfCofix : MvQPF (Cofix F) where\n  P := q.P.mp\n  abs := Quot.mk Mcongr\n  repr := Cofix.repr\n  abs_repr := Cofix.abs_repr`,
		helpers: ['MvPFunctor.mp', 'Cofix.abs_repr']
	}
];
