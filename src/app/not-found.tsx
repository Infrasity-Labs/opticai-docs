import { HomeLayout } from 'fumadocs-ui/layouts/home';
import Link from 'next/link';
import { baseOptions } from '@/lib/layout.shared';
import './(home)/home.css';

export default function NotFound() {
  return (
    <HomeLayout {...baseOptions()}>
      <main className="home-wrap flex flex-1 flex-col items-center justify-center gap-4 py-32 text-center">
        <p className="text-sm font-medium text-fd-primary">404</p>
        <h1 className="text-3xl font-semibold tracking-tight">This page is out of frame.</h1>
        <p className="max-w-md text-fd-muted-foreground">
          The page you asked for does not exist, or it moved. Try the search, or start from the docs home.
        </p>
        <Link href="/docs" className="btn btn-primary">
          Back to the docs
        </Link>
      </main>
    </HomeLayout>
  );
}
