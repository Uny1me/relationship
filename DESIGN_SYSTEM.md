# Design System — "Paper & Ink"

A warm, hand-crafted, editorial design language inspired by the *Weekend Details* wedding
card: **black ink on warm cream paper**, an elegant spaced serif paired with flowing
script and clean letter-spaced sans, framed by a **hand-drawn wavy border** and playful
single-line doodles. The feeling is romantic, personal, and a little whimsical — like a
handwritten keepsake.

> Use this as the single source of truth for colors, type, spacing, and components across
> the site (landing page, packing list, and everything we add later).

---

## 1. Principles

1. **Paper, not screen.** Everything sits on warm cream "paper." Avoid pure white and pure
   black; keep tones warm and soft.
2. **Ink is the accent.** The design is mostly monochrome — black ink does most of the
   work. Color is used sparingly and only to add warmth or signal state.
3. **Hand-made touches.** Wavy borders, doodle icons, and script type make it feel
   handwritten. Let lines wobble; perfection is not the goal.
4. **Type does the decorating.** Mix three voices — a spaced serif for titles, a script for
   flourishes, and a quiet letter-spaced sans for everything else.
5. **Room to breathe.** Generous margins, airy line-height, and lots of whitespace.

---

## 2. Color

Warm neutrals + ink, with one romantic accent used sparingly.

| Token | Hex | Role |
| --- | --- | --- |
| `--paper` | `#F4EEE2` | Primary background ("paper") |
| `--paper-raised` | `#FBF7EF` | Cards, panels, raised surfaces |
| `--sand` | `#E8DCC7` | Subtle fills, dividers, hover states |
| `--taupe` | `#B8A78D` | Muted labels, hairline borders, captions |
| `--ink` | `#1F1B16` | Primary text, borders, doodles (warm near-black) |
| `--ink-soft` | `#4A443B` | Secondary text, meta |
| `--blush` | `#D19A8C` | Primary accent — hearts, checkmarks, links-hover |
| `--blush-deep` | `#B87264` | Accent pressed / stronger CTA |
| `--success` | `#8A9A7B` | "Packed / done" state on the checklist |

Guidelines:

- Default text is `--ink` on `--paper`. Never place `--ink` on `--blush` for long text.
- Use `--blush` only for small, meaningful moments (a heart, a checkmark, a hovered link),
  not large fills.
- Borders and the wavy frame are `--ink`, typically `1px`–`1.5px`.

```css
:root {
  --paper: #f4eee2;
  --paper-raised: #fbf7ef;
  --sand: #e8dcc7;
  --taupe: #b8a78d;
  --ink: #1f1b16;
  --ink-soft: #4a443b;
  --blush: #d19a8c;
  --blush-deep: #b87264;
  --success: #8a9a7b;
}
```

---

## 3. Typography

Three type voices. Load from Google Fonts:

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Dancing+Script:wght@500;600;700&family=Caveat:wght@500;600&family=Jost:wght@300;400;500&display=swap"
  rel="stylesheet"
