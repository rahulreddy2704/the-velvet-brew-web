// Reviews: mouse drag-to-scroll. Touch and keyboard already scroll natively; snapping is paused while dragging.
const scroller = document.querySelector<HTMLElement>('[data-scroller]');

if (scroller) {
  // Keyboard: Left/Right move one card at a time (native steps are cancelled by snapping).
  scroller.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const cards = Array.from(scroller.children) as HTMLElement[];
    const here = cards.reduce((best, c, i) =>
      Math.abs(c.offsetLeft - scroller.scrollLeft) < Math.abs(cards[best].offsetLeft - scroller.scrollLeft) ? i : best, 0);
    const next = Math.min(cards.length - 1, Math.max(0, here + (e.key === 'ArrowRight' ? 1 : -1)));
    e.preventDefault();
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    scroller.scrollTo({ left: cards[next].offsetLeft, behavior: reduce ? 'auto' : 'smooth' });
  });

  let startX = 0;
  let startLeft = 0;
  let dragging = false;

  scroller.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    dragging = true;
    startX = e.clientX;
    startLeft = scroller.scrollLeft;
    scroller.classList.add('snap-none', 'cursor-grabbing');
    scroller.setPointerCapture(e.pointerId);
  });

  scroller.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    scroller.scrollLeft = startLeft - (e.clientX - startX);
  });

  const end = () => {
    if (!dragging) return;
    dragging = false;
    scroller.classList.remove('snap-none', 'cursor-grabbing');
  };
  scroller.addEventListener('pointerup', end);
  scroller.addEventListener('pointercancel', end);
}
