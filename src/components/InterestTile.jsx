import Reveal from './Reveal';

export default function InterestTile({ title, line, delay }) {
  return (
    <Reveal as="li" delay={delay} className="rounded-[1.75rem] bg-night-surface p-8 ring-1 ring-inset ring-night-line md:p-10">
      <h3 className="font-display text-2xl font-medium tracking-tight md:text-3xl">{title}</h3>
      <p className="mt-3 text-night-muted">{line}</p>
    </Reveal>
  );
}
