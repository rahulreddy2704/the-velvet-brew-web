// Brew-ratio calculator: updates water (ml) and the illustrative brew time as the dose or ratio changes.
import { brewTimeFor, waterMl } from '../lib/brew';

const root = document.querySelector<HTMLElement>('[data-brew]');

if (root) {
  const range = root.querySelector<HTMLInputElement>('#brew-grams')!;
  const out = root.querySelector<HTMLElement>('[data-grams-out]')!;
  const water = root.querySelector<HTMLElement>('[data-water]')!;
  const time = root.querySelector<HTMLElement>('[data-time]')!;
  const ratioInputs = Array.from(root.querySelectorAll<HTMLInputElement>('input[name="brew-ratio"]'));

  function update(): void {
    const grams = Number(range.value);
    const ratio = Number(ratioInputs.find((r) => r.checked)?.value ?? 16);
    out.textContent = `${grams} g`;
    water.textContent = `${waterMl(grams, ratio).toLocaleString('en-IN')} ml`;
    time.textContent = brewTimeFor(ratio);
  }

  range.addEventListener('input', update);
  ratioInputs.forEach((r) => r.addEventListener('change', update));
  update();
}
