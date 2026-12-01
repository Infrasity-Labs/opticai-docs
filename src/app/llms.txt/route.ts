import { source } from '@/lib/source';

export const revalidate = false;

export function GET() {
  const lines = [
    '# Optic Docs',
    '',
    '> Documentation for Optic by Infrasity: measure how AI answer engines recommend your product.',
    '',
  ];
  for (const page of source.getPages()) {
    const desc = page.data.description ? `: ${page.data.description}` : '';
    lines.push(`- [${page.data.title}](${page.url}.mdx)${desc}`);
  }
  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
