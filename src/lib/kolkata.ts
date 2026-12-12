// Café time logic. Always Asia/Kolkata, never the visitor's clock.
import { hours } from '../data/site';
import { formatClock } from './format';

const TZ = 'Asia/Kolkata';

// Calendar date and minutes-since-midnight for `now`, in Kolkata.
export function kolkataClock(now: Date = new Date()): { ymd: string; minutes: number } {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).formatToParts(now);
  const get = (type: string) => parts.find((p) => p.type === type)!.value;
  return {
    ymd: `${get('year')}-${get('month')}-${get('day')}`,
    minutes: Number(get('hour')) * 60 + Number(get('minute')),
  };
}

export const toMinutes = (hhmm: string): number => {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
};

// Open from `open` (inclusive) to `close` (exclusive). Exactly at closing = closed.
export function openStatus(now: Date = new Date()): { isOpen: boolean; label: string } {
  const { minutes } = kolkataClock(now);
  const open = toMinutes(hours.open);
  const close = toMinutes(hours.close);
  if (minutes >= open && minutes < close) return { isOpen: true, label: 'Open now' };
  // Before opening today → 'Opens 8 AM'. Closed for the night (incl. after midnight, before open) is the same rule.
  // After closing → the next opening is tomorrow.
  return minutes < open
    ? { isOpen: false, label: `Opens ${formatClock(hours.open)}` }
    : { isOpen: false, label: `Opens tomorrow ${formatClock(hours.open)}` };
}
