import Button from '../components/Button';
import { hero, site } from '../content';

// Each word fades in from a blur, one after another.
function AnimatedWords({ text }) {
  return text.split(' ').map((word, index) => (
    <span key={index}>
      <span className="inline-block motion-safe:animate-word-in" style={{ animationDelay: `${150 + index * 70}ms` }}>
        {word}
      </span>{' '}
    </span>
  ));
}

export default function Hero() {
  return (
    <section id="top" data-tone="dark" className="hero-glow relative flex min-h-svh items-center text-white motion-safe:animate-drift">
      <div className="mx-auto w-full max-w-6xl px-6 pb-16 pt-28 md:px-10">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-white/60 motion-safe:animate-word-in">{hero.eyebrow}</p>
        <h1 className="mt-6 max-w-4xl font-display text-5xl font-medium leading-[1.02] tracking-tightest md:text-7xl">
          <AnimatedWords text={hero.headline} />
        </h1>

        <div className="mt-8 max-w-2xl space-y-3 motion-safe:animate-word-in" style={{ animationDelay: '600ms' }}>
          <p className="text-lg text-white/85 md:text-xl">{hero.oneLiner}</p>
          <p className="text-white/60">{hero.operatorValue}</p>
          <p className="text-white/60">{hero.ambition}</p>
        </div>

        <div className="mt-10 flex flex-wrap gap-3 motion-safe:animate-word-in" style={{ animationDelay: '750ms' }}>
          <Button href={hero.primaryCta.href} variant="inverse" arrow>
            {hero.primaryCta.label}
          </Button>
          <Button href={site.resume} download={site.resumeFileName} variant="glass">
            {hero.resumeCta}
          </Button>
        </div>
      </div>
    </section>
  );
}
