import type { BaseLayoutProps, LinkItemType } from 'fumadocs-ui/layouts/shared';
import { Logo } from '@/components/logo';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: <Logo />,
      url: '/',
    },
  };
}

/** Top-level links for the marketing-style home layout (docs layout shows tabs instead). */
export const homeLinks: LinkItemType[] = [
  { text: 'Get started', url: '/docs/get-started/what-is-optic', active: 'none' },
  { text: 'Using Optic', url: '/docs/product/overview', active: 'none' },
  { text: 'Integrations', url: '/docs/integrations/google-search-console', active: 'none' },
  { text: 'MCP', url: '/docs/mcp', active: 'none' },
];
