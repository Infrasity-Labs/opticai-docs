import { ImageResponse } from 'next/og';
import { notFound } from 'next/navigation';
import { source } from '@/lib/source';

export const revalidate = false;

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  const page = source.getPage(slug.slice(0, -1));
  if (!page) notFound();

  const section = page.slugs[0]?.replace(/-/g, ' ') ?? 'docs';

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 72,
          color: '#eef1fb',
          background: 'linear-gradient(135deg, #0c1222 0%, #121a33 60%, #1a2550 100%)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <svg width="56" height="56" viewBox="0 0 64 64">
            <rect width="64" height="64" rx="15" fill="#0c1222" stroke="#2a3558" strokeWidth="1.5" />
            <path d="M10 32Q32 16.2 54 32Q32 47.8 10 32Z" fill="none" stroke="#fff" strokeWidth="2.8" strokeLinejoin="round" />
            <circle cx="32" cy="32" r="9.6" fill="#6486f5" />
            <path d="M32 26.4C32.9 29.6 34.4 31.1 37.6 32C34.4 32.9 32.9 34.4 32 37.6C31.1 34.4 29.6 32.9 26.4 32C29.6 31.1 31.1 29.6 32 26.4Z" fill="#0c1222" />
          </svg>
          <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: -1 }}>Optic Docs</div>
          <div
            style={{
              marginLeft: 8,
              fontSize: 22,
              color: '#9db1ff',
              textTransform: 'uppercase',
              letterSpacing: 3,
            }}
          >
            {section}
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div style={{ fontSize: 76, fontWeight: 700, letterSpacing: -3, lineHeight: 1.05 }}>
            {page.data.title}
          </div>
          {page.data.description && (
            <div style={{ fontSize: 32, color: '#a9b3d6', lineHeight: 1.35, maxWidth: 940 }}>
              {page.data.description}
            </div>
          )}
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}

export function generateStaticParams() {
  return source.getPages().map((page) => ({ slug: [...page.slugs, 'image.png'] }));
}
