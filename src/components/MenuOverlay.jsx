import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import MenuButton from './MenuButton';
import { ui } from '../content';

// A native modal <dialog> gives us Esc-to-close, an inert background and
// focus returning to the menu button, without a focus-trap library.
export default function MenuOverlay({ open, onClose, pages, currentPath }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  // A click whose target is the dialog itself landed on empty space, not on the menu.
  const handleClick = (event) => {
    if (event.target === event.currentTarget) onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      id="site-menu"
      aria-label={ui.menuLabel}
      onClose={onClose}
      onClick={handleClick}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-paper p-0 text-ink backdrop:bg-transparent open:motion-safe:animate-enter"
    >
      <div className="mx-auto flex h-16 max-w-5xl items-center px-6 md:px-10">
        <MenuButton open onClick={onClose} />
      </div>
      <nav className="mx-auto max-w-5xl px-6 pt-8 md:px-10 md:pt-16">
        <ul className="inline-flex flex-col gap-2 md:gap-3">
          {pages.map((page) => (
            <li key={page.path}>
              <Link
                to={page.path}
                onClick={onClose}
                aria-current={page.path === currentPath ? 'page' : undefined}
                className="font-display text-4xl tracking-tight transition-colors hover:text-accent aria-[current=page]:text-accent md:text-6xl"
              >
                {page.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </dialog>
  );
}
