import Button from './Button';

const pendingStyles = {
  onDark: 'text-white/60 ring-white/20',
  onLight: 'text-muted ring-line',
};

// A Button for links that may not exist yet: external links open in a new tab,
// and a missing href renders a non-clickable placeholder pill instead of a dead link.
export default function LinkButton({ href, label, tone = 'onDark', className = '', ...buttonProps }) {
  if (!href) {
    return (
      <span className={`inline-flex rounded-full px-6 py-3 text-[15px] ring-1 ring-inset ${pendingStyles[tone]} ${className}`}>{label}</span>
    );
  }

  const external = href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {};
  return (
    <Button href={href} className={className} {...external} {...buttonProps}>
      {label}
    </Button>
  );
}
