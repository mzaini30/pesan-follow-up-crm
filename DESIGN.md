---
name: Karsa Ruang
description: Light-mode architectural sample board design system anchored by 1px stone hairlines, travertine tonal layers, and zero decorative shadows.
colors:
  bg-travertine: "#efece7"
  bg-surface: "#f5f2ed"
  bg-stone-band: "#e6e1d8"
  ink-espresso: "#1c1815"
  ink-body: "#2c2722"
  ink-muted: "#5a544b"
  rule-stone: "#b8b0a2"
  accent-bronze: "#704c2c"
  accent-pine: "#3b5249"
  cta-espresso: "#231c18"
  cta-ink: "#f4f1ec"
  error-rust: "#9b3120"
typography:
  display:
    fontFamily: "Vend Sans, system-ui, -apple-system, sans-serif"
    fontSize: "4.94cqw"
    fontWeight: 700
    lineHeight: 1.07
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Vend Sans, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(1.85rem, 2.7vw, 2.5rem)"
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Vend Sans, system-ui, -apple-system, sans-serif"
    fontSize: "1.45rem"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Vend Sans, system-ui, -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Vend Sans, system-ui, -apple-system, sans-serif"
    fontSize: "0.78rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "0.06em"
    fontFeature: "tnum"
rounded:
  none: "0px"
spacing:
  cell-gap: "18px"
  gutter-sm: "20px"
  gutter-md: "24px"
  gutter-lg: "38px"
  band-y: "64px"
components:
  button-primary:
    backgroundColor: "{colors.cta-espresso}"
    textColor: "{colors.cta-ink}"
    rounded: "{rounded.none}"
    padding: "14px 24px"
  button-primary-hover:
    backgroundColor: "{colors.accent-pine}"
    textColor: "{colors.cta-ink}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink-espresso}"
    rounded: "{rounded.none}"
    padding: "14px 24px"
  button-secondary-hover:
    backgroundColor: "{colors.bg-stone-band}"
    textColor: "{colors.ink-espresso}"
  filter-button:
    backgroundColor: "transparent"
    textColor: "{colors.ink-body}"
    rounded: "{rounded.none}"
    padding: "9px 16px"
  filter-button-active:
    backgroundColor: "{colors.cta-espresso}"
    textColor: "{colors.cta-ink}"
  input-field:
    backgroundColor: "{colors.bg-travertine}"
    textColor: "{colors.ink-espresso}"
    rounded: "{rounded.none}"
    padding: "12px 14px"
  material-tab:
    backgroundColor: "transparent"
    textColor: "{colors.ink-espresso}"
    rounded: "{rounded.none}"
    padding: "24px 32px 24px 38px"
  material-tab-active:
    backgroundColor: "{colors.bg-stone-band}"
    textColor: "{colors.ink-espresso}"
  service-cell:
    backgroundColor: "{colors.bg-travertine}"
    textColor: "{colors.ink-body}"
    rounded: "{rounded.none}"
    padding: "40px 38px 44px"
  top-nav:
    backgroundColor: "{colors.bg-travertine}"
    textColor: "{colors.ink-body}"
    rounded: "{rounded.none}"
    padding: "16px 20px"
---

# Design System: Karsa Ruang

## Overview

**Creative North Star: "The Architectural Sample Board"**

Karsa Ruang treats the digital company profile like a physical studio specification board (*Papan Sampel Material*): warm honed travertine surfaces, razor-sharp 90-degree edges, and continuous 1px stone hairlines that organize practice credentials, technical material samples, project ledgers, and consultation intake into rigid architectural compartments.

Built as a presentation-ready static showcase, the system commits strictly to a high-contrast light register with zero drop shadows, zero rounded corners, and a single self-hosted sans-serif family (`Vend Sans`). Where the initial direction contract envisioned lighter stone values and a single bronze accent, the shipped build deepens the espresso inks, darkens the stone hairlines for projector legibility, and introduces a second pine accent (`accent-pine`) dedicated to interactive focus, selection, and hover states.

**Key Characteristics:**
- Mandatory light-mode presentation across three warm stone surface steps (`bg-travertine`, `bg-surface`, `bg-stone-band`).
- Structural compartmentalization using continuous 1px `rule-stone` borders rather than margins, cards, or shadows.
- Zero border radius (`0px`) across all buttons, inputs, thumbnails, and photographic plates.
- Single-family `Vend Sans` typography paired with `tabular-nums` alignment on all catalog codes, dimensions, and ledger rows.
- Dual-accent clarity: warm bronze (`accent-bronze`) for passive architectural indices and deep pine (`accent-pine`) for active interaction.

## Colors

