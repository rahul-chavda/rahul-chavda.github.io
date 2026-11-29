import postcss from 'postcss';
import type { Plugin } from 'vite';

export function scopeLabCss(slug: string): Plugin {
  const scopeSelector = `[data-lab-root="${slug}"]`;

  const scopeCss = (code: string): string => {
    const root = postcss.parse(code);
    root.walkRules((rule) => {
      if (rule.parent?.type === 'atrule' && /keyframes|font-face|property/i.test(rule.parent.name)) {
        return;
      }
      rule.selectors = rule.selectors.map((sel) => {
        const trimmed = sel.trim();
        if (trimmed === ':root' || trimmed === ':host') return scopeSelector;
        if (trimmed.startsWith('[data-lab-root')) return trimmed;
        return `${scopeSelector} ${trimmed}`;
      });
    });
    return root.toString();
  };

  return {
    name: 'scope-lab-css',
    enforce: 'post',
    transform(code, id) {
      const cleanId = id.split('?')[0];
      if (!cleanId.endsWith('/src/style.css') && !cleanId.endsWith('\\src\\style.css')) return;
      return { code: scopeCss(code), map: null };
    },
    generateBundle(_, bundle) {
      for (const asset of Object.values(bundle)) {
        if (asset.type === 'asset' && asset.fileName.endsWith('.css') && typeof asset.source === 'string') {
          asset.source = scopeCss(asset.source);
        }
      }
    },
  };
}
