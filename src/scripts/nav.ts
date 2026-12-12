// Nav behaviour: live open/closed badge (Asia/Kolkata) and the mobile menu dialog.
// Mobile menu: role=dialog, focus trapped inside while open, Esc closes, focus returns to the toggle.
import { openStatus } from '../lib/kolkata';

const badge = document.querySelector<HTMLElement>('[data-open-status]');
const dot = document.querySelector<HTMLElement>('[data-open-dot]');

function renderStatus(): void {
  if (!badge || !dot) return;
  const s = openStatus();
  badge.textContent = s.label;
  dot.dataset.open = String(s.isOpen);
}
renderStatus();
// Re-check every minute so the badge flips at opening and closing time.
setInterval(renderStatus, 60_000);

const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
const panel = document.querySelector<HTMLElement>('[data-menu-panel]');

if (toggle && panel) {
  const closeBtn = panel.querySelector<HTMLButtonElement>('[data-menu-close]');
  const desktop = window.matchMedia('(min-width: 768px)');
  const lenis = () => (window as unknown as { __lenis?: { start: () => void; stop: () => void } }).__lenis;

  const focusables = (): HTMLElement[] =>
    Array.from(panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'));

  function open(): void {
    panel!.hidden = false;
    toggle!.setAttribute('aria-expanded', 'true');
    lenis()?.stop();
    (closeBtn ?? focusables()[0])?.focus();
  }

  function close(returnFocus = true): void {
    if (panel!.hidden) return;
    panel!.hidden = true;
    toggle!.setAttribute('aria-expanded', 'false');
    lenis()?.start();
    if (returnFocus) toggle!.focus();
  }

  toggle.addEventListener('click', () => (panel.hidden ? open() : close()));
  closeBtn?.addEventListener('click', () => close());
  // Links close the menu, then the browser follows the hash.
  panel.querySelectorAll('a[href]').forEach((a) => a.addEventListener('click', () => close(false)));

  document.addEventListener('keydown', (e) => {
    if (panel.hidden) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      close();
      return;
    }
    if (e.key !== 'Tab') return;
    const items = focusables();
    if (items.length === 0) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });

  // Resizing to desktop closes the dialog so it never sits over the page unexpectedly.
  desktop.addEventListener('change', (e) => { if (e.matches) close(false); });
}
