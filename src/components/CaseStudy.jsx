const termClass = 'text-xs font-medium uppercase tracking-widest text-muted';

export default function CaseStudy({ title, role, status, problem, actions, outcome, labels }) {
  return (
    <article className="grid gap-6 border-t border-line py-10 md:grid-cols-[15rem_1fr] md:gap-12">
      <header>
        <h2 className="font-display text-2xl tracking-tight md:text-3xl">{title}</h2>
        <p className="mt-2 text-sm text-muted">{role}</p>
        {status && (
          <p className="mt-4 inline-block rounded-full px-3 py-1 text-xs ring-1 ring-inset ring-line">{status}</p>
        )}
      </header>

      <dl className="grid max-w-prose gap-6">
        <div>
          <dt className={termClass}>{labels.problem}</dt>
          <dd className="mt-2">{problem}</dd>
        </div>
        <div>
          <dt className={termClass}>{labels.actions}</dt>
          <dd className="mt-2">
            <ul className="list-disc space-y-2 pl-5 marker:text-muted">
              {actions.map((action) => (
                <li key={action}>{action}</li>
              ))}
            </ul>
          </dd>
        </div>
        <div>
          <dt className={termClass}>{labels.outcome}</dt>
          <dd className="mt-2 font-medium">{outcome}</dd>
        </div>
      </dl>
    </article>
  );
}
