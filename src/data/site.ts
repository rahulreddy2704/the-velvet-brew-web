// All page content. EVERYTHING is illustrative concept content for a fictional café.
// Keep "illustrative" labels on prices and reviews. No awards, ratings or named suppliers.

export const brand = {
  name: 'The Velvet Brew',
  monogram: 'VB',
  tagline: 'Coffee · Kitchen · Community',
  seoTitle: 'The Velvet Brew | Specialty coffee & all-day kitchen in Jubilee Hills',
  seoDescription: 'Thoughtfully sourced Indian coffee, fresh bakes and an all-day brunch menu in a space made for slowing down. A concept café website by Smanv Info Tech.',
  conceptNote: 'Concept website by Smanv Info Tech. Café, menu, prices and reviews are illustrative.',
  agency: { name: 'Smanv Info Tech Private Limited', url: 'https://smanvit.com' }, // PLACEHOLDER: confirm URL before client demos
};

export const contact = {
  whatsapp: import.meta.env.PUBLIC_WHATSAPP_NUMBER || '910000000000', // PLACEHOLDER: digits only, country code first
  phone: '+91 90000 00000', // PLACEHOLDER
  email: 'hello@thevelvetbrew.example', // PLACEHOLDER
  address: ['12, Example Avenue', 'Jubilee Hills, Hyderabad', 'Telangana, India'], // PLACEHOLDER
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Jubilee+Hills+Hyderabad',
  instagram: '#', // PLACEHOLDER
  // Optional. Empty = no POST; reservations go to WhatsApp only.
  formEndpoint: import.meta.env.PUBLIC_FORM_ENDPOINT || '',
};

// Section eyebrows. The number before each is the section's index, rendered by the component.
export const eyebrows = {
  story: 'A place to pause',
  menu: 'The menu',
  beans: 'Our beans',
  space: 'The space',
  workshops: 'Workshops',
  reviews: 'Kind words',
  reserve: 'Save a table',
  visit: 'Visit us',
  faq: 'Good to know',
};

export const hours = {
  timezone: 'Asia/Kolkata',
  open: '08:00',
  close: '22:00',
  label: 'Open daily · 8 AM – 10 PM',
  kitchen: 'All-day brunch until 4 PM',
};

export const nav = [
  { label: 'Menu', href: '#menu' },
  { label: 'Our beans', href: '#beans' },
  { label: 'The space', href: '#space' },
  { label: 'Workshops', href: '#workshops' },
  { label: 'Visit', href: '#visit' },
];

export const hero = {
  eyebrow: 'Good coffee. Good company.',
  title: ['Make room', 'for slow moments.'],
  emphasis: 'slow', // word in title[1] set in italics
  body: 'Thoughtfully sourced coffee, beautiful plates and a space that feels like taking a deep breath.',
  primaryCta: { label: 'Explore the menu', href: '#menu' },
  secondaryCta: { label: 'Save a table', href: '#reserve' },
  scrollCue: 'Scroll to slow down',
  concept: 'Concept site · illustrative',
};

export const statement =
  'We believe the best things happen when you take your time. Carefully chosen beans, seasonal ingredients and the kind of hospitality that makes you want to stay a little longer.';

export const stats = [
  { value: 4, suffix: '', label: 'Indian growing regions in rotation' },
  { value: 18, suffix: 'h', label: 'Cold brew steep time' },
  { value: 60, suffix: '', label: 'Seats, inside and on the terrace' },
]; // illustrative

export type Tag = 'V' | 'VG' | 'GF';
export const dietary: Record<Tag, string> = { V: 'Vegetarian', VG: 'Vegan', GF: 'Gluten-free' };
export interface Item { name: string; description: string; price: number; tags?: Tag[]; signature?: boolean; }
export interface MenuSection { key: string; title: string; image: string; items: Item[]; }

