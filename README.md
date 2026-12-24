# Anant Chand — portfolio

Static site. No build step, no dependencies. Open `index.html` or serve the folder:

```bash
python3 -m http.server 8000   # then visit http://localhost:8000
```

Deploy by dragging the folder to Netlify, or pushing to GitHub Pages / Vercel.

---

## 1. Site map

```
/                         Home — positioning, 3 featured case studies, AI teaser, contact
├── /work/
│   ├── pearl-conversational-ai.html   Lead case study
│   ├── dental-lead-gen.html           0 to 1 case study
│   ├── seo-answer-pages.html          Consolidation case study
│   ├── social-templates.html          Figma Buzz social template library
│   └── account-security.html          Pearl Account Dashboard (passkeys, SSO)
├── /ai.html              How I work with AI (not a case study)
├── /more-work.html       Account & security · Customer Care · Decathlon
└── /about.html           Bio, career path, education, contact
```

Every page links to: Work · How I work with AI · More work · About.
Case studies link to each other through a prev/next pager.

### Wireframe — Home

```
┌──────────────────────────────────────────────┐
│ Anant Chand            Work  AI  More  About │  sticky, 60px
├──────────────────────────────────────────────┤
│ ● PD II at Pearl · open to Senior roles      │
│                                              │
│ I design AI experiences people are           │  H1, ~4.5rem desktop
│ willing to trust.                            │
│                                              │
│ Positioning line (44ch)                      │
│ Two-sentence intro (52ch)                    │
│                                              │
│ [ See the work ]  [ Download resume ]        │
├──────────────────────────────────────────────┤
│ SELECTED WORK                                │
│ ┌────────────────────┬───────────────────┐   │
│ │ 01 — Pearl         │                   │   │  2-col ≥60em
│ │ Title (link)       │   visual 16:10    │   │  stacked below,
│ │ One-line outcome   │                   │   │  visual first
│ │ Role · Area · Year │                   │   │
│ └────────────────────┴───────────────────┘   │
│   … ×3, separated by hairline rules          │
├──────────────────────────────────────────────┤
│ ┌── tinted panel ────────────────────────┐   │
│ │ HOW I WORK WITH AI  │ paragraph + link │   │
│ └─────────────────────┴──────────────────┘   │
├──────────────────────────────────────────────┤
│ ┌── tinted panel: Contact ───────────────┐   │
│ │ [email] [LinkedIn] [Resume PDF]        │   │
│ └────────────────────────────────────────┘   │
└──────────────────────────────────────────────┘
```

### Wireframe — case study

```
┌──────────────────────────────────────────────┐
│ CASE STUDY — PEARL                           │
│ Title (20ch max)                             │
│ One-line outcome (46ch)                      │
│ ──────────────────────────────────────────── │
│ MY ROLE | TEAM | TIMELINE | PLATFORM         │  dl.facts, auto-fit
│ ──────────────────────────────────────────── │
│ ▌The short version          ← for skimmers   │  accent left rule
│ ▌• 5 bullets, outcome last                   │
│                                              │
│ [ hero visual 2:1 ]                          │
├──────────────────────────────────────────────┤
│ Context          prose column, max 38rem     │
│   ┌ Key insight ─────────────┐               │  one per section
│   └──────────────────────────┘               │
├─ Problem ─ My role ─ Approach ───────────────┤
│   decisions grid (2-col ≥52em)               │
│   Decision + Trade-off per item              │
│   before/after compare (2-col ≥52em)         │
├─ What I built ─ Results ─ What I'd do next ──┤
│ ← previous case study      next case study → │
└──────────────────────────────────────────────┘
```

---

## 2. Visual direction

**Feel:** deep space, calm and editorial. Dark by design, not by system preference —
the galaxy is the identity. Hairline rules instead of boxes, generous vertical rhythm,
one warm accent used sparingly so it still means something.

**The idea:** the first fold is the universe I work in. A slow orbit, a sparse star
field, a single point travelling the ring, and two labels caught in it. Everything
else on the site keeps only a faint trace of it, so reading stays easy.

### Colour

