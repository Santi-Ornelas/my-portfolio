import { footer } from '../content';

export default function Footer() {
  return (
    <footer className="mx-auto w-full max-w-5xl px-6 md:px-10">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-line py-8 text-sm text-muted">
        <p>{footer.text}</p>
        <ul className="flex gap-6">
          {footer.links.map((link) => (
            <li key={link.label}>
              <a href={link.href} className="transition-colors hover:text-ink">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