export const menu: MenuSection[] = [
  { key: 'coffee', title: 'Coffee', image: 'menu-coffee.jpg', items: [
    { name: 'Velvet latte', description: 'Double ristretto, steamed milk, a hint of jaggery', price: 260, tags: ['V', 'GF'], signature: true },
    { name: 'Flat white', description: 'Double espresso, silky micro-foam', price: 220, tags: ['V', 'GF'] },
    { name: 'Cortado', description: 'Equal parts espresso and warm milk', price: 200, tags: ['V', 'GF'] },
    { name: 'Pour-over of the week', description: 'Single-origin, brewed by hand. Ask for today’s beans', price: 280, tags: ['VG', 'GF'] },
    { name: 'Cold brew tonic', description: '18-hour cold brew, tonic, orange peel', price: 270, tags: ['VG', 'GF'], signature: true },
    { name: 'South Indian filter coffee', description: 'Decoction, frothed milk, served in a davara', price: 160, tags: ['V', 'GF'] },
  ]},
  { key: 'not-coffee', title: 'Not coffee', image: 'menu-matcha.jpg', items: [
    { name: 'Ceremonial matcha latte', description: 'Whisked matcha, oat milk', price: 290, tags: ['VG', 'GF'] },
    { name: 'Masala chai', description: 'Slow-brewed with fresh ginger and cardamom', price: 150, tags: ['V', 'GF'] },
    { name: 'Velvet hot chocolate', description: '70% dark chocolate, sea salt', price: 260, tags: ['V', 'GF'] },
  ]},
  { key: 'bakery', title: 'Fresh from the oven', image: 'menu-bakery.jpg', items: [
    { name: 'Butter croissant', description: 'Laminated in-house, baked every morning', price: 180, tags: ['V'] },
    { name: 'Cardamom bun', description: 'Swedish-style knot, cardamom sugar', price: 190, tags: ['V'], signature: true },
    { name: 'Banana walnut loaf', description: 'With salted butter', price: 170, tags: ['V'] },
    { name: 'Almond & orange cake', description: 'Flourless, moist, gently spiced', price: 220, tags: ['V', 'GF'] },
  ]},
  { key: 'brunch', title: 'Brunch', image: 'menu-brunch.jpg', items: [
    { name: 'Sourdough, avocado & dukkah', description: 'Lime, chilli, soft-boiled egg optional', price: 420, tags: ['V'] },
    { name: 'Akuri on toast', description: 'Parsi-style spiced scrambled eggs, sourdough', price: 380 },
    { name: 'Velvet granola bowl', description: 'House granola, yoghurt, seasonal fruit, honey', price: 360, tags: ['V'] },
    { name: 'Mushroom & thyme toast', description: 'Garlic, ricotta, herb oil', price: 410, tags: ['V'], signature: true },
  ]},
];
export const menuNote = 'Sample menu for this concept site. Prices are illustrative and exclude taxes. V vegetarian · VG vegan · GF gluten-free. Oat and almond milk available.';

export const beans = {
  eyebrow: 'Our beans',
  title: ['Grown in India.', 'Brewed with care.'],
  body: 'Our coffee rotates through India’s growing regions, roasted in small batches and served within weeks of roasting.',
  regions: [
    { name: 'Chikmagalur', state: 'Karnataka', notes: 'Chocolate, almond, round body' },
    { name: 'Coorg', state: 'Karnataka', notes: 'Spice, molasses, bold finish' },
    { name: 'Araku Valley', state: 'Andhra Pradesh', notes: 'Citrus, jaggery, bright' },
    { name: 'Nilgiris', state: 'Tamil Nadu', notes: 'Stone fruit, floral, light' },
  ],
  note: 'Tasting notes are illustrative.',
  image: 'beans.jpg',
};

// Brew-ratio calculator: water = coffee × ratio
export const brewCalc = {
  defaultGrams: 20, ratios: [15, 16, 17], defaultRatio: 16, minGrams: 10, maxGrams: 60,
  brewTime: { 15: '2:45', 16: '3:00', 17: '3:15' } as Record<number, string>, // PLACEHOLDER: illustrative pour-over times, minutes:seconds
};

