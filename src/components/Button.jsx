import { Link } from 'react-router-dom';

const variants = {
  primary: 'bg-accent text-accent-ink hover:bg-accent-hover',
  secondary: 'ring-1 ring-inset ring-line text-ink hover:ring-ink',
};

// One button style for the whole site: internal link, external link or <button>.
export default function Button({ to, href, variant = 'primary', className = '', children, ...rest }) {
  const classes = `inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-colors disabled:opacity-60 ${variants[variant]} ${className}`;

  if (to) return <Link to={to} className={classes} {...rest}>{children}</Link>;
  if (href) return <a href={href} className={classes} {...rest}>{children}</a>;
  return <button className={classes} {...rest}>{children}</button>;
}
