import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Boxes,
  Bot,
  Eye,
  Gauge,
  Globe,
  Megaphone,
  MessagesSquare,
  Plug,
  Radar,
  Rocket,
  Share2,
  Terminal,
  Users,
} from 'lucide-react';
import type { ComponentType } from 'react';
import { CodeTabs } from '@/components/home/code-tabs';
import { Footer } from '@/components/home/footer';

type Icon = ComponentType<{ className?: string }>;

const ENGINES = [
  { name: 'ChatGPT', src: '/engines/chatgpt.svg', invert: true },
  { name: 'Claude', src: '/engines/claude.svg' },
  { name: 'Gemini', src: '/engines/gemini.svg' },
  { name: 'Perplexity', src: '/engines/perplexity.svg', invert: true },
  { name: 'Google AI Overview', src: '/engines/google-ai-overview.svg' },
  { name: 'Grok', src: '/engines/grok.png', invert: true },
  { name: 'Copilot', src: '/engines/copilot.png' },
];

const START: { title: string; text: string; href: string; icon: Icon }[] = [
  {
    title: 'Quickstart',
    text: 'Sign up, pick themes and prompts, and run your first scan in about ten minutes.',
    href: '/docs/get-started/quickstart',
    icon: Rocket,
  },
  {
    title: 'Core concepts',
    text: 'Prompts, clusters, citation rate and share of voice, with the formulas the code uses.',
    href: '/docs/get-started/core-concepts',
    icon: BookOpen,
  },
];

const AREAS: {
  label: string;
  tagline: string;
  icon: Icon;
  items: { label: string; href: string; icon: Icon }[];
}[] = [
  {
    label: 'Monitor',
    tagline: 'Where answer engines mention you today.',
    icon: Radar,
    items: [
      { label: 'Overview', href: '/docs/product/overview', icon: Eye },
      { label: 'Clusters', href: '/docs/product/clusters', icon: Boxes },
      { label: 'Prompts', href: '/docs/product/prompts', icon: MessagesSquare },
      { label: 'Engines', href: '/docs/product/engines', icon: Gauge },
    ],
  },
  {
    label: 'Market',
    tagline: 'Who wins the answer, and which sources feed it.',
    icon: Globe,
    items: [
      { label: 'Sources', href: '/docs/product/sources', icon: Globe },
      { label: 'Competitors', href: '/docs/product/competitors', icon: Users },
      { label: 'Listicles', href: '/docs/product/listicles', icon: Megaphone },
      { label: 'Reddit', href: '/docs/product/reddit', icon: MessagesSquare },
    ],
  },
  {
    label: 'Connect',
    tagline: 'Bring in your own data and tools.',
    icon: Plug,
    items: [
      { label: 'Search Console', href: '/docs/integrations/google-search-console', icon: Globe },
      { label: 'Analytics (GA4)', href: '/docs/integrations/google-analytics', icon: Gauge },
      { label: 'Slack', href: '/docs/integrations/slack', icon: MessagesSquare },
      { label: 'Content sources', href: '/docs/integrations/content-sources', icon: Share2 },
    ],
  },
  {
    label: 'AI agents',
    tagline: 'Use Optic from Claude and other AI clients.',
    icon: Bot,
    items: [
      { label: 'What is MCP?', href: '/docs/mcp', icon: Bot },
      { label: 'Connect a client', href: '/docs/mcp/connect', icon: Plug },
      { label: 'Available tools', href: '/docs/mcp/tools', icon: Terminal },
    ],
  },
];

export default function HomePage() {
  return (
    <main className="home">
      <section className="home-wrap hero">
        <div className="hero-copy">
          <p className="hero-kicker">Optic Documentation</p>
          <h1>Know what AI engines say about your product.</h1>
          <p className="hero-sub">
            Optic runs your buyers&apos; questions against ChatGPT, Claude, Gemini, Perplexity and more, then shows
            who gets recommended and which sources get cited.
          </p>
          <div className="hero-cta">
            <Link href="/docs/get-started/quickstart" className="btn btn-primary">
              Quickstart
            </Link>
            <Link href="/docs/get-started/what-is-optic" className="btn btn-secondary">
              What is Optic?
            </Link>
          </div>
        </div>
        <CodeTabs />
      </section>

      <section className="home-wrap engines" aria-label="Supported answer engines">
        <span>Tracks</span>
        <ul>
          {ENGINES.map((e) => (
            <li key={e.name}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={e.src} alt="" width={16} height={16} className={e.invert ? 'engine-invert' : ''} />
              {e.name}
            </li>
          ))}
        </ul>
      </section>

      <section className="home-wrap section">
        <h2 className="section-title">Get started</h2>
        <div className="start-grid">
          {START.map((c) => (
            <Link key={c.title} href={c.href} className="start-card">
              <c.icon className="size-5" />
              <h3>{c.title}</h3>
              <p>{c.text}</p>
              <span className="start-more">
                Read <ArrowRight className="size-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="home-wrap section">
        <h2 className="section-title">Explore the docs</h2>
        <div className="area-grid">
          {AREAS.map((a) => (
            <div key={a.label} className="area">
              <div className="area-head">
                <a.icon className="size-4" />
                <h3>{a.label}</h3>
              </div>
              <p>{a.tagline}</p>
              <ul>
                {a.items.map((i) => (
                  <li key={i.href}>
                    <Link href={i.href}>
                      <i.icon className="size-4" />
                      {i.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
