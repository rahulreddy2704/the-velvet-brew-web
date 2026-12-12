// WhatsApp (wa.me) links and the message text for reservations and workshop enquiries.
import { contact } from '../data/site';

export function waLink(text: string): string {
  return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`;
}

export interface ReservationDetails {
  date: string; // readable, e.g. 'Sat, 12 Dec 2026'
  time: string; // e.g. '19:00'
  guests: number;
  seating: string;
  name: string;
  phone: string;
  note?: string;
}

export function reservationMessage(r: ReservationDetails): string {
  const lines = [
    'Hi The Velvet Brew, I would like to save a table.',
    `Date: ${r.date}`,
    `Time: ${r.time}`,
    `Guests: ${r.guests}`,
    `Seating: ${r.seating}`,
    `Name: ${r.name}`,
    `Phone: ${r.phone}`,
  ];
  if (r.note) lines.push(`Note: ${r.note}`);
  return lines.join('\n');
}

export const workshopMessage = (title: string): string =>
  `Hi The Velvet Brew, I'd like to ask about the next date for "${title}".`;
