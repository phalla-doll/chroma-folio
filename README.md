# Chroma Folio — 10-Color Design System

An editorial showcase, accessibility workbench, and developer token studio for a curated **10-color, 100-shade (50–900)** design system sourced from [@volkanakielle](https://x.com/volkanakielle/status/2127090722142892328).

Built with **React 19**, **TypeScript**, **Vite**, and **Tailwind CSS v4**. This README is structured for both **human designers/engineers** and **AI coding agents** working in this repository.

---

## Table of Contents

- [Key Features](#key-features)
- [10-Color System Reference](#10-color-system-reference)
- [Quick Start](#quick-start)
- [Project Architecture](#project-architecture)
- [Accessibility & Color Math](#accessibility--color-math)
- [Keyboard Navigation Map](#keyboard-navigation-map)
- [Guide for AI Coding Agents](#guide-for-ai-coding-agents)
- [Archival & OCR Notes](#archival--ocr-notes)

---

## Key Features

1. **Interactive Spectrum Hero (`SpectrumHero`)**
   - Full-width 10-band chromatic spectrum with live hover/focus readout, 10-step mini shade preview, quick copy, and direct focus-handoff to any specimen card.
2. **Chromatic Scales Gallery (`ColorCard` & `CompactMatrix`)**
   - **Specimen Cards View**: Inspect all 10 shades (50–900) per family with live HEX, RGB, CSS Color 4 OKLCH, CSS custom property (`--family-step`), one-click copy in your chosen format (`HEX`, `RGB`, `OKLCH`, `CSS Var`), and a live **WCAG 2.1 `AA` badge** testing the active shade against the `Paper` (`#F3F1EC`) canvas alongside Light (`#FFFFFF`) and Dark (`#1F1E1C`) contrast ratios.
   - **Compact 10×10 Matrix View**: Side-by-side overview of all 100 shades with live hover inspector bar and 2D keyboard grid navigation.
   - **Role Filtering**: Filter by `All (10)`, `Neutrals (4)`, or `Semantic (6)`.
3. **Metallic Gradients Showcase (`MetallicShowcase` & `metallics.ts`)**
   - Ten 4-stop specular metal gradients (`0%`, `33%`, `67%`, `100%`) spanning Industrial alloys (`Graphite`, `Titanium`, `Aluminum`, `Steel`, `Silver`) and Precious warm metals (`Platinum`, `Gold`, `Brass`, `Bronze`, `Copper`).
   - Live `135° / 90° / 180°` angle switching, one-click CSS `linear-gradient(...)` copying, keyboard-navigable stops, OKLCH readouts, and WCAG Paper `AA` indicators.
4. **Atmospheric Sky Gradients Showcase (`SkyShowcase` & `skies.ts`)**
   - Ten 4-stop sky gradient palettes tracing a 24-hour solar arc from `Astronomical Dawn (04:58)` through `High Noon (12:04)` to `Midnight (23:30)`.
   - Interactive 10-band solar timeline strip, solar phase filtering (`Dawn`, `Day`, `Dusk & Night`), live `180° / 135° / 90°` angle switching, keyboard-navigable Zenith-to-Horizon stops, and one-click CSS gradient copying.
5. **Optical Color Blindness Simulator (`ColorVisionControls` & `colorVision.ts`)**
   - Sticky header **Vision** dropdown with overlapping 5-dot semantic previews for **Normal Vision**, **Deuteranopia** (M-cone absent), **Protanopia** (L-cone absent), **Tritanopia** (S-cone absent), and **Achromatopsia** (Rec. 709 luminance).
   - Uses linear-RGB `feColorMatrix` SVG filters (Machado et al., 2009 severity 1.0) applied cleanly to `<main>` while keeping the header, active simulation bar, and copy toast unfiltered.
   - Includes a sticky **Simulation Bar** with one-click mode switching, **Hold to Compare** (temporarily suspends simulation while held), and instant reset. Copied and exported tokens always preserve original hex values.
6. **WCAG 2.1 Contrast Lab (`ContrastLab`)**
   - Test any of the 100 shades as foreground ink or surface background with real-time relative luminance ratio calculation, AA/AAA Pass/Fail checklist, 6 one-click preset pairs, direct 50–900 shade scrubbers, and live **Simulated Contrast Ratio** reporting when a color vision simulation is active.
7. **Live Interface Specimen (`LivePreview`)**
   - Preview all 10 semantic roles in context across **Paper Light**, **Stone Warm**, and **Graphite Dark** themes—including interactive action buttons, 2×2 metric cards, semantic status notices (`Info`, `Success`, `Warning`, `Danger`), and a 10-role reference strip.
8. **Token Export Studio (`ExportStudio`)**
   - **Visual JSON Theme Preview Window** displaying the generated file with filename, schema badge, line count, byte size, full syntax highlighting, inline circular color/gradient swatches, and an interactive **JSON Structure Outline** sidebar that jumps directly to any section or color scale.
   - Dedicated **Download JSON Theme** dropdown offering both **Preview Structure** and **Download** for:
     - **Figma Tokens (W3C DTCG)** → `chroma-folio-figma-tokens.json` (`$metadata`, `global`, `semantic` aliases using `$value` / `$type`).
     - **Tailwind JSON Config** → `chroma-folio-tailwind-theme.json` (`theme.extend.colors` with semantic aliases and `DEFAULT` + `50`–`900` scales).
   - Supports **All 100 Shades**, **10 Core Roles**, **Metallics (10)**, and **Skies (10)** scopes across **Figma Tokens**, **Tailwind JSON**, **CSS Variables** (`:root`), **Tailwind CSS v4** (`@theme`), and **TypeScript** (`as const`).

---

## 10-Color System Reference

| # | Family | Role | Group | Anchor Token | Anchor HEX | RGB | OKLCH |
|---|--------|------|-------|--------------|------------|-----|-------|
| 01 | **Paper** | Canvas | Neutral | `--paper-50` | `#F3F1EC` | `243 241 236` | `95.8% 0.007 89` |
| 02 | **Stone** | Surface | Neutral | `--stone-200` | `#DAD6CD` | `218 214 205` | `87.7% 0.013 87` |
| 03 | **Slate** | Muted | Neutral | `--slate-600` | `#686F76` | `107 111 118` | `54.1% 0.012 262` |
| 04 | **Graphite** | Ink | Neutral | `--graphite-900` | `#1F1E1C` | `31 30 28` | `23.5% 0.004 85` |
| 05 | **Indigo** | Primary | Semantic | `--indigo-600` | `#3A4FD1` | `58 79 209` | `49.5% 0.200 270` |
| 06 | **Sky** | Info | Semantic | `--sky-500` | `#4C93C9` | `76 147 201` | `64.0% 0.108 244` |
| 07 | **Coral** | Accent | Semantic | `--coral-500` | `#E26648` | `226 102 75` | `65.7% 0.161 34` |
| 08 | **Amber** | Warning | Semantic | `--amber-400` | `#E0A23A` | `224 162 58` | `75.4% 0.137 76` |
| 09 | **Sage** | Success | Semantic | `--sage-500` | `#6E8A6A` | `110 138 106` | `60.3% 0.057 142` |
| 10 | **Crimson** | Danger | Semantic | `--crimson-600` | `#C23B38` | `194 59 59` | `55.1% 0.172 25` |

All 100 shade stops (`50` through `900`) are defined in `src/data/palette.ts` and mirrored as Tailwind v4 `@theme` variables in `src/index.css`.

---

## Quick Start

### Prerequisites
- Node.js 20+ (or Bun)

### Commands

```bash
# Install dependencies
npm install

# Start development server on http://localhost:3000
npm run dev

# Type-check with TypeScript (zero-emit lint check)
npm run lint

# Build production bundle
npm run build

# Preview production build locally
npm run preview
```

---

## Project Architecture

```text
.
├── index.html                          # HTML entry, Google Fonts (Fraunces, Plus Jakarta Sans, IBM Plex Mono), meta tags
├── metadata.json                       # App name & description metadata
├── package.json                        # Scripts & dependencies (React 19, Vite, Tailwind v4, Lucide icons)
├── vite.config.ts                      # Vite + @tailwindcss/vite configuration
├── tsconfig.json                       # Strict TypeScript compiler config
└── src/
    ├── main.tsx                        # React root mount
    ├── index.css                       # Tailwind v4 @import + @theme (100 color tokens & font variables)
    ├── App.tsx                         # Top-level state (filters, copy format, view mode, vision simulation, toast)
    ├── data/
    │   ├── palette.ts                  # Single source of truth: 100 core shades, OKLCH/WCAG math, token exporters
    │   ├── metallics.ts                # 10 four-stop metallic finishes (0% / 33% / 67% / 100%) & gradient exporters
    │   └── skies.ts                    # 10 atmospheric sky gradient palettes (04:58 → 23:30) & exporters
    ├── utils/
    │   └── colorVision.ts              # Linear-RGB CVD matrices (Machado 2009 / Rec. 709) & simulateHex()
    └── components/
        ├── Header.tsx                  # Sticky 3-zone editorial nav bar (brand, anchor links, Vision toggle + Export CTA)
        ├── ColorVisionControls.tsx     # SVG <filter> definitions, VisionModeToggle menu, VisionSimulationBar
        ├── SpectrumHero.tsx            # Editorial hero with 10-band spectrum & live hover/focus preview
        ├── ColorCard.tsx               # Specimen card with roving-tabindex shade ramp, copy cells & Paper AA badge
        ├── CompactMatrix.tsx           # 10×10 shade matrix with 2D arrow-key navigation & live inspector
        ├── MetallicShowcase.tsx        # 10 four-stop metallic gradient cards with angle switcher & keyboard stops
        ├── SkyShowcase.tsx             # 24-hour solar timeline strip & 10 atmospheric sky gradient cards
        ├── ContrastLab.tsx             # Interactive WCAG 2.1 pairing lab + simulated CVD contrast readout
        ├── LivePreview.tsx             # Interactive UI specimen on Paper, Stone & Graphite surfaces
        └── ExportStudio.tsx            # Visual JSON code preview window, structure outline & multi-format downloader
```

---

## Accessibility & Color Math

- **WCAG 2.1 Relative Luminance (`getRelativeLuminance`, `getContrastRatio`)**: Implements the exact sRGB linearization formula (`v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055)^2.4`) and coefficients (`0.2126 R + 0.7152 G + 0.0722 B`).
- **Contrast Baselines**:
  - `ratioOnPaper` / `meetsAAOnPaper`: Tested against `Paper 50` (`#F3F1EC`), requiring `>= 4.5:1` for the card's `AA` badge.
  - `ratioOnLight`: Tested against pure white (`#FFFFFF`) to match original reference card ratings.
  - `ratioOnGraphite`: Tested against `Graphite 900` (`#1F1E1C`).
- **CSS Color 4 OKLCH (`formatOklchFromHex`)**: Exact sRGB → linear RGB → LMS → cube-root → OKLab → OKLCH conversion for every non-anchor shade step.
- **Color Vision Deficiency Simulation (`src/utils/colorVision.ts`)**:
  - Applies 3×3 linear-RGB matrices via SVG `<filter colorInterpolationFilters="linearRGB">` on `<main>`, matched 1:1 by `simulateHex()` in TypeScript for dropdown dot previews and simulated contrast ratios.
  - Zero-size SVG defs are mounted with `width: 0; height: 0; overflow: hidden` (never `display: none`) to ensure cross-browser `filter: url(#cvd-...)` compatibility.

---

## Keyboard Navigation Map

| Area | Keys | Behavior |
|------|------|----------|
| **Spectrum Hero Ribbon** | `ArrowLeft` / `ArrowRight` / `Home` / `End` | Move across the 10 color families and update live readout |
| **Spectrum Hero Ribbon** | `Enter` / `Space` | Scroll to that family's Specimen Card and focus its active shade |
| **Color Card Shade Ramp** | `ArrowLeft` / `ArrowRight` / `ArrowUp` / `ArrowDown` / `Home` / `End` | Move focus across shades `50`–`900` (roving `tabIndex`) |
| **Color Card Shade Ramp** | `Enter` / `Space` | Select the focused shade and copy its value in the active format |
| **Compact Matrix (10×10)** | `ArrowLeft` / `ArrowRight` / `ArrowUp` / `ArrowDown` / `Home` / `End` | Navigate 2D across families (rows) and shade steps (columns) |
| **Compact Matrix (10×10)** | `Enter` / `Space` | Copy the focused shade token |
| **Metallic & Sky Stop Ramps** | `ArrowLeft` / `ArrowRight` / `Home` / `End` / `Enter` | Navigate 0%–100% stops and copy the focused stop |
| **Dropdown Menus** (`Vision`, `Download JSON Theme`) | `Escape` | Close open popover menu |
| **Hold to Compare** (`VisionSimulationBar`) | Hold `Space` / `Enter` | Temporarily view unfiltered normal vision until released |

---

## Guide for AI Coding Agents

If you are an AI agent modifying or extending this codebase, follow these invariants:

1. **Single Source of Truth for Palette Data**
   - Always read color definitions, shade stops, WCAG math, and token generators from `src/data/palette.ts`. If you ever update a hex value, mirror the update in `src/index.css` `@theme`.
2. **Design System & Visual Conventions**
   - **Aesthetic**: Warm archival editorial showcase on `Paper` (`#F3F1EC`) with elevated cards in `#FAF9F6`, primary ink in `Graphite 900` (`#1F1E1C`), muted metadata in `Slate 600` (`#686F76`), and interactive focus/primary accent in `Indigo 600` (`#3A4FD1`).
   - **Typography**: `Fraunces` (`font-serif`) for display headings, `Plus Jakarta Sans` (`font-sans`) for UI prose, `IBM Plex Mono` (`font-mono tabular-nums`) for tokens, hex codes, and contrast metrics.
   - **Small Swatch Indicators**: Keep inline color dots circular (`rounded-full`) with subtle inset hairlines (`ring-1 ring-inset ring-[#1F1E1C]/15` on light surfaces or `ring-white/25` on dark surfaces).
   - **Borders & Rings**: Prefer delicate low-opacity hairlines (`border-[#1F1E1C]/[0.08–0.10]`), single-stroke selection rings (`ring-[1.5px]`), and transparent-gap `outline-[1.5px] outline-offset-[3px]` on colored/dark buttons to avoid white halo artifacts.
   - **Styling**: Use Tailwind CSS v4 utility classes (`@import "tailwindcss";` in `src/index.css`). Avoid separate CSS files.
3. **Color Vision Filter Boundary**
   - The SVG `filter: url(#cvd-...)` is intentionally applied ONLY to `<main className="flex-1 bg-[#F3F1EC]">` in `src/App.tsx`.
   - Keep sticky/fixed UI chrome (`Header`, `VisionSimulationBar`, and copy toast) **outside `<main>`** so controls remain unfiltered and `position: fixed` / `sticky` containing blocks are never disrupted by CSS `filter`.
4. **Pure Client-Side SPA**
   - No backend API or environment secrets are required to run the app. All calculations, simulations, and file downloads happen deterministically in the browser.
5. **Verification Workflow**
   - After making code edits, always run both type-checking and the production build:
     ```bash
     npm run lint && npm run build
     ```

---

## Archival & OCR Notes

Three darker shade stops from the original social-post transcription contained OCR ambiguities that were verified against the original color plates and annotated inline inside `src/data/palette.ts` (surfaced as archival footnotes on the corresponding cards):

- **Sky 700**: `#2E5780` *(corrected from OCR `#2E5700`)*
- **Coral 900**: `#470A01` *(corrected from OCR `#47DA01`)*
- **Amber 600**: `#9D6102` *(corrected from OCR `#9D6182`)*
- **Sage 400**: `#90AABD` *(preserved verbatim from source reference card)*
