const termClass = 'text-xs font-medium uppercase tracking-[0.18em] text-subtle';

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" className="mt-1 size-4 shrink-0" aria-hidden="true">
      <path d="m5 12.5 4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// `index` drives both the "01" label and the sticky offset, so cards stack with a visible edge.
export default function CaseStudyCard({ index, title, role, status, problem, actions, outcome, labels }) {
  return (
    <article
      className="rounded-[2rem] bg-paper p-3 shadow-card ring-1 ring-line md:sticky"
      style={{ top: `calc(var(--header-height) + 1.5rem + ${index * 1.25}rem)` }}
    >
      <div className="grid gap-3 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="hero-glow flex min-h-56 flex-col justify-between rounded-[1.5rem] p-7 text-white md:min-h-[26rem] md:p-9">
          <div className="flex items-center justify-between gap-4 text-sm">
            <span className="text-white/60">{String(index + 1).padStart(2, '0')}</span>
            {status && <span className="rounded-full bg-white/15 px-3 py-1 backdrop-blur">{status}</span>}
          </div>
          <div>
            <h3 className="font-display text-3xl font-medium tracking-tightest md:text-4xl">{title}</h3>
            <p className="mt-2 text-white/70">{role}</p>
          </div>
        </div>

        <dl className="grid content-center gap-7 p-5 md:p-10">
          <div>
            <dt className={termClass}>{labels.problem}</dt>
            <dd className="mt-2 text-lg">{problem}</dd>
          </div>
          <div>
            <dt className={termClass}>{labels.actions}</dt>
            <dd className="mt-3">
              <ul className="space-y-3">
                {actions.map((action) => (
                  <li key={action} className="flex gap-3 text-muted">
                    <CheckIcon />
                    <span>{action}</span>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
          <div>
            <dt className={termClass}>{labels.outcome}</dt>
            <dd className="mt-2 font-display text-xl font-medium tracking-tight">{outcome}</dd>
          </div>
        </dl>
      </div>
    </article>
  );
}