/>
```

| Voice | Family | Use for |
| --- | --- | --- |
| **Display serif** | `Playfair Display` | Big titles ("WEEKEND"-style), page headings — uppercase, letter-spaced |
| **Script** | `Dancing Script` | Flourish words ("Details"), the site name, romantic emphasis |
| **Handwritten** | `Caveat` | Casual labels (day names, little notes), captions |
| **Sans (body/labels)** | `Jost` | Body copy, UI labels, times, addresses — light weight, wide tracking when uppercase |

```css
:root {
  --font-serif: "Playfair Display", Georgia, "Times New Roman", serif;
  --font-script: "Dancing Script", "Brush Script MT", cursive;
  --font-hand: "Caveat", "Comic Sans MS", cursive;
  --font-sans: "Jost", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
}
```

### Type scale (`rem`, 16px base)

| Token | Size | Line-height | Typical element |
| --- | --- | --- | --- |
| `display` | `clamp(2.75rem, 7vw, 4.5rem)` | 1.05 | Hero title (serif, uppercase, `letter-spacing: 0.14em`) |
| `script-xl` | `clamp(2.25rem, 6vw, 3.5rem)` | 1.0 | Script flourish under a title |
| `h1` | `2.5rem` | 1.15 | Section title |
| `h2` | `1.75rem` | 1.2 | Subsection |
| `h3` | `1.25rem` | 1.3 | Card / event title (sans, uppercase, `0.12em`) |
| `body` | `1rem` | 1.6 | Paragraphs |
| `label` | `0.75rem` | 1.4 | Uppercase labels, `letter-spacing: 0.16em` |
| `meta` | `0.8rem` | 1.4 | Times, addresses (sans, `--ink-soft`) |

### Usage patterns (from the reference card)

- **Hero pairing:** serif uppercase word on line 1, script word overlapping on line 2.

  ```html
  <h1 class="hero-title">
    <span class="serif-caps">WEEKEND</span>
    <span class="script">Details</span>
  </h1>
  ```

- **Caps text always gets tracking:** `text-transform: uppercase; letter-spacing: 0.12–0.18em;`
- **Body/label sans stays light:** `font-weight: 300–400`.

---

## 4. Spacing & layout

4px base unit; use the scale for margins, padding, and gaps.

| Token | px |
| --- | --- |
| `--space-1` | 4 |
| `--space-2` | 8 |
| `--space-3` | 12 |
| `--space-4` | 16 |
| `--space-6` | 24 |
| `--space-8` | 32 |
| `--space-12` | 48 |
| `--space-16` | 64 |
| `--space-24` | 96 |

- **Content width:** max `720px` for a single "card" feel; `960px` for wider layouts.
- **Page padding:** `--space-6` on mobile, `--space-12`+ on desktop.
- **Radius:** `--radius: 14px` for cards/inputs; the wavy border is the "frame," so keep
  inner radii soft and subtle.
- **Borders:** `1px` (`--taupe` hairlines) or `1.5px` (`--ink` structural lines).
- **Shadow (use sparingly):** `0 12px 30px rgba(60, 45, 30, 0.10)`.

---

## 5. Signature decorative elements

### Wavy border frame
The card's hallmark. Implement as an inline SVG stroke around a container so it scales
crisply. Draw a repeating sine/squiggle path in `--ink`, ~1.5px, with rounded caps. Inset
the content by `--space-8`. Keep the wobble gentle (amplitude ~6px, wavelength ~28px).

### Doodle icons
Single-line, hand-drawn, monochrome (`--ink`), ~1.5px stroke, rounded caps/joins. Motifs
that fit the theme: heart, suitcase, airplane, sun, map pin, coffee cup, camera. Keep them
small and incidental — decoration, not UI chrome.

### Timeline / list rail (optional)
A vertical `--ink` line with small doodle nodes, as on the card — reusable for itineraries.

---

## 6. Components

### Buttons

```css
.btn {
  font-family: var(--font-sans);
  text-transform: uppercase;
  letter-spacing: 0.16em;
  font-size: 0.8rem;
  font-weight: 500;
  padding: 0.8rem 1.6rem;
  border-radius: var(--radius);
  cursor: pointer;
  transition: transform 0.08s ease, background 0.15s, color 0.15s;
}
.btn--primary { background: var(--ink); color: var(--paper); border: 1.5px solid var(--ink); }
.btn--primary:hover { background: var(--blush-deep); border-color: var(--blush-deep); }
.btn--ghost { background: transparent; color: var(--ink); border: 1.5px solid var(--ink); }
.btn--ghost:hover { background: var(--sand); }
.btn:active { transform: translateY(1px); }
```

### Card / panel
`background: var(--paper-raised); border: 1px solid var(--taupe); border-radius: var(--radius);
padding: var(--space-8);`. Add the wavy SVG frame for hero/feature cards only.

### Links
`color: var(--ink); text-underline-offset: 3px; text-decoration-thickness: 1px;` — on hover,
`color: var(--blush-deep)`.

### Packing-list item (checklist — today's focus)
A row she can cross off. When checked: strike through, dim, and mark with a blush check.

```html
<label class="pack-item">
  <input type="checkbox" class="pack-item__box" />
  <span class="pack-item__check" aria-hidden="true">✓</span>
  <span class="pack-item__label">Passport</span>