The palette pairs three warm limestone neutral surfaces and three charcoal-espresso inks with a bronze index accent and a pine interaction accent.

### Primary
- **CTA Espresso** (`cta-espresso`): High-contrast dark anchor used for primary action buttons (`Mulai Proyek`, `Konsultasi via WhatsApp`, form submission) and active portfolio category filters.
- **Teak Bronze** (`accent-bronze`): Reserved for passive architectural metadata and editorial signifiers—division footers, process step numerals (`01`–`04`), list dashes, text action links, and input carets.

### Secondary
- **Architectural Pine** (`accent-pine`): Dedicated to live interaction and active state feedback—button hover/focus fills, 2px `:focus-visible` outlines, text selection highlights, active material tab codes/arrows, and selected project ledger codes.
- **Validation Rust** (`error-rust`): Strictly scoped to inline form validation errors (`#err-name`, `#err-area`).

### Neutral
- **Honed Travertine** (`bg-travertine`): Primary canvas background (`html`, `body`, `.page-shell`), hero specification strip, and default form input background.
- **Limestone Surface** (`bg-surface`): Alternating light surface for the material laboratory band, process ruler band, table header row, and consultation form panel.
- **Pressed Stone** (`bg-stone-band`): Active/selected surface fill for the active material selector tab, selected project ledger row, and secondary button hover state.
- **Stone Hairline** (`rule-stone`): Universal `1px` structural divider across bands, split columns, table cells, form field borders, and custom scrollbar thumbs.
- **Deep Espresso** (`ink-espresso`): Primary ink for display headlines, section headings, table project titles, and specification values.
- **Timber Ink** (`ink-body`): Default prose ink for body paragraphs, navigation links, and table cells.
- **Weathered Slate** (`ink-muted`): Secondary metadata ink for band leads, definition list labels (`dt`), timestamps, and captions.
- **Warm Chalk** (`cta-ink`): Light ink placed exclusively on `cta-espresso` and `accent-pine` interactive fills or selections.

### Named Rules
**The Light-Only Presentation Rule.** Every surface stays on the warm travertine-to-ivory register with dark espresso ink; dark themes are excluded so client pitches remain crisp on conference projectors and varied screens.
**The Dual-Accent Discipline Rule.** Bronze marks passive architectural indices (division codes, step numerals, text links), while Pine marks active interaction (hover fills, `:focus-visible` rings, selection highlights, and active row indicators).

## Typography

**Display Font:** Vend Sans (fallback: `system-ui, -apple-system, sans-serif`)
**Body Font:** Vend Sans (fallback: `system-ui, -apple-system, sans-serif`)
**Label/Tabular Font:** Vend Sans (fallback: `system-ui, -apple-system, sans-serif`, `font-variant-numeric: tabular-nums`)

**Character:** Self-hosted variable `Vend Sans` (`400`–`700`, loaded from `assets/fonts/vend-sans-latin.woff2` and `vend-sans-latin-ext.woff2`) delivers clean geometric neutrality across dense Indonesian architectural terminology without competing with photographic material textures.

### Hierarchy
- **Display** (`700`, `4.94cqw` on desktop / `clamp(2.15rem, 8.5vw, 3.2rem)` below `1024px`, `1.07` line-height, `-0.025em` tracking): First-viewport statement headline (`Presisi Desain Hingga Konstruksi.`).
- **Headline** (`600`, `clamp(1.85rem, 2.7vw, 2.5rem)`, `1.12` line-height, `-0.025em` tracking, `text-wrap: balance`): Band-level section headings (`h2`).
- **Title** (`600`, `1.15rem`–`1.55rem` / `clamp(1.5rem, 2.2vw, 2rem)` on project dossier, `1.15` line-height, `-0.015em` to `-0.02em` tracking): Service cell headings, material inspector titles, featured project titles, and process step headings.
- **Body** (`400`, `1rem` base / `1.02rem` `.body-copy`, `1.5`–`1.62` line-height, `58ch`–`64ch` max measure): Studio narrative, service descriptions, material notes, and project summaries.
- **Label** (`600`, `0.72rem`–`0.82rem`, `1.3` line-height, `0.04em`–`0.08em` tracking, uppercase): Catalog codes, `dt` spec keys, table column headers, division footers, and form labels.

### Named Rules
**The Tabular Ledger Rule.** Every specimen code, area measurement (`m²`), year, duration, and step number applies `font-variant-numeric: tabular-nums` so data columns and specification grids align cleanly.

## Layout

Content sits inside a centered `1440px` max-width `.page-shell` divided into full-width horizontal `.band` sections. Each band opens with a `band-header` (`64px 38px 36px` desktop padding, two equal columns aligned to the bottom baseline) separated from its body by a `1px solid` `rule-stone` border.

