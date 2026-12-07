# Sameer Steels: Brand & Design System

Open `brand/index.html` in a browser, or visit `/brand/` on the site, for the full visual guide. The page is marked `noindex`.

## Logo
- **Primary: A · Linked SS** (`logos/a-linked-ss.svg`). Two interlocking S shapes, like two strands of wire.
- **Secondary seal: D · Steel Badge** (`logos/d-steel-badge.svg`), for coil tags, bag prints and stamps.
- Alternatives: B · Wire Coil, C · Twin Strand.
- Wordmark: "SAMEER STEELS" in Montserrat ExtraBold, uppercase, letter-spacing +4%. "STEELS" is in Wire Green.
- Clear space = the height of one S stroke. Minimum size: 16 px (screen) or 8 mm (print).

## Colour
| Role | Name | Hex |
|---|---|---|
| Brand | Wire Green 500 | `#6AA036` |
| Brand text/buttons | Green 700 | `#4F7D29` |
| Text | Charcoal (Steel 800) | `#1F2937` |
| Secondary text | Steel 600 | `#4B5563` |
| Borders | Steel 200 | `#E5E7EB` |
| Dark sections | Steel 900 | `#111827` |
| CCMS accent | Copper 500 | `#B8733D` |

Proportion: about 60% white, 25% steel, 12% green and 3% copper. Green 500 on white is only 3.1:1, so use it for large text and icons only. Use Green 700 for small text and buttons.

## Typography
- Montserrat 800: wordmark only
- Poppins 600/700: headings, buttons, kickers
- Inter 400/500: body text, specs, tables

## Tokens
`brand/tokens.css` defines every token as a `--ss-*` CSS variable. The live site's `styles/style.css` uses the same core values.
