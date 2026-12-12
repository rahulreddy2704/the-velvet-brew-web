// Reservation rules. Dates and slots are judged in Asia/Kolkata, never the visitor's clock.
import { reservation } from '../data/site';
import { kolkataClock, toMinutes } from './kolkata';

export interface ReserveInput {
  date: string; // 'YYYY-MM-DD'
  time: string; // 'HH:MM', one of reservation.times
  guests: string;
  seating: string;
  name: string;
  phone: string;
  note: string;
}
export type ReserveErrors = Partial<Record<keyof ReserveInput, string>>;

// Indian mobile: optional +91, then 10 digits starting 6–9. Spaces and dashes are stripped first.
export const PHONE_RE = /^(\+91)?[6-9]\d{9}$/;
export const normalizePhone = (p: string): string => p.replace(/[\s-]/g, '');

// 'YYYY-MM-DD' plus n calendar days (pure date arithmetic, no timezone involved).
export function addDays(ymd: string, n: number): string {
  const d = new Date(`${ymd}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

// Kolkata today and the furthest bookable date.
export function bookingWindow(now: Date = new Date()): { min: string; max: string } {
  const { ymd } = kolkataClock(now);
  return { min: ymd, max: addDays(ymd, reservation.maxDaysAhead) };
}

// A slot is available unless it is today in Kolkata and its start time has already passed.
export function slotAvailable(date: string, time: string, now: Date = new Date()): boolean {
  const k = kolkataClock(now);
  if (date !== k.ymd) return true;
  return toMinutes(time) > k.minutes;
}

export function validateReserve(v: ReserveInput, now: Date = new Date()): ReserveErrors {
  const errors: ReserveErrors = {};
  const { min, max } = bookingWindow(now);

  if (!v.date) errors.date = 'Choose a date.';
  else if (v.date < min) errors.date = 'Choose today or a later date.';
  else if (v.date > max) errors.date = `Bookings open up to ${reservation.maxDaysAhead} days ahead.`;

  if (!v.time) errors.time = 'Choose a time.';
  else if (!reservation.times.includes(v.time)) errors.time = 'Choose one of the listed times.';
  else if (v.date && !slotAvailable(v.date, v.time, now)) errors.time = 'That time has already passed today. Choose a later slot.';

  const guests = Number(v.guests);
  if (!Number.isInteger(guests) || guests < 1 || guests > reservation.maxGuests) {
    errors.guests = `Choose between 1 and ${reservation.maxGuests} guests.`;
  }

  if (!reservation.seating.includes(v.seating)) errors.seating = 'Choose a seating preference.';

  if (v.name.trim().length < 2) errors.name = 'Enter your name.';

  if (!PHONE_RE.test(normalizePhone(v.phone))) errors.phone = 'Enter a 10-digit Indian mobile number.';

  if (v.note.length > reservation.maxNoteLength) errors.note = `Keep notes under ${reservation.maxNoteLength} characters.`;

  return errors;
}
