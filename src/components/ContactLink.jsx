const valueClass = 'font-display text-xl tracking-tight md:text-2xl';

export default function ContactLink({ label, value, href }) {
  const isExternal = href?.startsWith('http');

  return (
    <li className="flex flex-wrap items-baseline justify-between gap-2 border-t border-line py-5">
      <span className="text-sm text-muted">{label}</span>
      {href ? (
        <a
          href={href}
          className={`${valueClass} underline-offset-4 transition-colors hover:text-accent hover:underline`}
          {...(isExternal && { target: '_blank', rel: 'noopener noreferrer' })}
        >
          {value}
        </a>
      ) : (
        <span className={valueClass}>{value}</span>
      )}
    </li>
  );
}
