import { ui } from '../content';

const bar = 'block h-0.5 w-6 bg-ink transition-transform motion-reduce:transition-none';

export default function MenuButton({ open, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={open}
      aria-controls="site-menu"
      aria-label={open ? ui.menuClose : ui.menuOpen}
      className="-ml-2 flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded"
    >
      <span className={`${bar} ${open ? 'translate-y-2 rotate-45' : ''}`} />
      <span className={`${bar} ${open ? 'opacity-0' : ''}`} />
      <span className={`${bar} ${open ? '-translate-y-2 -rotate-45' : ''}`} />
    </button>
  );
}
