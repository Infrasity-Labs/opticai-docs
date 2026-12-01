import Link from 'next/link';
import { Logo } from '@/components/logo';

export function Footer() {
  return (
    <footer className="home-footer">
      <div className="home-wrap footer-inner">
        <Logo />
        <nav aria-label="Footer">
          <Link href="/docs/get-started/quickstart">Quickstart</Link>
          <Link href="/docs/product/overview">Using Optic</Link>
          <Link href="/docs/mcp">MCP</Link>
          <Link href="/llms.txt">llms.txt</Link>
        </nav>
        <p>Documentation for Optic by Infrasity.</p>
      </div>
    </footer>
  );
}