| Token | Value | Use |
|---|---|---|
| `--paper` | `#0A0B0E` | page |
| `--paper-sunk` | `#121419` | panels |
| `--ink` | `#F3F2EF` | body, headings — 17.2:1 |
| `--ink-2` | `#B9BDC6` | secondary — 9.4:1 |
| `--ink-3` | `#8B919C` | meta — 5.4:1 |
| `--accent` | `#FF9068` | links, marks — 8.6:1 |
| `--accent-deep` | `#FFB69A` | hover |
| `--focus` | `#9DBBFF` | focus ring |
| `--aurora` | `#7BE3A3` | galaxy only |
| `--amber` | `#E7D27C` | galaxy only |

All text pairs clear WCAG 2.1 AA; `--ink` and `--ink-2` clear AAA. The two galaxy
colours never carry text on the page body — only inside the orbit chips, where they
sit behind near-black type.

### Type

Inter, falling back to the system UI stack. Fluid 1.25 scale with `clamp()`:

`--t-xs` .81rem · `--t-sm` .94rem · `--t-base` 1.06rem · `--t-md` 1.13→1.31 ·
`--t-lg` 1.38→1.75 · `--t-xl` 1.75→2.5 · `--t-2xl` 2.13→3.5 · `--t-3xl` 2.5→4.5rem

Headings 600 weight, `-0.021em` tracking, 1.12 line-height, `text-wrap: balance`.
Body 1.6 line-height, prose capped at 38rem (~70ch).

To self-host Inter: drop the woff2 files in `assets/fonts/` and add an `@font-face`
block at the top of `style.css` with `font-display: swap`. Until then the system
stack renders instantly with zero network cost.

### Space

4px base: `--s-1` 4px → `--s-10` 128px. Sections 64px mobile / 96px desktop.
Page max-width 72rem; wide variant 84rem.

### Components

`.btn` / `.btn--primary` · `.card` (featured case study) · `.shot` (image frame with
built-in "image needed" placeholder) · `.facts` (case study header dl) · `.summary`
(skimmer block) · `.insight` (one key insight per section) · `.decisions`
(decision + trade-off grid) · `.compare` (before/after) · `.steps` (numbered process)
· `.timeline` (About) · `.tbd` (unconfirmed facts — deliberately visible)

### Motion

Slow enough that you notice it only if you stay. Transform and opacity only, so it
stays off the main thread.

| What | Duration |
|---|---|
| Outer orbit ring | 220s, one direction |
| Inner orbit ring | 150s, counter-rotating |
| Point travelling the ring | 54s |
| Star twinkle | 4–11s, randomised per star |
| Orbit chips drifting | 14s |
| Card and button hover lift | 350ms / 250ms |
| `.reveal` fade-and-rise on scroll | 500ms |

Everything above is disabled under `prefers-reduced-motion: reduce`, including the
SVG motion path, which is removed rather than paused.

The star field is generated in `main.js` — change `COUNT` to make it denser. With JS
off you lose the stars and the reveals; the orbit, the chips and all content remain.

---

## 3. Build status

| Page | State |
|---|---|
| Home | Complete |
| Pearl conversational AI | Complete |
| About | Complete |
| How I work with AI | Complete |
| Dental lead generation | Complete |
| SEO answer pages | Complete |
| More work | Complete |

All images are placeholders — styled frames stating what belongs there. Swap each
`<div class="shot__frame">…</div>` for:

```html
<div class="shot__frame">
  <img src="../assets/img/pearl-hero.webp"
       alt="Describe what the screen shows and why it matters."
       width="1600" height="800" loading="lazy" decoding="async">
</div>
```

Keep `loading="lazy"` on everything except the first image on a page.

**Accessibility built in:** skip link, semantic landmarks and heading order, visible
3px focus ring, `aria-current` on the active nav item, AA contrast throughout,
reduced-motion support, and a layout that works from 320px up.

---

## 4. Assets you need to provide

### Everywhere
- [ ] `assets/docs/anant-chand-resume.pdf`
- [ ] Real email address (replace `hello@example.com`, 6 places)
- [ ] LinkedIn URL (replace the placeholder `href`, 3 places)
- [ ] Real domain in each `<link rel="canonical">` and `og:url`
- [ ] `assets/img/og-image.png` — 1200×630, name + positioning line

### Home
- [x] Pearl card visual — **done.** The chat entry point is rebuilt in CSS (`.mock`),
      not a screenshot, so it stays sharp at any size and costs no bytes. Reused as the
      Pearl case study hero. Edit the text directly in the markup.
