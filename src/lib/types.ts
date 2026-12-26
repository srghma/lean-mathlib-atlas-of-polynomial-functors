export type NodeKind =
	| 'structure'
	| 'class'
	| 'inductive'
	| 'def'
	| 'abbrev'
	| 'ops'
	| 'tactic'
	| 'external';

export type ViewMode = 'map' | 'list';
export type EdgeMode = 'smart' | 'cross' | 'all' | 'none';

export interface GroupDef {
	readonly id: string;
	readonly title: string;
	readonly path: string;
	readonly shortTitle: string;
	readonly summary: string;
	readonly x: number;
	readonly y: number;
	readonly w: number;
	readonly h: number;
	readonly accent: string;
	readonly bg: string;
	readonly border: string;
	readonly headerBg: string;
	readonly badgeClass: string;
	readonly isExternal?: boolean;
}

export interface NodeDef {
	readonly id: string;
	readonly group: string;
	readonly name: string;
	readonly kind: NodeKind;
	readonly x: number;
	readonly y: number;
	readonly w: number;
	readonly h: number;
	readonly tagline: string;
	readonly eli5: string; // Markdown + KaTeX
	readonly details: string; // Markdown + KaTeX
	readonly code: string;
	readonly helpers: readonly string[];
}

export interface EdgeDef {
	readonly from: string;
	readonly to: string;
	readonly label: string;
}

export interface AtlasGraph {
	readonly canvasW: number;
	readonly canvasH: number;
	readonly groups: readonly GroupDef[];
	readonly nodes: readonly NodeDef[];
	readonly edges: readonly EdgeDef[];
}

export interface KindMeta {
	readonly label: string;
	readonly badgeClass: string;
}

export interface DirNode {
	readonly name: string;
	readonly path: string;
	readonly crateNames?: string[];
	readonly children: DirNode[];
}

export interface RepoTree {
	readonly repoName: string;
	readonly rootPath: string;
	readonly scannedAt: string;
	readonly dirCount: number;
	readonly root: DirNode;
}
