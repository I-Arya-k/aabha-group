# Design System — Shangri-La Globe Travels Website

## 1. Design Direction

Warm, editorial travel-brand look — closer to a boutique tour operator or
travel magazine than a generic corporate template. Deep forest green +
teal paired with a marigold/gold accent, serif display type for headlines
against clean sans-serif body copy. Photography (Himalayan/heritage
imagery) is meant to carry a lot of the visual weight, with UI elements
(cards, badges) kept translucent/dark-glass over photos rather than
opaque, so the imagery stays visible.

## 2. Color Tokens

Defined once in `css/base.css` as CSS custom properties — **always use
these variables, never hardcode hex values**, so a future palette change
only requires editing one place.

| Token | Value | Used for |
|---|---|---|
| `--bg` | `#FFFFFF` | Page background |
| `--bg-soft` | `#F5F5F3` | Section backgrounds needing subtle separation (e.g. "Why" section) |
| `--card` | `#FFFFFF` | Card backgrounds |
| `--card-tint` | `#F4F6F0` | Secondary card tint |
| `--ink` | `#22301F` | Primary body text |
| `--ink-strong` | `#16321F` | Headings |
| `--navy` | `#5E7460` | Secondary text/accents (muted green, despite the name) |
| `--muted` | `#5B6B58` | Supporting/label text |
| `--muted-soft` | `#8A9686` | Lightest supporting text |
| `--teal` | `#2F7A6B` | Accent (links, icons) |
| `--teal-deep` | `#1F5A4E` | Stat numbers, strong accents |
| `--marigold` | `#D9962F` | Primary CTA/button color |
| `--marigold-deep` | `#B87A22` | Button hover, "+"/"%" suffix accents |
| `--marigold-tint` | `#F6E3BE` | Light gold highlight (e.g. hero "Extraordinary" emphasis word) |
| `--line` | `rgba(29,58,52,0.12)` | Hairline borders/dividers |
| `--line-strong` | `rgba(29,58,52,0.22)` | More visible borders |
| `--shadow` | `0 24px 60px -24px rgba(29,58,52,0.28)` | Standard card elevation |

## 3. Typography

Loaded from Google Fonts in `index.php`'s `<head>` (and equivalent
`<head>` blocks on other pages):

| Token | Font | Role |
|---|---|---|
| `--display` | `'Fraunces', serif` | Headlines (h1/h2), editorial/high-contrast serif |
| `--body` | `'Public Sans', sans-serif` | Body copy, UI text |
| `--mono` | `'IBM Plex Mono', monospace` | Eyebrows/labels (e.g. "FOUNDED 2017 · KATHMANDU, NEPAL"), letter-spaced uppercase micro-labels |

Headline sizing uses `clamp()` for fluid scaling rather than fixed
breakpoints, e.g. the hero `h1`:
```css
font-size: clamp(32px, 5.2vw, 60px);
```

## 4. Layout Conventions

- **`.wrap`** — the standard content container, `max-width:1200px;
  margin:0 auto; padding:0 32px`. Used on every section for consistent
  side margins.
- **Cards** — white background, `border-radius` in the 14–20px range,
  `--shadow` for elevation, `1px solid var(--line)` border. This applies
  to package cards, "Why" feature cards, and the stat band.
- **Hero-specific "dark glass" pattern** — elements sitting on top of the
  hero photo/video (highlight badges, stat band) use a translucent dark
  background rather than a fully opaque card, so the photo stays
  partially visible through them:
  ```css
  background: rgba(20,38,32,0.55);
  backdrop-filter: blur(10px);
  ```
  (Note: the hero stat band was later reverted to an **opaque white**
  card per an explicit design decision — see `phases.md` — while the
  highlight badges above it kept the dark-glass treatment. These two
  elements are intentionally styled differently now.)

## 5. Hero Section Design Rules

These evolved through several rounds of feedback — documenting the
*current, final* state:

- **Full viewport height:** `min-height: 100vh` (with `dvh` fallback for
  mobile browser chrome), later increased further to `112vh` so the
  image/video visibly extends past the first screen.
- **Content vertical position:** not perfectly centered — nudged down
  from the vertical center via `margin-top` on `.hero-inner` (currently
  `8vh`), tuned iteratively against real screenshots until the full
  content block (headline → badges → stat band) fit within the visible
  viewport without the stat band getting cut off.
- **Background fade:** a bottom-to-top-readable overlay
  (`.hero-bg::after`) — darkest near the top (for the eyebrow/headline),
  lightening through the middle, and only turning solid white right at
  the very bottom edge (~100%) to blend into the next section. Earlier
  iterations faded to white starting at 40–92%, which was corrected
  because it washed out too much of the image.
- **No CTA button in the hero itself** — "Explore Tours" was
  deliberately removed from the hero; "Plan Your Trip" lives in the
  navbar instead (see §6).

## 6. Navigation Design

- Desktop nav: flat text links, active page indicated via a `navClass()`
  helper that compares `$activeNav` to each link's key
- A single primary-colored **pill button** (`.btn.btn-primary`) sits at
  the far right of the desktop nav — currently "Plan Your Trip" — kept in
  a dedicated `.nav-cta` wrapper that's hidden on mobile (mobile has its
  own full-width version of the same button inside the slide-out menu)
- Mobile nav mirrors desktop's link set exactly (kept in sync
  deliberately — when nav items change, both `.navlinks` and
  `.mobile-navlinks` blocks in `partials/header.php` must be updated
  together)

## 7. Iconography

Inline SVG sprite (`<symbol>` defs, referenced via `<use href="#a-ic-...">`)
rather than an icon font or external icon library — keeps icons themeable
via `currentColor`/CSS variables and avoids an extra network request.

## 8. Responsive Behavior

- Grid-based sections (`.why-grid`, `.stat-row`, package grids) collapse
  from 3–4 columns down to 2, then 1, via `@media(max-width: ...)`
  breakpoints defined per-component in each page's CSS file
- No CSS framework (no Bootstrap/Tailwind) — all responsive rules are
  hand-written per component
