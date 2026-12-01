import { createMDX } from 'fumadocs-mdx/next';

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  devIndicators: false,
  async rewrites() {
    return [
      // `/docs/foo.mdx` -> raw markdown for LLMs and "Copy page".
      { source: '/docs/:path*.mdx', destination: '/llms.mdx/:path*' },
    ];
  },
};

const withMDX = createMDX();

export default withMDX(config);
