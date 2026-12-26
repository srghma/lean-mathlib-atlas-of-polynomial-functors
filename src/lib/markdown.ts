import { Marked } from 'marked';
import katex from 'katex';
import { fail } from './utils';

const marked = new Marked({ gfm: true, breaks: false });

interface MathToken {
	readonly key: string;
	readonly expr: string;
	readonly displayMode: boolean;
}

function renderLatex(expr: string, displayMode: boolean): string {
	return katex.renderToString(expr.trim(), {
		displayMode,
		throwOnError: true,
		strict: 'error'
	});
}

/**
 * Renders inline math ($...$) to KaTeX HTML only, leaving other text intact.
 * Used in compact contexts (e.g. node card taglines) where full Markdown is
 * undesirable but LaTeX should still be typeset.
 */
export function renderInlineMath(source: string): string {
	if (typeof source !== 'string') {
		fail(`Expected markdown string, got ${typeof source}`);
	}
	const mathTokens: MathToken[] = [];
	const withInline = source.replace(/\$([^$\n]+?)\$/g, (_m, expr: string) => {
		const key = `@@MATHTOK${mathTokens.length}@@`;
		mathTokens.push({ key, expr, displayMode: false });
		return key;
	});
	const escaped = withInline
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;');
	return mathTokens.reduce(
		(acc, tok) => acc.replace(tok.key, () => renderLatex(tok.expr, tok.displayMode)),
		escaped
	);
}

/**
 * Renders Markdown with KaTeX display ($$...$$) and inline ($...$) math.
 * Protects fenced/inline code spans from math matching.
 * Throws loudly on malformed LaTeX or unexpected parser output.
 */
export function renderMarkdown(source: string): string {
	if (typeof source !== 'string') {
		fail(`Expected markdown string, got ${typeof source}`);
	}

	const mathTokens: MathToken[] = [];
	const codeTokens: { key: string; raw: string }[] = [];

	const withCodeProtected = source.replace(/(`+[^`]*`+)/g, (match) => {
		const key = `@@CODETOK${codeTokens.length}@@`;
		codeTokens.push({ key, raw: match });
		return key;
	});

	const withDisplay = withCodeProtected.replace(/\$\$([\s\S]+?)\$\$/g, (_m, expr: string) => {
		const key = `@@MATHTOK${mathTokens.length}@@`;
		mathTokens.push({ key, expr, displayMode: true });
		return key;
	});

	const withInline = withDisplay.replace(/\$([^$\n]+?)\$/g, (_m, expr: string) => {
		const key = `@@MATHTOK${mathTokens.length}@@`;
		mathTokens.push({ key, expr, displayMode: false });
		return key;
	});

	const restoredCode = codeTokens.reduce(
		(acc, tok) => acc.replace(tok.key, () => tok.raw),
		withInline
	);

	const html = marked.parse(restoredCode, { async: false });
	if (typeof html !== 'string') {
		fail('marked.parse returned non-string output unexpectedly');
	}

	return mathTokens.reduce(
		(acc, tok) => acc.replace(tok.key, () => renderLatex(tok.expr, tok.displayMode)),
		html
	);
}
