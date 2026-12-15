import Reveal from './Reveal';

export default function TimelineItem({ title, org, dates, impact, size = 'large' }) {
  const titleClass = size === 'large' ? 'font-display text-xl font-medium tracking-tight md:text-2xl' : 'font-medium';

  return (
    <Reveal as="li" className="grid gap-2 border-b border-line py-6 md:grid-cols-[1fr_auto] md:gap-10">
      <div>
        <h3 className={titleClass}>
          {title} <span className="text-subtle">· {org}</span>
        </h3>
        {impact && <p className="mt-2 max-w-xl text-muted">{impact}</p>}
      </div>
      <p className="text-sm text-muted md:pt-1.5 md:text-right">{dates}</p>
    </Reveal>
  );
}
