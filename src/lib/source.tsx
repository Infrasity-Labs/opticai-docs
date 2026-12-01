import { docs } from 'collections/server';
import { loader } from 'fumadocs-core/source';
import { icons } from 'lucide-react';
import { createElement } from 'react';

/** Resolve a Lucide icon name (e.g. `Rocket`) from `icon:` frontmatter / meta.json. */
function resolveIcon(icon?: string) {
  if (!icon) return;
  const Icon = icons[icon as keyof typeof icons];
  if (!Icon) return;
  return createElement(Icon);
}

export const source = loader({
  baseUrl: '/docs',
  source: docs.toFumadocsSource(),
  icon: resolveIcon,
  pageTree: {
    transformers: [
      {
        // Render the `badge:` frontmatter as a small pill next to the sidebar label.
        file(node, filePath) {
          if (!filePath) return node;
          const file = this.storage.read(filePath);
          if (file?.format !== 'page') return node;
          const badge = (file.data as { badge?: string }).badge;
          if (!badge) return node;
          return {
            ...node,
            // One text child + a CSS ::after pill (see .nav-label in globals.css). Multiple
            // element children would need keys once serialised across the RSC boundary.
            name: createElement(
              'span',
              {
                key: filePath,
                className: `nav-label nav-label-${badge.toLowerCase()}`,
                'data-badge': badge,
              },
              node.name,
            ),
          };
        },
      },
    ],
  },
});

export function getPageImage(page: (typeof source)['$inferPage']) {
  const segments = [...page.slugs, 'image.png'];
  return { segments, url: `/og/docs/${segments.join('/')}` };
}

export async function getLLMText(page: (typeof source)['$inferPage']) {
  const processed = await page.data.getText('processed');
  return `# ${page.data.title} (${page.url})\n\n${page.data.description ? `${page.data.description}\n\n` : ''}${processed}`;
}
