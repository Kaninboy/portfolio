---
name: taste
description: >-
  Design-taste rules for this portfolio's Glass Aurora UI, adapted from tasteskill 2.5.1
  (github.com/Leonxlnx/taste-skill, MIT, commit 952435f). Use when restyling, polishing or
  reviewing any visual part of the site: type scale, spacing, radius, hover/press/focus motion,
  glass surfaces, alignment and image/perf budgets. Only the parts of tasteskill that fit a
  personal portfolio are kept; project rules in CLAUDE.md/AGENTS.md always win.
---

# Taste (adapted for the Glass Aurora portfolio)

A trimmed, project-specific take on tasteskill. Its dealers, palettes, stock photographs, copy
rewriting, finish gate, Stop hook and headless-Chrome scripts are **not** used here.

## 0. What wins

1. `CLAUDE.md` / `AGENTS.md` (New's calls, content source of truth, publishing rules).
2. This file.
3. General taste.

### tasteskill rules deliberately NOT adopted (New's choices override them)

| tasteskill says | This project keeps |
|---|---|
| Never Inter; dealt font pairing | **Inter only** |
| Never violet; dealt palette | **Blue/violet aurora** (hues 262-300), intensity 1 |
| "Never glass" on cards | **Glass Aurora** glass classes and tokens |
| No scroll reveal anywhere | **`data-reveal`** fade-in (may be toned down, not removed, without New's OK) |
| No gliding nav pill | **Sliding `.nav-indicator`** |
| No carousels | **Certifications carousel** (scroll-snap, manual only) |
| Rewrite copy, h1 names the category | **Copy is fixed** in `src/data/profile.ts`, sourced from claude-note; hero content fixed |
| One section per screen, 12-col grid, dealt heroes | Current single-column `max-w-[1120px]` layout and the 3:4 pill portrait |
| Stand-in / stock photographs | Only New's own images |

## 1. Type

- Headings get their weight from **size and tight tracking, not bold**: display text 400-500,
  tracking -0.02em to -0.045em at 40px+. Avoid 700 on display sizes (restyling the hero is allowed;
  its words are not).
- One heading scale, each level ≥ 1.3× the next from 1024px (≥ 1.2× below).
- **Nothing under 13px.** Labels 13px, sentence or uppercase with ≤ 0.06em tracking.
- Running text (bullets, paragraphs) reads in near-ink (`text-soft` / `text-fg`), 16px, line-height
  1.6-1.7, ≤ 70ch. `muted` / `dim` are for labels, dates and meta only, never for long text.
- Weights in use: 400 and 500 (600 only for a tiny mark like the wordmark).

## 2. One system

- **One radius scale** (pick three steps and use only those, e.g. 16 controls · 24 cards ·
  32 the hero/contact card). Nested radii: inner = outer - padding.
- **One card style** (`.glass`), one strong variant (`.glass-strong`), one secondary button
  (`.glass-pill`), one primary (`.btn-solid`), one link look.
- **Two boxes deep at most:** card > content. A bordered/filled box inside a card inside a glass
  card is one too many — flatten the inner one (no border, or no fill).
- Colors only from theme tokens; check both themes for every change.

## 3. Motion (hover / press / focus)

Tokens: hover in **150ms**, out **120ms**, press **90ms**, panel open **200ms**, indicator travel
**240ms**. UI curve `cubic-bezier(.2,.8,.2,1)`; entrance curve `cubic-bezier(.22,1,.36,1)`.
Animate **transform, opacity and colors only** — never width/height/top/left/margin/padding, and
avoid animating `filter` on elements that also carry `backdrop-filter`.

| Part | Motion |
|---|---|
| Primary button | hover: step up 1px + fill shifts a tone; press: 1px below rest + `scale(.985)`. No glow halo. |
| Glass pill / icon button | hover: fill to the next glass step, border a step stronger, 1px up; press as above |
| Card with a link | lift 2px, border one step stronger, optional soft shadow on hover only |
| Card without a link | nothing |
| Image inside a link | zoom 1.02-1.03 inside `overflow:hidden`; frame never grows |
| Link | one underline style that draws left→right |
| Focus | 2px ring, 2px offset, in `--fg`; no transition; always visible over glass |

- Hover motion only under `@media (hover: hover) and (pointer: fine)`; touch gets press only.
- No tilt, magnetic buttons, cursor glow, shine sweeps, random blinking, auto-advancing anything.
- Overshoot/bounce curves are a tasteskill "never"; the existing nav indicator and theme-toggle
  overshoot is New's — flag it, don't silently change it.
- **Hero:** may enter once on load (~1.1s total, text rises 12-28px and fades; the photo settles
  from scale 1.03 → 1, never hidden), never again on scroll.
- **Scroll reveal** (kept by project rule): keep it subtle — short distance (≤ 16px), opacity +
  transform only, ≤ 600ms, on section-level blocks rather than every row; never hides content
  without JS or under reduced motion.
- `prefers-reduced-motion`: everything rests, nothing stays hidden, colors may still change.

## 4. Edges and layout

- One content width for nav, sections and footer; every block starts on the same left line.
- Centered text only for short blocks (hero on mobile, contact card); anything wider than half
  the container is left-aligned.
- No sideways scroll at any width (320-1440); the carousel scrolls inside itself only.
- Touch targets ≥ 44px tall outside running text, ≥ 8px apart.

## 5. Glass-specific taste (project addition)

- Glass needs color behind it: keep content cards over the aurora, keep the light theme's boosted
  `--au-a`.
- Sell the material with **light, not lines**: a 1px top specular highlight and a faint bottom
  rim beat a stronger border. Never a thick or dark outline on light glass.
- Light mode already does this (CLAUDE.md): a `--rim` gradient ring painted by `::before` over a
  transparent border, and the thicker `--lens-*` / `--rim-lens` treatment on buttons. Reuse those
  tokens; never add `overflow-hidden` to a glass surface (it clips the rim). Dark mode has no rim
  yet — that's the open opportunity.
- Layer depth by blur + fill step, not by more nesting.
- Cap `backdrop-filter` surfaces visible at once; prefer one glass layer per stack (don't put
  `.glass-pill` blur inside `.glass` blur when a plain fill would do).

## 6. Performance budget

- Images: `next/image` with real `width`/`height`, AVIF/WebP, ≤ 2× display width; hero eager,
  everything below the fold lazy. Hero image ≤ 400 KiB, others ≤ 250 KiB.
- ≤ 4 font files; no animation library; no WebGL.
- Layout shift < 0.1: reserve space for images and the nav.
- Re-check scrolling on a real phone after glass/blur changes (CLAUDE.md).

## 7. Finish

After any visual change still follow the mandatory design audit in `AGENTS.md` /
`docs/design-audit-workflow.md`, plus `npm run build` and `npm run lint`. This skill adds the
checklist above to that audit; it does not replace it.
