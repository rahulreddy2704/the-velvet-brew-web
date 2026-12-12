// Reserve form. Validation runs in Asia/Kolkata. Without PUBLIC_FORM_ENDPOINT the form never POSTs: it opens WhatsApp.
import { formatClock, formatDate } from '../lib/format';
import { bookingWindow, normalizePhone, slotAvailable, validateReserve, type ReserveInput, type ReserveErrors } from '../lib/reserve';
import { reservationMessage, waLink } from '../lib/whatsapp';

const form = document.querySelector<HTMLFormElement>('[data-reserve-form]');

if (form) {
  const endpoint = form.dataset.endpoint ?? '';
  const dateInput = form.querySelector<HTMLInputElement>('#res-date')!;
  const timeInputs = Array.from(form.querySelectorAll<HTMLInputElement>('input[name="time"]'));
  const submit = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  const status = form.querySelector<HTMLElement>('[data-form-status]')!;
  const success = form.querySelector<HTMLElement>('[data-success]')!;
  const successLink = form.querySelector<HTMLAnchorElement>('[data-success-link]')!;

  function refreshWindow(): void {
    const { min, max } = bookingWindow();
    dateInput.min = min;
    dateInput.max = max;
  }

  // Past slots are disabled for today (Kolkata). A checked slot that just passed is cleared.
  function refreshSlots(): void {
    const date = dateInput.value;
    for (const t of timeInputs) {
      const ok = !date || slotAvailable(date, t.value);
      t.disabled = !ok;
      if (!ok && t.checked) t.checked = false;
    }
  }

  function readValues(): ReserveInput {
    const fd = new FormData(form);
    const s = (k: string) => String(fd.get(k) ?? '');
    return { date: s('date'), time: s('time'), guests: s('guests'), seating: s('seating'), name: s('name'), phone: s('phone'), note: s('note') };
  }

  function showErrors(errors: ReserveErrors): void {
    for (const el of Array.from(form!.querySelectorAll<HTMLElement>('[data-err]'))) {
      const key = el.dataset.err as keyof ReserveInput;
      el.textContent = errors[key] ?? '';
      const input = form!.querySelector<HTMLElement>(`[name="${key}"]`);
      input?.setAttribute('aria-invalid', errors[key] ? 'true' : 'false');
    }
  }

  function focusFirstError(errors: ReserveErrors): void {
    const order: Array<keyof ReserveInput> = ['date', 'time', 'guests', 'seating', 'phone', 'name', 'note'];
    const first = order.find((k) => errors[k]);
    if (!first) return;
    const target = first === 'time'
      ? timeInputs.find((t) => !t.disabled) ?? timeInputs[0]
      : form!.querySelector<HTMLElement>(`[name="${first}"]`);
    target?.focus();
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const values = readValues();
    const errors = validateReserve(values);
    showErrors(errors);
    if (Object.keys(errors).length > 0) {
      status.textContent = 'Please fix the highlighted fields.';
      focusFirstError(errors);
      return;
    }

    const details = {
      date: formatDate(values.date),
      time: formatClock(values.time),
      guests: Number(values.guests),
      seating: values.seating,
      name: values.name.trim(),
      phone: normalizePhone(values.phone),
      note: values.note.trim() || undefined,
    };
    const message = reservationMessage(details);
    const link = waLink(message);
    successLink.href = link;

    if (!endpoint) {
      // WhatsApp path: open the prefilled message. No request leaves the page.
      const win = window.open(link, '_blank');
      if (win) win.opener = null;
      status.textContent = '';
      success.hidden = false;
      success.focus();
      return;
    }

    submit.disabled = true;
    status.textContent = 'Sending your request…';
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...details, message }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      status.textContent = '';
      success.hidden = false;
      success.focus();
    } catch {
      status.textContent = 'We could not send the request. Please use the WhatsApp link instead.';
    } finally {
      submit.disabled = false;
    }
  });

  refreshWindow();
  refreshSlots();
  dateInput.addEventListener('input', refreshSlots);
  dateInput.addEventListener('change', refreshSlots);
  setInterval(refreshSlots, 60_000);
}
