import Reveal from './Reveal';

const tones = {
  light: 'bg-paper text-ink',
  dark: 'bg-night text-white',
};

// Shared frame for every section below the hero: anchor id, tone, spacing and the h2.
export default function Section({ id, heading, tone = 'light', align = 'left', children }) {
  const headingId = `${id}-heading`;

  return (
    <section id={id} aria-labelledby={headingId} data-tone={tone} className={`py-24 md:py-36 ${tones[tone]}`}>
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <Reveal
          as="h2"
          id={headingId}
          className={`font-display text-4xl font-medium tracking-tightest md:text-6xl ${align === 'center' ? 'text-center' : ''}`}
        >
          {heading}
        </Reveal>
        <div className="mt-12 md:mt-20">{children}</div>
      </div>
    </section>
  );
}
