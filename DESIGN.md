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
- **Titles** use bold 18px for list rows, 20px for Dated rows and semibold 20px for desktop navigation (bold 24px in the mobile drawer).
- **Body** starts at 16px. Video descriptions use 15px, Highlight prose uses 17px at 1.75 line height, and the Detail Page lede uses 19px at 1.6. The landing intro uses 17–18.5px.
- **Labels** use 11px uppercase mono with 0.12em tracking. The landing Headline and numbers use the same mono family at larger sizes.
- **Resume** prints in its own compact scale: 22px for the name line, 15px bold uppercase DM Sans for section headings, and 14px for everything else, at snug line height, dropping to 9.5pt on 16px lines on paper. Print line heights are whole pixels, because Chromium rounds fractional ones unevenly and the gaps between entries drift. Its printed headings are uppercase but untracked and never mono, so ATS parsers extract each as one word (ADR 0002). On screen, `screen:` utilities restyle the same markup in the site scale: a 36–48px name with a 24–28px Headline beside it after a faint pipe (stacked on phones), 24px section headings, bold 18px entry titles with a 15px muted meta line, a 19px summary and 16px bullets at 1.5. Body stays at 16px so every bullet, written to fit one PDF line, fits one screen line too. Screen-only edits leave the PDF's pixels unchanged but still change its stamp hash, so `pnpm resume pdf` still runs.

## Layout

The outer frame caps at 1456px. Header, Sections, and Detail Pages align to an inner 1152px container with 16px horizontal padding. Detail Page paragraphs cap at 896px, with Code Artifact lists spanning the wider container.

Sections use 48px vertical padding, increasing to 80px at 1024px. Desktop landing text and portrait sit in a 1.3:1 grid. On narrower screens the portrait leads a centered, stacked introduction. The header holds desktop links from 1024px and uses a top-opening drawer below it.

At 640px, list rows use media beside text with 20px padding and 20px gaps. On phones, rows use 16px padding. Dated rows switch at 768px instead: below it, the title and organization sit beside the logo, with the summary and then the dates on full-width lines. Wide previews stack or hide according to the content. Two-item panels split into columns at 1024px.

## Elevation & Depth

Sections and panels use subtle layers. Background, bands, borders, and inset panels provide the separation. The sticky header uses a translucent fill with backdrop blur. The mobile drawer appears over a lightly dimmed, blurred backdrop.

## Shapes

Controls, logo tiles, and Thumbnail frames use 9px corners. Shared list panels and the square portrait use 13px corners. The mobile drawer rounds its bottom corners at 12.6px. Logos sit inside white tiles in both themes. A logo's `opticalScale` enlarges a rotated mark, whose bounding box is larger than its visible body, so it doesn't look smaller than square marks beside it. Thumbnail frames use a 16:9 aspect ratio, with raster media generally cropped to fill and SVG wordmarks fitted whole in list rows.

The Projects Section is the exception: it frames Thumbnails at 1200×630, the size they are authored at (2x), and crops anything else to that frame. Author new Project Thumbnails at exactly that size. Video Thumbnails are YouTube hqdefault frames, 4:3 (480×360) with letterbox bars, which the 16:9 cover crop removes.

A Repo README Hero is often a wordmark drawn for one background that disappears on the other, so when the README ships a light/dark `<picture>`, both variants are kept; otherwise both point to the one image. Both render, and CSS shows the one for the theme: the theme is only known in the browser, and rows are server-rendered.

## Components

Controls and rows are quiet and restrained.

