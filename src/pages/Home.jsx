import Button from '../components/Button';
import usePageMeta from '../hooks/usePageMeta';
import { home, site } from '../content';

// Home is the hero only: it must fit one viewport, so it skips the shared Page frame.
export default function Home({ meta }) {
  usePageMeta(meta);

  return (
    <section className="flex min-h-[calc(100svh-4rem)] flex-col justify-center py-12 motion-safe:animate-enter">
      <p className="text-xs font-medium uppercase tracking-widest text-muted">{home.eyebrow}</p>
      <h1 className="mt-4 max-w-4xl font-display text-4xl leading-[1.05] tracking-tight md:text-7xl">{home.headline}</h1>
      <p className="mt-8 max-w-2xl text-lg leading-relaxed md:text-xl">{home.oneLiner}</p>
      <p className="mt-4 max-w-2xl text-lg text-muted">{home.operatorValue}</p>
      <p className="mt-2 max-w-2xl text-lg text-muted">{home.ambition}</p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Button to={home.primaryCta.to}>
          {home.primaryCta.label} <span aria-hidden="true">→</span>
        </Button>
        <Button href={site.resume} download={site.resumeFileName} variant="secondary">
          {home.resumeCta}
        </Button>
      </div>
    </section>
  );
}
