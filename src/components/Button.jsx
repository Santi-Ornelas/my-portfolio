const variants = {
  light: { pill: 'bg-surface text-ink hover:bg-line', circle: 'bg-ink text-paper' },
  dark: { pill: 'bg-ink text-paper hover:opacity-85', circle: 'bg-paper text-ink' },
  inverse: { pill: 'bg-white text-ink hover:bg-white/90', circle: 'bg-ink text-white' },
  glass: { pill: 'bg-white/10 text-white ring-1 ring-inset ring-white/20 hover:bg-white/20', circle: 'bg-white text-ink' },
};

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-4" aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// The site's only button style: a pill, optionally ending in a round arrow badge.
// Renders <a> when given href, otherwise <button>.
export default function Button({ href, variant = 'light', arrow = false, className = '', children, ...rest }) {
  const style = variants[variant];
  const spacing = arrow ? 'py-1.5 pl-6 pr-1.5' : 'px-6 py-3';
  const classes = `group inline-flex items-center gap-3 rounded-full text-[15px] font-medium transition-colors disabled:opacity-60 ${spacing} ${style.pill} ${className}`;

  const content = (
    <>
      {children}
      {arrow && (
        <span
          className={`grid size-9 place-items-center rounded-full transition-transform group-hover:rotate-45 motion-reduce:transition-none ${style.circle}`}
        >
          <ArrowIcon />
        </span>
      )}
    </>
  );

  return href ? (
    <a href={href} className={classes} {...rest}>
      {content}
    </a>
  ) : (
    <button className={classes} {...rest}>
      {content}
    </button>
  );
}