Below the header, bands subdivide using strict fractional CSS Grid splits separated by `1px` vertical dividers:
- **Two-Column Architectural Split:** `44% 56%` (`two-col-split`) for Studio Profile and Consultation & Contact.
- **Three-Column Service Tray:** `repeat(3, minmax(0, 1fr))` (`tray-grid-three`) with `40px 38px 44px` cell padding.
- **Material Board:** `42% 58%` (`material-board`) pairing a stacked selector list with a `240px 1fr` specification inspector.
- **Featured Dossier:** `46% 54%` (`dossier-featured`) above a full-width `.project-ledger` data table.
- **Process Elevation Ruler:** `repeat(4, minmax(0, 1fr))` (`process-ruler`) with `38px 34px 48px` step cells.

Responsive behavior collapses cleanly at two breakpoints:
- **Below `1024px` (`@media (max-width: 1023px)`):** All multi-column splits, trays, material boards, dossiers, and process rulers collapse to `1fr`; vertical `border-right` dividers convert to `border-bottom` rules; horizontal padding tightens from `38px` to `20px` and band vertical padding drops to `32px`–`40px`.
- **Below `768px` (`@media (max-width: 767px)`):** The `.project-ledger` hides its `thead` and converts each row into a 3-column compact grid (`auto 1fr auto`) with `16px 20px` padding.

### Named Rules
**The Hairline Compartment Rule.** Sections and columns abut edge-to-edge along `1px` `rule-stone` borders with no outer card margins; at `< 1024px`, vertical `border-right` seams always switch to horizontal `border-bottom` seams so compartments never float unframed.

## Elevation & Depth

**Zero shadows (`box-shadow` is never used).** The surface hierarchy is completely flat and conveys separation exclusively through `1px solid` `rule-stone` borders and three progressive stone fills: `bg-travertine` (default canvas), `bg-surface` (alternating sections and form container), and `bg-stone-band` (active tab or selected table row).

Interactive elevation relies on color and outline shifts rather than lift or blur: buttons transition smoothly (`0.2s cubic-bezier(0.16, 1, 0.3, 1)`) from `cta-espresso` to `accent-pine`; keyboard focus applies a `2px solid` `accent-pine` outline with `3px` offset (`:focus-visible`); and dynamic panel updates (material inspector, project dossier) play a `0.36s` `plateWipe` `clip-path` reveal (`inset(0 0 10% 0)` to `inset(0 0 0 0)`), disabled when `prefers-reduced-motion: reduce` is active.

### Named Rules
**The Zero-Shadow Tonal Rule.** Depth is communicated solely by `1px` hairlines and tonal surface shifts (`bg-travertine` -> `bg-surface` -> `bg-stone-band`), never by drop shadows, elevation blurs, or floating overlays.

## Shapes

Every element—buttons, form controls, filter chips, image frames, thumbnails, and generated brief panels—uses strictly sharp `90°` corners (`0px` radius; `border-radius: 0`). Photographic plates maintain disciplined landscape aspect ratios (`4 / 3` in the material inspector and mobile hero, `16 / 10` in the featured project dossier) with `object-fit: cover` and `1px solid` `rule-stone` framing.

Vector graphics follow the same crisp linework: a custom square-capped geometric SVG wordmark (`stroke-width: 2.2`, `stroke-linecap: square`) and `18px` inline stroke icons (`stroke-width: 1.5`, `fill="none"`).

## Components

Every interactive unit behaves like an architectural specimen plate or specification table row—tactile, square-edged, and high-contrast.

### Buttons
- **Shape:** Sharp square corners (`0px` radius) framed by `1px solid` `cta-espresso` (or `rule-stone` on filter chips).
- **Primary:** Solid `cta-espresso` fill with `cta-ink` text, `14px 24px` padding, `0.96rem` weight `500`, `10px` icon gap.
- **Hover / Focus:** Transitions to `accent-pine` background and border; keyboard `:focus-visible` shows a `2px solid` `accent-pine` outline (`3px` offset).
- **Secondary & Filter Variants:** `btn-secondary` uses a transparent fill, `ink-espresso` text, and `1px solid` `cta-espresso` border, shifting to `bg-stone-band` on hover. `filter-btn` uses `9px 16px` padding, `0.88rem` font size, and `1px solid` `rule-stone` border, filling with `cta-espresso` / `cta-ink` when `.is-active`. `text-action` renders an underlined `accent-bronze` inline button with zero border or padding.

