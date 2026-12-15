import { footer, sections, site } from '../content';

const linkClass = 'text-night-muted transition-colors hover:text-white';
const headingClass = 'text-sm font-medium text-white';

export default function Footer({ basePath = '' }) {
  return (
    <footer data-tone="dark" className="border-t border-night-line bg-night text-white">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-[1fr_auto_auto] md:gap-24 md:px-10">
        <div>
          <a href={`${basePath}#top`} className="font-display text-xl font-semibold tracking-tight">
            {site.name}
          </a>
          <p className="mt-4 text-sm text-night-muted">{footer.copyright}</p>
        </div>

        <nav aria-label={footer.sectionsHeading}>
          <h2 className={headingClass}>{footer.sectionsHeading}</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {sections.map((section) => (
              <li key={section.id}>
                <a href={`${basePath}#${section.id}`} className={linkClass}>
                  {section.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className={headingClass}>{footer.linksHeading}</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {footer.links.map((link) => (
              <li key={link.label}>
                <a href={link.href} className={linkClass}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
