import { useState } from 'react';
import MenuButton from './MenuButton';
import MobileMenu from './MobileMenu';
import useInView from '../hooks/useInView';
import useActiveSection from '../hooks/useActiveSection';
import useDarkUnderHeader from '../hooks/useDarkUnderHeader';
import { nav, sections, site } from '../content';

const observedIds = ['top', ...sections.map((section) => section.id), 'contact'];

// clear: over the hero · dark: over a black section · light: over white sections.
const headerStyles = {
  clear: 'border-transparent text-white',
  dark: 'border-night-line bg-night-glass text-white backdrop-blur-md',
  light: 'border-line bg-glass text-ink backdrop-blur-md',
};
const linkStyles = {
  plain: 'opacity-70 hover:opacity-100 aria-[current=true]:opacity-100',
  highlight: 'inline-flex items-center gap-2 rounded-full bg-bronze-soft px-3.5 py-1.5 ring-1 ring-inset ring-bronze',
};
const ctaStyles = {
  clear: 'bg-white/15 text-white backdrop-blur hover:bg-white/25',
  dark: 'bg-white text-ink hover:bg-white/90',
  light: 'bg-ink text-paper hover:opacity-85',
};

// `overHero`: start transparent with light text while the dark hero is behind the bar.
// `basePath`: '' on the home page (plain #anchors), '/' elsewhere so links lead back home.
export default function Header({ overHero = false, basePath = '' }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const heroBehind = useInView('top', '-72px 0px 0px 0px');
  const activeId = useActiveSection(observedIds);
  const darkBehind = useDarkUnderHeader();
  const theme = overHero && heroBehind ? 'clear' : darkBehind ? 'dark' : 'light';

  const links = sections.map((section) => ({ ...section, href: `${basePath}#${section.id}` }));
  const ctaHref = `${basePath}${nav.cta.href}`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-30 border-b transition-colors duration-300 ${headerStyles[theme]}`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded-full focus:bg-paper focus:px-4 focus:py-2 focus:text-ink"
      >
        {nav.skipLink}
      </a>

      <div className="mx-auto flex h-header max-w-6xl items-center gap-6 px-6 md:px-10">
        <a href={`${basePath}#top`} className="font-display text-lg font-semibold tracking-tight">
          {site.name}
        </a>
        <span aria-hidden="true" className="hidden h-5 w-px bg-current opacity-25 lg:block" />

        <nav aria-label={nav.label} className="hidden lg:block">
          <ul className="flex items-center gap-6 text-[15px] xl:gap-7">
            {links.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  aria-current={link.id === activeId ? 'true' : undefined}
                  className={`transition-opacity ${link.highlight ? linkStyles.highlight : linkStyles.plain}`}
                >
                  {link.highlight && <span aria-hidden="true" className="size-1.5 rounded-full bg-bronze" />}
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center">
          <a
            href={ctaHref}
            className={`hidden rounded-full px-5 py-2.5 text-sm font-medium transition-colors lg:inline-flex ${ctaStyles[theme]}`}
          >
            {nav.cta.label}
          </a>
          <div className="lg:hidden">
            <MenuButton open={false} onClick={() => setMenuOpen(true)} />
          </div>
        </div>
      </div>

      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        items={[...links, { id: 'contact', label: nav.cta.label, href: ctaHref }]}
        activeId={activeId}
      />
    </header>
  );
}
