import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import MenuButton from './MenuButton';
import MenuOverlay from './MenuOverlay';
import Footer from './Footer';
import { pages, site, ui } from '../content';

export default function Layout({ children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="flex min-h-svh flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-surface focus:px-4 focus:py-2"
      >
        {ui.skipLink}
      </a>

      <header className="sticky top-0 z-30 bg-paper">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6 md:px-10">
          <MenuButton open={menuOpen} onClick={() => setMenuOpen(true)} />
          <Link to="/" className="font-display text-lg tracking-tight">
            {site.name}
          </Link>
        </div>
      </header>

      <MenuOverlay open={menuOpen} onClose={() => setMenuOpen(false)} pages={pages} currentPath={pathname} />

      <main id="main" className="mx-auto w-full max-w-5xl flex-1 px-6 md:px-10">
        {children}
      </main>

      <Footer />
    </div>
  );
}
