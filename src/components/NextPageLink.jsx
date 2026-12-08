import { Link } from 'react-router-dom';
import { ui } from '../content';

export default function NextPageLink({ to, label }) {
  return (
    <div className="mt-20 border-t border-line pt-8">
      <Link to={to} className="group inline-flex flex-col gap-1">
        <span className="text-xs font-medium uppercase tracking-widest text-muted">{ui.next}</span>
        <span className="font-display text-2xl tracking-tight transition-colors group-hover:text-accent md:text-3xl">
          {label} <span aria-hidden="true">→</span>
        </span>
      </Link>
    </div>
  );
}
