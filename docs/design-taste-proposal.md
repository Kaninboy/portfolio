# Design taste proposal: Glass Aurora polish

Status: **proposal, not implemented.** Drafted 2026-11-29 against `main` @ `94a5dce` (after PR #7,
liquid light glass). Based on reading the code only; no rendered audit was run (the cloud session
had no browser or Impeccable skill). Rules behind it: `.claude/skills/taste/SKILL.md` (tasteskill
2.5.1 adapted to this project; New's calls in `CLAUDE.md` / `AGENTS.md` win).

## What was adopted from tasteskill and what wasn't

The full tasteskill was **not** installed. It conflicts with project decisions (bans Inter,
violet, glass, scroll reveal and carousels; rewrites copy) and ships a Stop hook that runs headless
Chrome on every agent stop. The project skill keeps its type, one-system, motion-token,
hover/press/focus, edge and performance rules, plus glass-specific notes.

## Recommendations, by value

### 1. Buttons don't answer the pointer well — `src/app/globals.css`
- `.glass-pill` / `.glass-round` hover only changes the fill; no press state anywhere.
- `.btn-solid` hover lifts 2px with a `--glow` halo; tasteskill: step 1px, no glow.
- Proposed: hover = 1px up (+ fill/lens step already there), press = 1px below rest + `scale(.985)`,
  150ms in / 120ms out / 90ms press, `cubic-bezier(.2,.8,.2,1)`.
- Wrap hover rules in `@media (hover: hover) and (pointer: fine)` so taps don't leave a stuck
  hover on phones.

### 2. Long text is set in `muted` — `Bullets.tsx`, `Projects.tsx`, `About.tsx`
All bullets and About body copy use `text-muted` (#a9a9b3 dark) over glass, which reads faded.
Move running text to `text-soft`; keep `muted` / `dim` for dates, labels and meta. Biggest
readability win; recheck contrast in both themes.

### 3. Type hierarchy is inconsistent — `Hero.tsx`, `Section.tsx` and others
- Hero uses `font-bold` (700) while section titles are 400 with tight tracking. Restyle the hero
  to 500 with tighter tracking and size carrying the weight (content stays as New fixed it).
- "Hello!" (`text-6xl`) is larger than the h1 name (`text-4xl`): hierarchy is inverted. Consider
  making the name the visual lead.
- 12.5px text in section indices, project periods, footer, contact label → minimum 13px.

### 4. Radius scale isn't a system
Currently 12 / 16 / 24 / 28 / 36 px mixed (`rounded-xl`, `rounded-2xl`, `rounded-3xl`,
`rounded-[28px]`, `rounded-[36px]`). Collapse to three steps, e.g. 16 controls · 24 cards ·
32 contact card, with inner = outer − padding where nested.

### 5. Three boxes deep in Experience — `ProjectTabs.tsx`
Glass card → tablist with border + `bg-glass-chip` → selected tab with border. Drop the tablist's
border/fill (or the tab's border) so it's two levels.

### 6. Dark-mode glass edge
Light mode now has the `--rim` / `--rim-lens` liquid edge (PR #7). Dark mode still uses the
mock's plain 1px hairline. Option: a subtle dark-theme rim (white 18% → 4% gradient top-left to
bottom-right) using the same `::before` mechanism, with a lower border alpha. Needs New's OK,
since CLAUDE.md says dark keeps the mock's values.

### 7. Scroll reveal (pushback, New decides)
Every block fades in with `translateY(28px)` and `filter: blur(6px)` over 0.9s. Animating `filter`
on elements that also have `backdrop-filter` is GPU-heavy (worse on phones), and revealing every
card reads as template. Proposal: keep `data-reveal`, drop the blur, shorten to ~12px / 600ms,
reveal section-level blocks rather than each row, and give the hero a one-time load entrance
instead. If New prefers the current feel, leave it.

### 8. Overshoot easing (flag only)
Nav indicator and theme toggle use `cubic-bezier(.34,1.36,.5,1)` (overshoots). tasteskill bans
overshoot, but it's likely the intended "liquid" feel. No change unless New wants it.

## Suggested first batch

**1 + 2 + 3** on one branch: highest visual impact, lowest risk, no structural changes.

## Done means

Per `AGENTS.md`: `npm run build` + `npm run lint`, both themes at 320 / 390 / 768 / 1024 / 1440,
the mandatory Impeccable audit saved under `.impeccable/audits/`, and a real-phone scroll check
after any glass/blur change.
