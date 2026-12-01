import { source, getPageImage } from '@/lib/source';
import { DocsBody, DocsDescription, DocsPage, DocsTitle } from 'fumadocs-ui/layouts/docs/page';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { createRelativeLink } from 'fumadocs-ui/mdx';
import { getMDXComponents } from '@/components/mdx';
import { CopyPage } from '@/components/copy-page';

export default async function Page(props: { params: Promise<{ slug?: string[] }> }) {
  const { slug } = await props.params;
  const page = source.getPage(slug);
  if (!page) notFound();

  const MDX = page.data.body;
  const badge = page.data.badge;

  return (
    <DocsPage toc={page.data.toc} full={page.data.full} tableOfContent={{ style: 'normal' }} breadcrumb={{ enabled: true, includePage: false }}>
      <header className="page-head">
        <div className="page-title-row">
          <DocsTitle>
            {page.data.title}
            {badge && <span className={`title-badge title-badge-${badge.toLowerCase()}`}>{badge}</span>}
          </DocsTitle>
          <CopyPage markdownUrl={`${page.url}.mdx`} />
        </div>
        {page.data.description && <DocsDescription>{page.data.description}</DocsDescription>}
      </header>
      <DocsBody>
        <MDX components={getMDXComponents({ a: createRelativeLink(source, page) })} />
      </DocsBody>
    </DocsPage>
  );
}

export async function generateStaticParams() {
  return source.generateParams();
}

export async function generateMetadata(props: { params: Promise<{ slug?: string[] }> }): Promise<Metadata> {
  const { slug } = await props.params;
  const page = source.getPage(slug);
  if (!page) notFound();
  const image = getPageImage(page).url;
  return {
    title: page.data.title,
    description: page.data.description,
    openGraph: { images: image },
    twitter: { card: 'summary_large_image', images: image },
  };
}
