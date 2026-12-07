# Charles Gragg — Brand & Visual System (Concept Draft by Brux)

## 1. Brand Positioning
- **Subject:** Charles W. Gragg, CEBS, REBC, RHU — Healthcare & Self-Funded Health Plan Keynote Speaker, Author & Strategist (45+ years).
- **Target Positioning:** $10K–$25K Executive Keynote Speaker for C-Suite (CEOs, CFOs, CHROs), HR Leaders, Benefit Advisors, Brokers, and TPAs.
- **Voice & Aesthetic:** Boardroom Editorial & Analytical Authority — flat architectural discipline inspired by BitcoinOS's dark monumental hero, paired with the restraint and legibility of `design-taste-frontend`. Zero "motivational coach" clichés, zero SaaS gradients, zero heavy drop shadows.

## 2. Color System — Boardroom Navy & Warm Brass
| Token | Hex | Role |
|---|---|---|
| `--navy-950` | `#08111C` | Preloader & deepest hero blend (matches pure black studio portrait seamlessly) |
| `--navy-900` | `#0B1623` | Hero canvas & closing section start ground |
| `--navy-800` | `#122338` | Dark elevated panels & hairline borders |
| `--forest-900` | `#0D2B24` | Closing GSAP chromatic shift destination (executive trust / healthcare stability) |
| `--paper-100` | `#F6F4EF` | Primary light editorial canvas |
| `--paper-200` | `#ECE8DF` | Secondary warm stone band / recessed surface |
| `--white` | `#FFFFFF` | Clean elevated editorial cards & primary dark-mode CTA fill |
| `--ink-900` | `#111827` | Primary light-mode typography |
| `--ink-600` | `#475569` | Secondary editorial copy |
| `--steel-700` | `#1E4E79` | Primary institutional accent on light surfaces |
| `--brass-500` | `#C69749` | Signature warm authority accent (hairlines, numerals, active indicators) |
| `--brass-400` | `#D4A853` | High-contrast highlight on dark grounds & GSAP closing keywords |

## 3. Typography — Editorial Monumental
- **Display & Statement Headlines:** `Instrument Serif` (regular & italic) — monumental, tight leading (`0.94–1.02`), boardroom gravitas.
- **Body & UI:** `Plus Jakarta Sans` (400, 500, 600, 700) — crisp modern readability and clean buttons.
- **Technical Micro-Labels & Tabular Data:** `IBM Plex Mono` (400, 500) — `[ 01 · EXECUTIVE PROFILE ]`, credentials, pricing figures, and roadmap phase indices.

## 4. Motion System
- **Preloader (`~1.15s`):** Monochrome Midnight Navy curtain with `CG` monogram + `CHARLES GRAGG` and a 1px Warm Brass progress rule; exits cleanly upward via `power4.inOut`.
- **Hero Entrance:** One-time restrained line reveal (`opacity` + `translateY`) immediately following the preloader.
- **Micro-interactions:** 2px hover lift on interactive cards, subtle 1.025 zoom inside image frames, clean button press states, side-dot scroll-spy indicator on desktop.
- **Signature Closing Moment (GSAP + ScrollTrigger):** Full-screen dark statement with scrubbed word-by-word highlight (`0.16 → 1.0`), smooth background chromatic transition (`#0B1623` → `#0D2B24` → `#09131E`), brass emphasis on key phrases, and `clip-path` mask reveal for `CHARLES GRAGG × BRUX` + CTA. Full `prefers-reduced-motion` static fallback.
