import { useEffect, useRef, type RefObject } from 'react';

const CAN_FOCUS =
  'a[href],button:not([disabled]),input:not([disabled]):not([type="hidden"]),select:not([disabled]),textarea:not([disabled]),summary,[tabindex]:not([tabindex="-1"])';

/*
  Keyboard manners for a window that opens over the page: the focus moves in, Tab stays inside,
  Escape closes it, the page behind stays still, and the focus goes back to where it was.
*/
export function useModal(box: RefObject<HTMLElement | null>, open: boolean, onClose: () => void) {
  const close = useRef(onClose);
  useEffect(() => {
    close.current = onClose;
  });

  useEffect(() => {
    if (!open) return;
    const from = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const inside = () => Array.from(box.current?.querySelectorAll<HTMLElement>(CAN_FOCUS) ?? []).filter((el) => el.offsetParent !== null);
    const frame = requestAnimationFrame(() => {
      if (box.current?.contains(document.activeElement)) return;
      (box.current?.querySelector<HTMLElement>('[data-first-focus]') ?? inside()[0] ?? box.current)?.focus({ preventScroll: true });
    });
    const onKey = (event: KeyboardEvent) => {
      // The chat or a browser window on top of this one answers its own keys.
      if (document.querySelector('dialog:modal')) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        close.current();
        return;
      }
      if (event.key !== 'Tab') return;
      const all = inside();
      if (!all.length) return;
      const at = document.activeElement;
      if (!box.current?.contains(at) || (event.shiftKey ? at === all[0] : at === all[all.length - 1])) {
        event.preventDefault();
        all[event.shiftKey ? all.length - 1 : 0].focus();
      }
    };
    const was = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = was;
      if (from?.isConnected) from.focus({ preventScroll: true });
    };
  }, [open, box]);
}
