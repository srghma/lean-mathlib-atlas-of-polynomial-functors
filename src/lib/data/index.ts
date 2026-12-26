import { validateAtlas } from '#lib/graph.js';
import type { AtlasGraph } from '#lib/types.js';
import { CANVAS_H, CANVAS_W, GROUPS } from './groups';
import { EDGES } from './edges';
import { EXTERNAL_NODES } from './nodes/external';
import { W_BASIC_NODES } from './nodes/w-basic';
import { MV_FUNCTOR_NODES } from './nodes/mv-functor';
import { PF_UNI_BASIC_NODES } from './nodes/pf-uni-basic';
import { PF_UNI_M_NODES } from './nodes/pf-uni-m';
import { QPF_UNI_BASIC_NODES } from './nodes/qpf-uni-basic';
import { PF_MV_BASIC_NODES } from './nodes/pf-mv-basic';
import { PF_MV_M_NODES } from './nodes/pf-mv-m';
import { PF_MV_W_NODES } from './nodes/pf-mv-w';
import { QPF_MV_BASIC_NODES } from './nodes/qpf-mv-basic';
import { QPF_MV_SIMPLE_NODES } from './nodes/qpf-mv-simple';
import { QPF_MV_COMBINATORS_NODES } from './nodes/qpf-mv-combinators';
import { QPF_MV_FIX_NODES } from './nodes/qpf-mv-fix';
import { QPF_MV_COFIX_NODES } from './nodes/qpf-mv-cofix';

export const ATLAS: AtlasGraph = validateAtlas({
	canvasW: CANVAS_W,
	canvasH: CANVAS_H,
	groups: GROUPS,
	nodes: [
		...EXTERNAL_NODES,
		...W_BASIC_NODES,
		...MV_FUNCTOR_NODES,
		...PF_UNI_BASIC_NODES,
		...PF_UNI_M_NODES,
		...QPF_UNI_BASIC_NODES,
		...PF_MV_BASIC_NODES,
		...PF_MV_M_NODES,
		...PF_MV_W_NODES,
		...QPF_MV_BASIC_NODES,
		...QPF_MV_SIMPLE_NODES,
		...QPF_MV_COMBINATORS_NODES,
		...QPF_MV_FIX_NODES,
		...QPF_MV_COFIX_NODES
	],
	edges: EDGES
});
