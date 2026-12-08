---
name: Matt Pereira Portfolio
description: A framed engineering portfolio with illustrated and project media.
colors:
  primary: "#f5c451"
  primary-hover: "#eab534"
  on-primary: "#191510"
  light-page: "#fbfbfc"
  light-band: "#f1f2f5"
  light-card: "#fff"
  light-ink: "#14161a"
  light-muted-surface: "#f5f6f8"
  light-muted-text: "#14161a9e"
  light-border: "#14161a1a"
  light-hover: "#14161a0d"
  dark-page: "#0b0b0b"
  dark-band: "#0e0e0d"
  dark-gutter: "#080808"
  dark-card: "#100f0e"
  dark-ink: "#f4f3f1"
  dark-muted-surface: "#0d0d0c"
  dark-muted-text: "#f4f3f199"
  dark-border: "#ffffff14"
  dark-hover: "#ffffff0d"
typography:
  display:
    fontFamily: "DM Sans, DM Sans Fallback, sans-serif"
    fontSize: 76px
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: -0.03em
  headline:
    fontFamily: "DM Sans, DM Sans Fallback, sans-serif"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: -0.03em
  title:
    fontFamily: "DM Sans, DM Sans Fallback, sans-serif"
    fontSize: 18px
    fontWeight: 700
    lineHeight: 1.375
  body:
    fontFamily: "DM Sans, DM Sans Fallback, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "JetBrains Mono, JetBrains Mono Fallback, monospace"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: 0.12em
rounded:
  control: 9px
  panel: 13px
  drawer: 12.6px
spacing:
  frame-inset: 8px
  inline-gap: 12px
  content-inset: 16px
  wide-row-inset: 20px
  section-gap: 32px
  section-padding: 48px
  wide-section-padding: 80px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.control}"
    height: 46px
    padding: 20px
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
  button-secondary:
    rounded: "{rounded.control}"
    height: 46px
    padding: 20px
  social-link:
    rounded: "{rounded.control}"
    size: 46px
  header-control:
    rounded: "{rounded.control}"
    size: 32px
  site-nav:
    height: 64px
  list-panel:
    rounded: "{rounded.panel}"
    padding: "{spacing.wide-row-inset}"
  proof-link:
    rounded: "{rounded.control}"
    height: 32px
  artifact-link:
    rounded: "{rounded.control}"
---

# Design System: Matt Pereira Portfolio

## Overview

**Creative North Star: "The Engineering Portfolio"**

The visual tone is direct and technical. A slim vertical frame and recurring horizontal dividers organize the page. Bold DM Sans names and headings set the hierarchy, while monospaced metadata keeps dates, categories, and counts easy to scan.

The illustrated portrait and project media supply most of the color. A warm gold marks primary actions across both themes. Rows sit together inside shared panels, and Detail Pages give prose and Code Artifacts their own widths.

**Key Characteristics:**

- Framed page column with alternating Section surfaces.
- Bold, tightly tracked headings and compact monospaced metadata.
- Rounded media and controls with a single warm accent.

## Colors

### Primary

- **Warm Gold** fills primary actions and marks explicit focus outlines. The deeper hover gold (primary-hover) signals interaction, and dark ink (on-primary) stays on filled controls in both themes.

### Neutral

- **Cool Paper** (light-page) anchors the light theme. A cooler tint (light-band) separates alternating Sections and fills the outer gutter. White (light-card) lifts panels, the drawer, and logo tiles.
- **Near Black** (dark-page) anchors the dark theme. Separate band and gutter colors keep the frame legible, and the slightly warmer card surface distinguishes lists and the drawer.
- Use theme foreground for titles, translucent foreground for supporting copy, muted text for metadata, and one-pixel borders for edges and dividers. The hover tint gives outlined actions and linked rows a subtle fill.

The semantic values come from [globals.css](src/app/globals.css).

## Typography

DM Sans carries headings, labels on actions, and prose. JetBrains Mono distinguishes compact metadata and numeric stats. Both use their Next.js-generated fallbacks.

- **Display** uses the Owner’s name at 44px on phones, 56px from 640px, and 76px from 1024px.
- **Headlines** use 30–36px for Section headings and 36–48px for Detail Page titles. Highlight headings use 24px.
- **Titles** use bold 18px for list rows and bold 24px for navigation.
- **Body** starts at 16px. Row summaries use 15px, Highlight prose uses 17px at 1.75 line height, and the Detail Page lede uses 19px at 1.6. The landing intro uses 17–18.5px.
- **Labels** use 11px uppercase mono with 0.12em tracking. The landing Headline and numbers use the same mono family at larger sizes.

## Layout

The outer frame caps at 1456px. Header, Sections, and Detail Pages align to an inner 1152px container with 16px horizontal padding. Detail Page paragraphs cap at 896px, with Code Artifact lists spanning the wider container.

Sections use 48px vertical padding, increasing to 80px at 1024px. Desktop landing text and portrait sit in a 1.3:1 grid. On narrower screens the portrait leads a centered, stacked introduction. The header holds desktop links from 1024px and uses a top-opening drawer below it.

At 640px, list rows use media beside text with 20px padding and 20px gaps. On phones, rows use 16px padding. Logo rows place metadata beside the logo and put title and summary on full-width lines. Wide previews stack or hide according to the content. Two-item panels split into columns at 1024px.

## Elevation & Depth

Sections and panels use subtle layers. Background, bands, borders, and inset panels provide the separation. The sticky header uses a translucent fill with backdrop blur. The mobile drawer appears over a lightly dimmed, blurred backdrop.

## Shapes

Controls, logo tiles, and Thumbnail frames use 9px corners. Shared list panels and the square portrait use 13px corners. The mobile drawer rounds its bottom corners at 12.6px. Logos sit inside white tiles in both themes. Thumbnail frames use a 16:9 aspect ratio, with raster media generally cropped to fill and SVG wordmarks fitted whole in list rows.

## Components

Controls and rows are quiet and restrained.

- **Actions.** The filled primary action and outlined secondary action share a 46px height and 20px horizontal padding. Primary hover deepens the gold. Secondary hover strengthens the outline and adds the theme hover tint. Square social links use the same height. Ghost header controls use a 32px square with a subtle hover fill.
- **Navigation.** The sticky 64px header uses 24px bold links. Hover shifts to muted text in light mode and gold in dark mode. The mobile drawer opens from the top and groups Section links, Resume, contact, and socials.
- **List panels.** One rounded border surrounds the section’s rows. Dividers separate items. Linked rows tint on hover, underline the title, and show an inset gold keyboard outline. Internal links show Details at 640px and up and a right arrow below it. External links show an up-right arrow.
- **Proof Links.** Compact outlined links are 32px high, use 12px labels, and pair text with a small up-right arrow. Their visible focus outline sits outside the border.
- **Code Artifact rows.** A compact bordered row leads with an uppercase mono kind badge. The title truncates as needed, repository metadata appears from 640px, and an up-right arrow ends the row. Hover strengthens the border and underlines the title.

## Do's and Don'ts

- **Do** align Section headings, panels, and Detail Page content to the shared inner container.
- **Do** group related rows in a single panel with dividers.
- **Do** keep dark artwork legible on white logo tiles in both themes.
- **Don't** use gold for light-theme navigation text.
- **Don't** crop SVG wordmarks in list Thumbnail frames.
