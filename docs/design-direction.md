# Design direction — The Velvet Brew

**Mood:** slow, tactile, cosy. The morning light in a good café.

## Tokens (see src/styles/global.css)
| Token | Hex | Use |
|---|---|---|
| milk | #faf7f2 | cards on oat |
| oat | #f4eee5 | page background |
| latte | #e6d9c9 | bands, chips |
| espresso | #29251f | text, dark sections |
| roast | #6b5d4f | secondary text |
| caramel | #d9b08c | accents on dark |
| caramel-dark | #8a5a33 | caramel text on light (AA) |
| sage | #8a9a7b | small accents (dietary tags, amenities) |

Type: **Newsreader** (display, italics) + **Figtree** (UI). Scale 14/16/20/28/44/72/112. Very rounded shapes (28px cards, 40px panels). Subtle film grain on dark sections (CSS noise or a tiny tiled PNG).

## What we take from getsync.si
| getsync pattern | Velvet Brew version |
|---|---|
| Floating glass pill nav | Oat glass pill with open/closed badge |
| Numbered eyebrows | Same, caramel dot |
| Word-by-word statement | "A place to pause" statement |
| Big rounded cards | Menu, region and workshop cards |
| Interactive mini-UI in cards | Brew-ratio calculator |
| Accordion FAQ + final CTA | "Good to know" FAQ, reservation form |

Not taken: monochrome palette, 3D object, copy, assets.

## Motion
Steam-like: slow rises (900ms), gentle parallax, tab highlight sliding with spring-free easing. Nothing bouncy.
