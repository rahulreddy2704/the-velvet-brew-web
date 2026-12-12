// Menu: WAI-ARIA tabs (automatic activation, roving tabindex, Left/Right/Home/End) and dietary filters.
// Filters apply to the visible tab only. A tab's items must carry every selected tag (AND).
const root = document.querySelector<HTMLElement>('[data-menu]');

if (root) {
  const tablist = root.querySelector<HTMLElement>('[data-tablist]')!;
  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  const panels = Array.from(root.querySelectorAll<HTMLElement>('[role="tabpanel"]'));
  const images = Array.from(root.querySelectorAll<HTMLElement>('[data-tab-image]'));
  const indicator = root.querySelector<HTMLElement>('[data-tab-indicator]')!;
  const chips = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-filter]'));
  const status = root.querySelector<HTMLElement>('[data-filter-status]')!;

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  function activePanel(): HTMLElement | undefined {
    return panels.find((p) => p.hasAttribute('data-active'));
  }

  function selectedTags(): string[] {
    return chips.filter((c) => c.getAttribute('aria-pressed') === 'true').map((c) => c.dataset.filter!);
  }

  function applyFilters(): void {
    const panel = activePanel();
    if (!panel) return;
    const wanted = selectedTags();
    const items = Array.from(panel.querySelectorAll<HTMLElement>('[data-item]'));
    let shown = 0;
    for (const item of items) {
      const have = (item.dataset.tags ?? '').split(' ').filter(Boolean);
      const match = wanted.every((t) => have.includes(t));
      item.hidden = !match;
      if (match) shown++;
    }
    const empty = panel.querySelector<HTMLElement>('[data-empty]')!;
    empty.hidden = shown > 0;
    status.textContent = shown === 0
      ? 'No items match these filters.'
      : wanted.length === 0
        ? `Showing all ${items.length} dishes.`
        : `Showing ${shown} of ${items.length} dishes.`;
  }

  function moveIndicator(tab: HTMLElement): void {
    if (!indicator) return;
    indicator.style.width = `${tab.offsetWidth}px`;
    indicator.style.transform = `translateX(${tab.offsetLeft}px)`;
  }

  function activate(tab: HTMLButtonElement, focus = false): void {
    const key = tab.dataset.tab!;
    for (const t of tabs) {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
    }
    for (const p of panels) p.toggleAttribute('data-active', p.dataset.panel === key);
    for (const img of images) {
      const on = img.dataset.tabImage === key;
      img.classList.toggle('opacity-100', on);
      img.classList.toggle('opacity-0', !on);
      if (on) img.removeAttribute('aria-hidden'); else img.setAttribute('aria-hidden', 'true');
    }
    moveIndicator(tab);
    applyFilters();
    if (focus) tab.focus();
  }

  tablist.addEventListener('keydown', (e) => {
    const i = tabs.indexOf(document.activeElement as HTMLButtonElement);
    if (i < 0) return;
    let next: number | null = null;
    if (e.key === 'ArrowRight') next = (i + 1) % tabs.length;
    else if (e.key === 'ArrowLeft') next = (i - 1 + tabs.length) % tabs.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = tabs.length - 1;
    if (next === null) return;
    e.preventDefault();
    activate(tabs[next], true);
    tabs[next].scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: reduce.matches ? 'auto' : 'smooth' });
  });
  tabs.forEach((tab) => tab.addEventListener('click', () => activate(tab)));

  chips.forEach((chip) => chip.addEventListener('click', () => {
    chip.setAttribute('aria-pressed', String(chip.getAttribute('aria-pressed') !== 'true'));
    applyFilters();
  }));

  // Enable the sliding highlight only when JS runs; the selected tab is filled in CSS otherwise.
  tablist.classList.add('has-indicator');
  indicator.hidden = false;
  const initial = tabs.find((t) => t.getAttribute('aria-selected') === 'true') ?? tabs[0];
  activate(initial);
  window.addEventListener('resize', () => moveIndicator(tabs.find((t) => t.getAttribute('aria-selected') === 'true')!));
}
