import type { GroupDef } from '#lib/types.js';
import { buildGroupMap, requireGroup } from '#lib/graph.js';

export const CANVAS_W = 2660;
export const CANVAS_H = 1850;

export const GROUPS: readonly GroupDef[] = [
	// Column 0 — Foundations
	{
		id: 'ext',
		title: 'Core & Mathlib References',
		path: 'Lean Core / Mathlib (external)',
		shortTitle: 'Core / Refs',
		summary: 'Types, classes, and helpers referenced across the 16 files.',
		x: 40, y: 40, w: 460, h: 785,
		accent: '#475569', bg: 'rgba(241, 245, 249, 0.78)', border: '#cbd5e1',
		headerBg: '#e2e8f0', badgeClass: 'bg-slate-200 text-slate-700', isExternal: true
	},
	{
		id: 'w_basic',
		title: 'Data/W/Basic.lean',
		path: 'Mathlib/Data/W/Basic.lean',
		shortTitle: 'W/Basic',
		summary: 'Inductive finitely branching trees (W-types) & encodability.',
		x: 40, y: 865, w: 460, h: 250,
		accent: '#d97706', bg: 'rgba(255, 251, 235, 0.85)', border: '#fcd34d',
		headerBg: '#fef3c7', badgeClass: 'bg-amber-100 text-amber-800', isExternal: true
	},
	{
		id: 'ctrl_mv_functor',
		title: 'Control/Functor/Multivariate.lean',
		path: 'Mathlib/Control/Functor/Multivariate.lean',
		shortTitle: 'MvFunctor',
		summary: 'Typeclass of functors from TypeVec n to Type and liftings.',
		x: 40, y: 1155, w: 460, h: 480,
		accent: '#0891b2', bg: 'rgba(236, 254, 255, 0.82)', border: '#67e8f9',
		headerBg: '#cffafe', badgeClass: 'bg-cyan-100 text-cyan-800'
	},

	// Column 1 — Univariate PFunctor + QPF
	{
		id: 'pf_uni_basic',
		title: 'PFunctor/Univariate/Basic.lean',
		path: 'Mathlib/Data/PFunctor/Univariate/Basic.lean',
		shortTitle: 'PF Uni/Basic',
		summary: 'Single-argument polynomial functors, Obj, map, W, Idx, comp.',
		x: 570, y: 40, w: 460, h: 455,
		accent: '#4f46e5', bg: 'rgba(238, 242, 255, 0.78)', border: '#a5b4fc',
		headerBg: '#e0e7ff', badgeClass: 'bg-indigo-100 text-indigo-800'
	},
	{
		id: 'pf_uni_m',
		title: 'PFunctor/Univariate/M.lean',
		path: 'Mathlib/Data/PFunctor/Univariate/M.lean',
		shortTitle: 'PF Uni/M',
		summary: 'Potentially infinite trees (M-types) via consistent approximations.',
		x: 570, y: 535, w: 460, h: 660,
		accent: '#7c3aed', bg: 'rgba(245, 243, 255, 0.8)', border: '#c4b5fd',
		headerBg: '#ede9fe', badgeClass: 'bg-violet-100 text-violet-800'
	},
	{
		id: 'qpf_uni_basic',
		title: 'QPF/Univariate/Basic.lean',
		path: 'Mathlib/Data/QPF/Univariate/Basic.lean',
		shortTitle: 'QPF Uni',
		summary: 'Univariate QPFs with Fix, Cofix, comp, quotientQPF, uniformity.',
		x: 570, y: 1235, w: 460, h: 560,
		accent: '#9333ea', bg: 'rgba(250, 245, 255, 0.82)', border: '#d8b4fe',
		headerBg: '#f3e8ff', badgeClass: 'bg-purple-100 text-purple-800'
	},

	// Column 2 — Multivariate PFunctor
	{
		id: 'pf_mv_basic',
		title: 'PFunctor/Multivariate/Basic.lean',
		path: 'Mathlib/Data/PFunctor/Multivariate/Basic.lean',
		shortTitle: 'PF Mv/Basic',
		summary: 'n-ary polynomial functors, const, comp, drop & last splitting.',
		x: 1100, y: 40, w: 460, h: 570,
		accent: '#0284c7', bg: 'rgba(240, 249, 255, 0.82)', border: '#7dd3fc',
		headerBg: '#e0f2fe', badgeClass: 'bg-sky-100 text-sky-800'
	},
	{
		id: 'pf_mv_m',
		title: 'PFunctor/Multivariate/M.lean',
		path: 'Mathlib/Data/PFunctor/Multivariate/M.lean',
		shortTitle: 'PF Mv/M',
		summary: 'n-ary M-types as infinite dataless tree shape + path contents.',
		x: 1100, y: 650, w: 460, h: 485,
		accent: '#0d9488', bg: 'rgba(240, 253, 250, 0.82)', border: '#5eead4',
		headerBg: '#ccfbf1', badgeClass: 'bg-teal-100 text-teal-800'
	},
	{
		id: 'pf_mv_w',
		title: 'PFunctor/Multivariate/W.lean',
		path: 'Mathlib/Data/PFunctor/Multivariate/W.lean',
		shortTitle: 'PF Mv/W',
		summary: 'n-ary W-types as finite dataless tree shape + path contents.',
		x: 1100, y: 1175, w: 460, h: 485,
		accent: '#059669', bg: 'rgba(236, 253, 245, 0.82)', border: '#6ee7b7',
		headerBg: '#d1fae5', badgeClass: 'bg-emerald-100 text-emerald-800'
	},

	// Column 3 — Multivariate QPF Core & Combinators
	{
		id: 'qpf_mv_basic',
		title: 'QPF/Multivariate/Basic.lean',
		path: 'Mathlib/Data/QPF/Multivariate/Basic.lean',
		shortTitle: 'QPF Mv/Basic',
		summary: 'MvQPF class, liftings, uniformity, ofEquiv, instMvQPFObj.',
		x: 1630, y: 40, w: 460, h: 465,
		accent: '#2563eb', bg: 'rgba(239, 246, 255, 0.84)', border: '#93c5fd',
		headerBg: '#dbeafe', badgeClass: 'bg-blue-100 text-blue-800'
	},
	{
		id: 'qpf_mv_prj',
		title: 'Constructions/Prj.lean',
		path: 'Mathlib/Data/QPF/Multivariate/Constructions/Prj.lean',
		shortTitle: 'QPF Prj',
		summary: 'Projection functor Prj i v = v i is a QPF.',
		x: 1630, y: 545, w: 460, h: 215,
		accent: '#4338ca', bg: 'rgba(238, 242, 255, 0.8)', border: '#a5b4fc',
		headerBg: '#e0e7ff', badgeClass: 'bg-indigo-100 text-indigo-800'
	},
	{
		id: 'qpf_mv_const',
		title: 'Constructions/Const.lean',
		path: 'Mathlib/Data/QPF/Multivariate/Constructions/Const.lean',
		shortTitle: 'QPF Const',
		summary: 'Constant functor Const n A v = A is a QPF.',
		x: 1630, y: 800, w: 460, h: 215,
		accent: '#0369a1', bg: 'rgba(240, 249, 255, 0.82)', border: '#7dd3fc',
		headerBg: '#e0f2fe', badgeClass: 'bg-sky-100 text-sky-800'
	},
	{
		id: 'qpf_mv_quot',
		title: 'Constructions/Quot.lean',
		path: 'Mathlib/Data/QPF/Multivariate/Constructions/Quot.lean',
		shortTitle: 'QPF Quot',
		summary: 'Quotients of QPFs (quotientQPF, Quot1, relQuot) stay QPFs.',
		x: 1630, y: 1055, w: 460, h: 230,
		accent: '#be123c', bg: 'rgba(255, 241, 242, 0.84)', border: '#fda4af',
		headerBg: '#ffe4e6', badgeClass: 'bg-rose-100 text-rose-800'
	},
	{
		id: 'qpf_mv_comp',
		title: 'Constructions/Comp.lean',
		path: 'Mathlib/Data/QPF/Multivariate/Constructions/Comp.lean',
		shortTitle: 'QPF Comp',
		summary: 'Composition Comp F G of QPFs is a QPF.',
		x: 1630, y: 1325, w: 460, h: 215,
		accent: '#b45309', bg: 'rgba(255, 251, 235, 0.84)', border: '#fcd34d',
		headerBg: '#fef3c7', badgeClass: 'bg-amber-100 text-amber-800'
	},
	{
		id: 'qpf_mv_sigma',
		title: 'Constructions/Sigma.lean',
		path: 'Mathlib/Data/QPF/Multivariate/Constructions/Sigma.lean',
		shortTitle: 'QPF Sigma/Pi',
		summary: 'Dependent sum (Sigma) and product (Pi) of QPFs are QPFs.',
		x: 1630, y: 1580, w: 460, h: 225,
		accent: '#0f766e', bg: 'rgba(240, 253, 250, 0.84)', border: '#5eead4',
		headerBg: '#ccfbf1', badgeClass: 'bg-teal-100 text-teal-800'
	},

	// Column 4 — Multivariate QPF Fixpoints
	{
		id: 'qpf_mv_fix',
		title: 'Constructions/Fix.lean',
		path: 'Mathlib/Data/QPF/Multivariate/Constructions/Fix.lean',
		shortTitle: 'QPF Fix',
		summary: 'Initial algebra (least fixed point μF) as quotient of P.W α.',
		x: 2160, y: 40, w: 460, h: 580,
		accent: '#047857', bg: 'rgba(236, 253, 245, 0.86)', border: '#6ee7b7',
		headerBg: '#d1fae5', badgeClass: 'bg-emerald-100 text-emerald-800'
	},
	{
		id: 'qpf_mv_cofix',
		title: 'Constructions/Cofix.lean',
		path: 'Mathlib/Data/QPF/Multivariate/Constructions/Cofix.lean',
		shortTitle: 'QPF Cofix',
		summary: 'Final coalgebra (greatest fixed point νF) as quotient of P.M α.',
		x: 2160, y: 660, w: 460, h: 680,
		accent: '#6d28d9', bg: 'rgba(245, 243, 255, 0.86)', border: '#c4b5fd',
		headerBg: '#ede9fe', badgeClass: 'bg-violet-100 text-violet-800'
	}
];

const GROUP_MAP = buildGroupMap(GROUPS);

export function cell(
	groupId: string,
	col: 0 | 1 | 'center',
	row: number,
	h: number,
	gap = 14
): { group: string; x: number; y: number; w: number; h: number } {
	const g = requireGroup(GROUP_MAP, groupId);
	const w = 204;
	const x = col === 'center' ? g.x + 128 : col === 0 ? g.x + 18 : g.x + 238;
	const y = g.y + 84 + row * (h + gap);
	return { group: groupId, x, y, w, h };
}
