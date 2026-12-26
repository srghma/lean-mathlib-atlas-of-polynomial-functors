import hljs from 'highlight.js/lib/core';
import haskell from 'highlight.js/lib/languages/haskell';
import { fail } from './utils';

hljs.registerLanguage('haskell', haskell);

if (!hljs.getLanguage('haskell')) {
	fail('Failed to register highlight.js haskell language');
}

/**
 * Highlights Lean 4 snippets using highlight.js Haskell grammar.
 */
export function highlightCode(code: string): string {
	if (typeof code !== 'string') {
		fail(`Expected code string, got ${typeof code}`);
	}
	return hljs.highlight(code, { language: 'haskell', ignoreIllegals: false }).value;
}
