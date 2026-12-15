import { nav } from '../content';

const bar = 'block h-0.5 w-6 bg-current transition-transform motion-reduce:transition-none';

export default function MenuButton({ open, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={open}
      aria-controls="site-menu"
      aria-label={open ? nav.menuClose : nav.menuOpen}
      className="-mr-2 flex size-10 flex-col items-center justify-center gap-1.5 rounded"
    >
      <span className={`${bar} ${open ? 'translate-y-2 rotate-45' : ''}`} />
      <span className={`${bar} ${open ? 'opacity-0' : ''}`} />
      <span className={`${bar} ${open ? '-translate-y-2 -rotate-45' : ''}`} />
    </button>
  );
}
