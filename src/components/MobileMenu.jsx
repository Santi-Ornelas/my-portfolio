import { useEffect, useRef } from 'react';
import MenuButton from './MenuButton';
import { nav } from '../content';

// Native modal <dialog>: Esc-to-close, inert background and focus return come for free.
export default function MobileMenu({ open, onClose, items, activeId }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  // A click whose target is the dialog itself landed on empty space, not on the menu.
  const handleBackdropClick = (event) => {
    if (event.target === event.currentTarget) onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      id="site-menu"
      aria-label={nav.menuLabel}
      onClose={onClose}
      onClick={handleBackdropClick}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-night p-0 text-white backdrop:bg-transparent"
    >
      <div className="flex h-header items-center justify-end px-6">
        <MenuButton open onClick={onClose} />
      </div>
      <nav className="px-6 pt-6">
        <ul className="inline-flex flex-col gap-3">
          {items.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={onClose}
                aria-current={item.id === activeId ? 'true' : undefined}
                className="inline-flex items-center gap-3 font-display text-4xl font-medium tracking-tightest text-night-muted transition-colors hover:text-white aria-[current=true]:text-white"
              >
                {item.highlight && <span aria-hidden="true" className="size-2.5 shrink-0 rounded-full bg-bronze" />}
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </dialog>
  );
}
