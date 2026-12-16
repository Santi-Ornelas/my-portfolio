import Section from '../components/Section';
import Reveal from '../components/Reveal';
import LinkButton from '../components/LinkButton';
import { marathon } from '../content';

const labelClass = 'text-sm font-medium uppercase tracking-[0.2em] text-subtle';

// Story on the left (mission + foundation), action card on the right (race facts + donate).
export default function Marathon() {
  const { foundation } = marathon;

  return (
    <Section id="marathon" heading={marathon.heading}>
      <div className="grid items-start gap-12 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:gap-16">
        <Reveal>
          <h3 className={labelClass}>{marathon.missionHeading}</h3>
          <div className="mt-5 space-y-5 font-display text-2xl font-medium leading-snug tracking-tight md:text-3xl">
            {marathon.mission.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <h3 className={`${labelClass} mt-14`}>{marathon.foundationHeading}</h3>
          <div className="mt-5 border-t border-line pt-6">
            <p className="font-display text-2xl font-medium tracking-tight">{foundation.name}</p>
            <p className="mt-3 max-w-xl text-lg text-muted">{foundation.description}</p>
            <div className="mt-6">
              <LinkButton {...foundation.link} tone="onLight" variant="light" arrow />
            </div>
          </div>
        </Reveal>

        <Reveal delay={150} className="hero-glow rounded-[2rem] p-8 text-white shadow-card md:sticky md:top-28 md:p-10">
          <dl className="divide-y divide-white/15">
            {marathon.facts.map((fact) => (
              <div key={fact.label} className="flex items-baseline justify-between gap-6 py-4 first:pt-0">
                <dt className="text-sm text-white/60">{fact.label}</dt>
                <dd className="text-right font-display text-xl font-medium tracking-tight">{fact.value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8">
            <LinkButton {...marathon.donate} variant="inverse" arrow className="w-full justify-between" />
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
