import { HomeLayout } from 'fumadocs-ui/layouts/home';
import type { ReactNode } from 'react';
import { baseOptions, homeLinks } from '@/lib/layout.shared';
import './home.css';

export default function Layout({ children }: { children: ReactNode }) {
  const base = baseOptions();
  return (
    <HomeLayout {...base} links={homeLinks} nav={base.nav}>
      {children}
    </HomeLayout>
  );
}