- **Actions.** The filled primary action and outlined secondary action share a 46px height and 20px horizontal padding. Primary hover deepens the gold. Secondary hover strengthens the outline, adds the theme hover tint, and turns the label and icon gold in dark mode, matching the social icons; light mode keeps dark ink because gold text fails contrast there. Square social links use the same height. Ghost header controls use a 32px square with a subtle hover fill.
- **Navigation.** The sticky 64px header has 20px semibold links on the left, starting with Home, and the settings menu on the right. There is no logo. The current link keeps full-strength text over a 3px gold underline on the header's border while the others are muted: Home at the top of the home page, then each Section as it scrolls into view, the parent Section on a Detail Page, and Resume on `/resume`. Hover goes to full-strength text in light mode and gold in dark mode, because gold text is about 1.6:1 on the light background. The mobile drawer opens from the top and groups Home, Section links, Resume, contact, and socials. Its socials leave out Telegram, which the Message me button already links to.
- **Settings menu.** A gear button at the right of the header opens a popover with two matching segmented controls: Theme (Light / Dark) and Mode (Human / Agent). Each option pairs an outline icon with its label. The selected one sits on a soft foreground tint, not gold, so it doesn't compete with Resume. The popover shares its surface with the agent prompt and stays open after a choice.
- **Agent bar.** A slim band that sticks under the header only in Agent View. It holds the fetched path and size, Copy, Raw, and an "Ask your agent" trigger that opens the agent prompt in place. The trigger is a 32px outlined control with a leading filled robot icon and a chevron that flips while open. The prompt opens in a popover anchored under it (24rem wide, panel radius, border plus a soft offset shadow, above the sticky header). In the human view, the Ask your agent section follows the landing on the home page and closes every other page. In Agent View it closes every page.
- **Agent View.** The page's Markdown in 13–14px mono across the full inner container (raw lines and long URLs wrap badly in a narrow measure), with Markdown syntax left visible and links underlined in gold. On phones the Agent bar drops GET, the file size, Raw and the trigger. The text wipes in from the top once, unless reduced motion is on.
- **Agent prompt.** One site-wide prompt, shown whole in mono so readers see what they copy. The Ask your agent section and the Agent bar's popover carry the same actions: a filled Copy prompt above two outlined Ask Claude / Ask ChatGPT links, the same 46px height, that prefill the prompt and open a new tab. In the section the actions sit in a 320px column on the right, full width under the text on phones.
- **List panels.** One rounded border surrounds the section’s rows. Dividers separate items. Linked rows tint on hover, underline the title, and show an inset gold keyboard outline. Internal links end in a right arrow; Video tiles carry a play button instead. On Experience rows and Project cards the arrow is 16px in a 32px gold-tinted square, because opening a Detail Page is a main goal and phones have no hover. Dark mode uses a 15% tint with a gold arrow; light mode uses a 35% tint with dark ink, because a gold arrow fails contrast there. Hovering the row or card fills the square solid gold with dark ink. Solid gold at rest stays reserved for primary buttons such as Resume and the play buttons. The square is decorative; the row or card is the link.
- **Dated rows.** Experience and Education share one row, sized to match Project cards: 24px padding, a bold 20px title (18px on phones), then the organization in regular 16px after a middle dot, with a 16px summary beneath. Mono dates sit in a right-aligned column beside the arrow, echoing the Resume. There is no label above the title and no Details button, because the Experience row is the link. Education rows are not links and have no arrow; an institution with a page is underlined and opens it in a new tab. "Present" is full-strength ink. Summaries are never truncated. When the organization wraps to its own line, the dot is clipped.
- **Project cards.** Projects is a split List panel of cards: one rounded border, 1px border-colored gaps as dividers, two columns from 1024px and one below. Each card stacks the Thumbnail first, then the title with its mono dates right-aligned across from it (under it on phones), a mono line of live counts (stars, players), the summary, and a footer pinned to the card's bottom so footers line up across columns. The whole card is the link to the Detail Page: it tints on hover, underlines the title, scales the Thumbnail by 2%, and shows the inset gold keyboard outline. The footer holds the repo slug as an external link layered above the card link, and the same gold-tinted arrow square as Experience rows, not a Details button.
- **Video tiles.** Videos uses the same joined panel: three columns from 1024px, with the Thumbnail above the title and a two-line description. From 640px to 1024px each video is a row with a 224px Thumbnail beside the text, and on phones it stacks. Each tile is one external link that tints on hover, underlines the title, and shows the inset gold keyboard outline. A 40px solid gold square with a dark play icon sits 12px from the Thumbnail's bottom-left corner, clear of the artwork's title and logo, and deepens on hover. Beside the 224px Thumbnail it shrinks to 32px, 8px from the corner, so it doesn't cover the title. It is solid because a tint washes out on the pale artwork.
- **Proof Links.** Compact links are 32px high with 14px labels, no border and no arrow. They use the same gold tint and solid gold hover as the arrow squares. Their visible focus outline sits outside the fill.
- **Resume.** `/resume` is a single document column aligned to the shared 1152px container. On screen from 1280px it splits into the resume column and a 192px sticky rail holding the primary Download PDF action and jump links to each section; below 1280px the rail goes and the action sits in the header, full width under the contacts on phones. On screen, contacts keep the PDF's single pipe-joined line of location, email, GitHub and site (one per line on phones), entry headings put title and employer on the left with dates right-aligned to the column edge (stacked on phones), and rules use the border token. In print the header holds the name and Headline on one line, then one contact line, and the header and each section heading are underlined by a one-pixel rule. Printed entry headings join title and employer (or project links, shown as addresses in print and by name on screen) with " | " and right-align the dates on the same line, so extracted text stays one line per heading, and bullets use a literal "•" with a hanging indent so the PDF's extracted text keeps them. Hyphenated words don't break across lines. In print, the `resume` named page sets US Letter with 0.4in by 0.5in margins. The page forces dark ink on a white background whatever the theme, hides the site header, footer, frame border, and Download action, and lightens the rules to 25% ink. Print has no color: in entry headings only the title is semibold, the employer or links are regular, Project links drop to the 9.5pt body size, and dates are 70% ink. Print styles live in [resume-print.css](src/app/resume-print.css) and the print utilities on [resume.tsx](src/components/resume.tsx). Changing either makes `public/resume.pdf` stale until re-rendered.
- **Code Artifact rows.** A compact bordered row leads with an uppercase mono kind badge. The title truncates as needed, repository metadata appears from 640px, and an up-right arrow ends the row. Hover strengthens the border and underlines the title.

## Do's and Don'ts

- **Do** align Section headings, panels, and Detail Page content to the shared inner container.
- **Do** group related rows in a single panel with dividers.
- **Do** keep dark artwork legible on white logo tiles in both themes.
- **Don't** use gold for light-theme navigation text.
- **Don't** crop SVG wordmarks in list Thumbnail frames.
