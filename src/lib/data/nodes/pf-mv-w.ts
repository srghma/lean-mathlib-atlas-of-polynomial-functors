import type { NodeDef } from '#lib/types.js';
import { cell } from '../groups';

export const PF_MV_W_NODES: readonly NodeDef[] = [
	{
		id: 'mv_w_path', ...cell('pf_mv_w', 0, 0, 108, 16), name: 'MvPFunctor.WPath', kind: 'inductive',
		tagline: 'Path in blank finite tree',
		eli5: 'Like `M.Path`, but simpler — because finite trees support direct pattern matching with no `h` proof!',
		details: 'Indexed by `P.last.W` and `Fin2 n`. Manipulated via `wPathCasesOn`, `wPathDestLeft`, `wPathDestRight`.',
		code: `inductive WPath : P.last.W → Fin2 n → Type u\n  | root a f i c : WPath ⟨a, f⟩ i\n  | child a f i j c : WPath ⟨a, f⟩ i`,
		helpers: ['wPathCasesOn', 'wPathDestLeft', 'wPathDestRight', 'wPathCasesOn_eta']
	},
	{
		id: 'mv_wp', ...cell('pf_mv_w', 1, 0, 108, 16), name: 'MvPFunctor.wp', kind: 'def',
		tagline: 'W-type as `MvPFunctor n`',
		eli5: 'Same trick as `mp` for finite trees: shape = blank finite tree, slots = all valid data paths.',
		details: 'Reused directly as `P := q.P.wp` in `MvQPF.mvqpfFix`!',
		code: `def wp : MvPFunctor n where\n  A := P.last.W\n  B := P.WPath`,
		helpers: ['wpMk', 'wpRec', 'wpRec_eq', 'wpInd']
	},
	{
		id: 'mv_w_type', ...cell('pf_mv_w', 0, 1, 108, 16), name: 'MvPFunctor.W', kind: 'def',
		tagline: '$n$-ary W-type $= P.\\mathrm{wp}\\,\\alpha$',
		eli5: 'A finite tree skeleton paired with a function painting $\\alpha$ values onto every valid path.',
		details: 'Three views: polynomial (`wp`), inductive (`wMk`/`wRec`/`wInd`), and fixed-point (`wMk\'`/`wDest\'`).',
		code: `def W (α : TypeVec n) : Type _ := P.wp α\ninstance mvfunctorW : MvFunctor P.W`,
		helpers: ['mvfunctorW', 'wMap', 'w_map_wMk']
	},
	{
		id: 'mv_obj_append1', ...cell('pf_mv_w', 1, 1, 108, 16), name: 'objAppend1', kind: 'abbrev',
		tagline: 'Helper for $P(\\alpha ::: \\beta)$',
		eli5: 'Packs shape $a$, data $f\'$, and children $f$ into a single box without noisy type annotations.',
		details: 'Used when defining `WEquiv` and `wrepr` in `MvQPF.Fix`.',
		code: `abbrev objAppend1 a f' f : P (α ::: β) :=\n  ⟨a, splitFun f' f⟩`,
		helpers: ['map_objAppend1']
	},
	{
		id: 'mv_w_ops', ...cell('pf_mv_w', 0, 2, 108, 16), name: 'wMk / wRec / wInd', kind: 'ops',
		tagline: 'Inductive API for `P.W α`',
		eli5: 'Pretend `P.W α` is a normal inductive tree: build with `wMk`, fold with `wRec`, prove with `wInd`.',
		details: 'Hides internal `WPath` wiring behind a clean structural recursion & induction interface.',
		code: `def wMk a f' f : P.W α\ndef wRec g : P.W α → C\ndef wInd ih : ∀ x, C x`,
		helpers: ['wRec_eq', 'wInd_wMk', 'wCases', 'wMk_eq']
	},
	{
		id: 'mv_w_fp', ...cell('pf_mv_w', 1, 2, 108, 16), name: "wMk' / wDest'", kind: 'ops',
		tagline: 'Fixed-point API for `P.W`',
		eli5: 'Treats a finite tree as one outer box holding smaller trees — `wDest\'` cleanly undoes `wMk\'`.',
		details: 'Directly powers `MvQPF.wrepr`, `fixToW`, and `Fix.mk` in `Fix.lean`.',
		code: `def wMk' : P (α ::: P.W α) → P.W α\ndef wDest' : P.W α → P (α.append1 (P.W α))`,
		helpers: ['wDest\'_wMk', 'wDest\'_wMk\'']
	}
];