- [x] Dental card visual — **done.** The landing page hero rebuilt in CSS
      (`.mock--dental`). Reused as the dental case study hero.
- [ ] 1 case study card visual, 16:10, ~1200×750 WebP
  - SEO: before/after of the answer page

**Live prototypes linked from the case studies:**
`pearl-bot-redesign.azurewebsites.net` · `ja-dental-concept-a.azurewebsites.net`
Check both still load before you send the site to anyone — a dead prototype link is
worse than no link.

### Pearl case study
- [x] Hero — uses the same CSS mockup, plus a link to the live prototype
- [ ] Screenshots of the chat and payment states, if you want them alongside
- [ ] Annotated screenshot of the previous experience at 375px
- [ ] Direction A, 4:5 — chat anchored below the answer
- [ ] Direction B, 4:5 — persistent collapsed entry point
- [ ] Looping clip, 2:1 — voice input: tap → listen → transcribe → send
      (muted MP4 + WebM, under ~2MB, `autoplay loop muted playsinline`)
- [ ] `assets/img/og-pearl.png`
- [ ] **Confirmed role on the A/B-tested version** (two `.tbd` blocks)
- [ ] Project dates
- [ ] Conversion results — only if sourced and approved

### Dental case study
- [x] Hero — the live page shown inside a browser window, with the real hero photo
      (`assets/img/dental-hero.jpg`, pulled from the live site). The crop uses
      `object-position: 74%` because the dentist and patient sit on the right of
      the source image — re-tune that value if you swap the photo.
- [ ] Guided quiz, 4:5 — three steps
- [ ] Single-page form, 4:5
- [ ] Looping clip of the live flow
- [ ] `assets/img/og-dental.png`
- [ ] Project dates and the test result

### SEO answer pages
- [ ] Hero, 2:1 — consolidated page, desktop and mobile
- [ ] Before: legacy variants · After: consolidated design
- [ ] Component set: expert profile states, related-question variants
- [ ] `assets/img/og-seo.png`
- [ ] Confirm the 2023–2025 timeline
- [ ] Conversion and traffic figures — only if sourced

### How I work with AI
- [ ] Workshop artefacts, 2:1 — sketches, Figma frame, deployed page on a phone

### Account and security case study (`work/account-security.html`)
- [x] Rewritten from the Account Dashboard deck (Dec 2026). Own styles in
      `assets/css/account-dashboard.css`; screens in `assets/img/account-dashboard/`.
- [x] Home card + More work card use `account-dashboard/cover.webp`
- [x] Cover uses MacBook Pro, iPad and iPhone 16 Pro mockups (tablet screen is a recreation)
- [ ] Adoption or support-ticket figures, only if sourced

### More work
- [ ] Chat-first Help Center (Germany)
- [ ] Decathlon drive-through journey
- [ ] Years for all three

### About
- [ ] Portrait, 4:5
- [ ] Career path: company, years and one line each for UX role, founder, visual design
- [ ] M.Des specialism and years

### Before publishing
Blur or replace real customer data, internal tool names, partner names and any
unapproved experiment numbers in every screenshot.

## Performance setup (Dec 2026)

- **Images:** every picture has a WebP and, where it saves space, an AVIF copy (`name.avif`).
  Big images also have an 800px version (`name-800.webp` / `name-800.avif`) for phones.
  Pages use `<picture>`, so browsers pick the lightest file they support.
  When you add a new image, a plain `<img src="....webp">` still works; the AVIF copy is optional.
- **Minifying happens on Vercel, not in your files.** `vercel.json` tells Vercel to run
  `npm run build` (`build.mjs`), which copies the site into `dist/` and minifies HTML, CSS and JS.
  Your files stay readable, so you (or Claude) can keep editing them normally.
- **Caching:** `vercel.json` sets caching for `/assets` (1 day, refreshed in the background).
  When you change a CSS or JS file, bump the `?v=` number in the HTML so visitors get the new file.
- **Faster page changes:** links are fetched when you hover or touch them, and Chrome prerenders
  them (`speculationrules`). Supported browsers fade smoothly between pages.
- To preview locally exactly what Vercel serves: `npm install`, then `npm run build`, then open `dist/`.