### Cards / Containers
- **Corner Style:** `0px` square edges throughout.
- **Background:** `bg-travertine` for service cells (`.tray-cell`), `bg-surface` for `.form-panel` and alternating bands, `bg-stone-band` for selected `.material-tab` and `.ledger-item`.
- **Shadow Strategy:** None (`box-shadow` prohibited); separated solely by `1px solid` `rule-stone` rules.
- **Internal Padding:** `40px 38px 44px` on desktop `.tray-cell`, `38px 34px 48px` on `.process-step`, `40px 38px` on `.material-inspector` and `.dossier-specs`, collapsing to `32px 20px` below `1024px`.

### Material Selector & Inspector
- **Selector Tabs:** Full-width stacked buttons (`grid-template-columns: 76px 1fr 20px`, `24px 32px 24px 38px` padding) separated by `1px` `rule-stone` bottom borders, pairing a `76×56px` specimen thumbnail (`1px` bordered), catalog code, title, subtitle, and `18px` arrow indicator.
- **State:** Hover shifts to `bg-travertine`; `.is-active` fills with `bg-stone-band`, turns `.tab-code` and `.tab-arrow` to `accent-pine`, and translates the arrow `3px` right.
- **Inspector Panel:** `240px 1fr` split displaying a `4 / 3` specimen plate alongside a two-column `spec-grid` (`dt` uppercase `0.75rem`, `dd` `tabular-nums` `0.94rem`).

### Project Ledger & Dossier
- **Featured Dossier:** `46% 54%` split pairing a `16 / 10` (`min-height: 360px`) project photograph with a 3-column `dossier-meta` specification grid.
- **Interactive Ledger Table:** Full-width border-collapsed table (`thead` on `bg-surface`, `14px 20px` headers; `tbody` rows `18px 20px` with `38px` outer edge padding). Hover fills `bg-surface`; `.is-selected` fills `bg-stone-band` and turns the first-column code `accent-pine` weight `600`.

### Inputs / Fields
- **Style:** `100%` width, `12px 14px` padding, `1px solid` `rule-stone` border, `0px` radius, `bg-travertine` background, `ink-espresso` text (`0.98rem`), `accent-bronze` caret, paired with `0.82rem` uppercase weight `600` labels.
- **Focus:** Border shifts cleanly to `accent-pine` (`outline: none` suppressed in favor of the border shift).
- **Error / Brief Output:** Inline `.field-error` text renders in `error-rust` (`0.84rem`, `min-height: 1.1em`). Valid submission replaces the form with `.brief-output` (`bg-travertine`, `1px` `rule-stone` border, `24px` padding) offering copy-to-clipboard and WhatsApp handoff.

### Navigation
- **Desktop Header:** Integrated inside the top band (`9.8%` height) with a geometric `KARSA RUANG` SVG wordmark on the left, three right-aligned `500`-weight links (`gap: 2.04cqw`, `accent-bronze` underline on hover), and a solid `cta-espresso` `Mulai Proyek` action button on the far right above a full-width `1px` header rule.
- **Mobile Header (`< 1024px`):** Reflows into a two-row grid (`brand cta` on row 1, full-width `nav` row below separated by a `1px` top border) with `16px 20px` padding.
- **Footer Navigation:** Horizontal wrapping link strip (`gap: 20px`, `0.92rem`, weight `500`) alongside the studio wordmark and demonstration caption.

## Do's and Don'ts

### Do:
- **Do** preserve the light-only warm stone palette (`bg-travertine`, `bg-surface`, `bg-stone-band`) and dark espresso inks across every screen and state.
- **Do** separate adjacent compartments, panels, and table cells with `1px solid` `rule-stone` borders and `0px` square corners.
- **Do** apply `font-variant-numeric: tabular-nums` to all specimen codes, areas, years, durations, and specification values.
- **Do** reserve `accent-pine` exclusively for interactive hover, `:focus-visible`, active tabs, and selected rows while keeping `accent-bronze` for passive indices and text actions.
- **Do** honor `@media (prefers-reduced-motion: reduce)` by disabling `plateWipe` animations, smooth scrolling, and transition durations.

### Don't:
- **Don't** introduce dark mode, dark hero overlays, or dark-background bands; high-contrast light readability is a binding presentation constraint.
- **Don't** add `box-shadow`, blur backdrops, or `border-radius > 0` to buttons, cards, thumbnails, inputs, or photographic plates.
- **Don't** place generic marketing eyebrow kickers above section `h1` or `h2` headings; let section titles and `band-lead` copy stand directly on the `1px` grid.
- **Don't** load external icon font libraries or emoji glyphs; keep icons to simple `18px` inline stroke SVGs matching `stroke-width: 1.5`.
- **Don't** promote surface-specific hero percentage coordinates (`--r-*` regions) or single-use disclaimer blocks (`.demo-note`) as reusable layout primitives for new pages.