</label>
```

```css
.pack-item {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-3) var(--space-4);
  border-bottom: 1px solid var(--sand);
  font-family: var(--font-sans);
  font-size: 1.05rem;
  color: var(--ink);
  cursor: pointer;
  transition: color 0.15s, opacity 0.15s;
}
.pack-item__box { position: absolute; opacity: 0; } /* visually hidden; custom check below */
.pack-item__check {
  display: grid;
  place-items: center;
  width: 1.4rem;
  height: 1.4rem;
  border: 1.5px solid var(--ink);
  border-radius: 6px;
  color: transparent;         /* checkmark hidden until checked */
  font-size: 0.9rem;
  transition: background 0.15s, color 0.15s, border-color 0.15s;
}
.pack-item__box:checked ~ .pack-item__check {
  background: var(--success);
  border-color: var(--success);
  color: var(--paper);
}
.pack-item__box:checked ~ .pack-item__label {
  text-decoration: line-through;
  color: var(--ink-soft);
  opacity: 0.6;
}
.pack-item__box:focus-visible ~ .pack-item__check {
  outline: 2px solid var(--blush);
  outline-offset: 2px;
}
```

Optional: a small "packed X of Y" progress line in `--font-hand` above the list.

---

## 7. Motion

Subtle and warm. `150ms` ease for color/hover, `80ms` for press (`translateY(1px)`).
A checked item can do a tiny scale pop on its checkmark (`transform: scale(1.05)` → `1`).
Respect `prefers-reduced-motion: reduce` by disabling non-essential transitions.

---

## 8. Accessibility

- Body text `--ink` on `--paper` / `--paper-raised` meets AA. Do **not** use `--taupe` or
  `--blush` for body text on `--paper` (insufficient contrast) — labels/decorative only.
- Every interactive element needs a visible focus ring (`--blush`, `2px`, offset `2px`).
- Checklist uses a real `<input type="checkbox">` (visually hidden) so it stays keyboard-
  and screen-reader-accessible; the custom box is decorative.
- Don't rely on strike-through alone to convey "packed" — the checkbox state carries it.

---

## 9. Quick-start CSS (`:root`)

Drop this into a global stylesheet to get tokens everywhere:

```css
:root {
  /* color */
  --paper: #f4eee2;
  --paper-raised: #fbf7ef;
  --sand: #e8dcc7;
  --taupe: #b8a78d;
  --ink: #1f1b16;
  --ink-soft: #4a443b;
  --blush: #d19a8c;
  --blush-deep: #b87264;
  --success: #8a9a7b;

  /* type */
  --font-serif: "Playfair Display", Georgia, serif;
  --font-script: "Dancing Script", cursive;
  --font-hand: "Caveat", cursive;
  --font-sans: "Jost", ui-sans-serif, system-ui, sans-serif;

  /* spacing */
  --space-1: 4px;  --space-2: 8px;  --space-3: 12px; --space-4: 16px;
  --space-6: 24px; --space-8: 32px; --space-12: 48px; --space-16: 64px; --space-24: 96px;

  /* shape */
  --radius: 14px;
  --shadow: 0 12px 30px rgba(60, 45, 30, 0.1);
}

body {
  margin: 0;
  background: var(--paper);
  color: var(--ink);
  font-family: var(--font-sans);
  font-weight: 300;
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}
```
