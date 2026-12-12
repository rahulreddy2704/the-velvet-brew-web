// Display formatting shared by components and client scripts.

// '08:00' → '8 AM', '13:30' → '1:30 PM', '00:00' → '12 AM'
export function formatClock(hhmm: string): string {
  const [h, m] = hhmm.split(':').map(Number);
  const suffix = h < 12 ? 'AM' : 'PM';
  const hour = h % 12 === 0 ? 12 : h % 12;
  return m === 0 ? `${hour} ${suffix}` : `${hour}:${String(m).padStart(2, '0')} ${suffix}`;
}

// 260 → '₹260', 1800 → '₹1,800'
export const formatRupees = (n: number): string => `₹${n.toLocaleString('en-IN')}`;

// '2026-12-12' → 'Sat, 12 Dec 2026'. Dates are calendar dates in India, so noon IST avoids day-shift.
export function formatDate(ymd: string): string {
  return new Date(`${ymd}T12:00:00+05:30`).toLocaleDateString('en-GB', {
    weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata',
  });
}
