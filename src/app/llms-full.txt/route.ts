import { source, getLLMText } from '@/lib/source';

export const revalidate = false;

export async function GET() {
  const parts = await Promise.all(source.getPages().map(getLLMText));
  return new Response(parts.join('\n\n---\n\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