export const space = {
  title: ['Your seat', 'is waiting.'],
  body: 'Settle in for a catch-up, bring your laptop for a change of scene, or simply enjoy a quiet moment with something lovely in your cup.',
  amenities: ['Fast Wi-Fi', 'Plug points at most tables', 'Quiet hours 8–11 AM on weekdays', 'Pet-friendly terrace', 'Step-free entrance'],
  images: ['space-seating.jpg', 'space-barista.jpg'],
};

export const workshops = [
  { title: 'Latte art basics', when: 'Monthly · Saturday morning', length: '2 hours', seats: 8, price: 1800, image: 'workshop-latte-art.jpg' },
  { title: 'Brewing at home', when: 'Monthly · Sunday afternoon', length: '90 minutes', seats: 10, price: 1500, image: 'workshop-pour-over.jpg' },
  { title: 'Cupping session', when: 'First Friday evening', length: '1 hour', seats: 12, price: 900, image: 'workshop-cupping.jpg' },
]; // illustrative

export const reviews = [
  { quote: 'My favourite place to work on a weekday morning. Great coffee, no one rushes you.', name: 'Illustrative guest', role: 'Regular' },
  { quote: 'The cardamom bun alone is worth the trip across town.', name: 'Illustrative guest', role: 'Weekend brunch' },
  { quote: 'Did the latte art workshop with my sister. Hilarious, and we learned a lot.', name: 'Illustrative guest', role: 'Workshop' },
]; // illustrative, not real reviews

export const faqs = [
  { q: 'Can I work from the café?', a: 'Yes. We have Wi-Fi and plug points, and quiet hours on weekday mornings. On busy weekend afternoons we may ask laptop users to share tables.' },
  { q: 'Do you have plant-based milk?', a: 'Oat and almond milk are available for every drink.' },
  { q: 'Are pets allowed?', a: 'Well-behaved pets are welcome on the terrace.' },
  { q: 'Do you take reservations?', a: 'Yes, for groups and the terrace. Walk-ins are always welcome.' },
  { q: 'Can I buy your beans?', a: 'Yes, ask at the counter. We can grind them for your brewer.' },
];

export const reservation = {
  maxGuests: 12,
  maxDaysAhead: 60, // decision: bookings open up to 60 days ahead (DECISIONS.md)
  seating: ['Indoors', 'Terrace', 'No preference'],
  times: ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '15:00', '17:00', '19:00', '20:00'],
  maxNoteLength: 300,
};

export const reserveCopy = {
  title: ['Save a table', 'for slow hours.'],
  body: 'Pick a date, a time and a seat. Your request goes to the café on WhatsApp, and we confirm there.',
  notice: 'Concept site: this form does not make a real booking. Nothing is sent to a café.',
  whatsappLabel: 'Prefer WhatsApp? Message us directly',
};

export const workshopCopy = { note: 'Workshop dates, prices and seats are illustrative.' };

export const visitCopy = {
  title: ['Find us', 'on the quiet side.'],
  addressLabel: 'Address',
  hoursLabel: 'Hours',
  kitchenLabel: 'Kitchen',
  hoursRows: [
    { day: 'Every day', time: '8 AM – 10 PM' }, // PLACEHOLDER: illustrative opening hours
    { day: 'Brunch', time: 'Until 4 PM' }, // PLACEHOLDER
  ],
  contactLabel: 'Get in touch',
  directions: 'Get directions',
  instagramLabel: 'Instagram', // PLACEHOLDER: the handle is not real until contact.instagram is set
  note: 'Address, phone, email and hours are illustrative.',
};

export const footerCopy = {
  wordmark: 'The Velvet Brew',
  backToTop: 'Back to top',
  credit: 'Website by Smanv Info Tech',
  photos: 'Photos: Unsplash (Unsplash Licence).', // PLACEHOLDER: per-photo photographer credits not yet verified (PLACEHOLDERS.md)
};

export const faqCopy = { title: ['Questions,', 'answered simply.'] };
