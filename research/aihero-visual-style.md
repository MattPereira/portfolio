# aihero.dev visual style: fonts, colours, buttons

Research for [#17](https://github.com/MattPereira/portfolio/issues/17). Fetched 2026-12-02 with `curl`.

Sources:

- HTML: `https://www.aihero.dev/`, `/the-home-repo-pattern`, `/open-source`, `/learn`
- CSS: `/_next/static/immutable/chunks/1bkxwbgyqrxp4.css` (fonts), `/_next/static/immutable/chunks/3jqwxj87_5uo3.css` (Tailwind v4 + theme tokens)
- Font files: the preloaded `woff2` files under `/_next/static/immutable/media/`, name tables read with `fontTools`

The site is Next.js + Tailwind v4 + shadcn-style tokens (`--background`, `--card`, `--primary`, `--radius`, ...), the same stack as the portfolio, so the tokens map across almost 1:1.

## Fonts

The CSS `font-family` names are aliases (`geist`, `geistMono`, `sourceSerif`). The files are other fonts, so these are the real families:

| Role | CSS alias / variable | Actual font (from the `name` table) | Weights declared | Licence | `next/font/google` |
| --- | --- | --- | --- | --- | --- |
| Sans: headings, body, UI (`font-sans`, `font-heading`) | `geist` / `--font-geist` | **DM Sans**, "DM Sans 9pt" instance (opsz pinned to 9), wght axis 400–1000 | `400 700` | OFL 1.1 | Yes: `DM_Sans` (axes `opsz` 9–40, `wght` 100–1000). Pass `axes: ["opsz"]` and use `font-optical-sizing`/`font-variation-settings: "opsz" 9` to match the 9pt look. |
| Mono: labels, stats, meta (`font-mono`) | `geistMono` / `--font-geist-mono` | **JetBrains Mono** v2.211, wght 400–800 | `400 500` | OFL 1.1 | Yes: `JetBrains_Mono` |
| Serif: quotes/testimonials only (`font-serif`) | `sourceSerif` / `--font-source-serif` | **Source Serif 4** (Adobe, v4.004) renamed "AIH Serif", wght 400–900 | `400 600`, normal + italic | OFL 1.1 (Reserved Font Name "Source", which is why it was renamed) | Yes: `Source_Serif_4` |

- Each family is self-hosted as subset files (a `core` Latin file and an `ext` file split by `unicode-range`), with `font-display: swap` and metric-adjusted fallbacks (`local(Arial)` / `local(Times New Roman)`). That is the output of `next/font/local`; `next/font/google` gives the same result with no files to vendor.
- Headings are the **sans**, `font-bold`, not the serif. On the four pages, `font-serif` appears only in the home page's testimonial quotes (`text-[18px] sm:text-[20px] leading-[1.45]`).
- Theme tokens (`3jqwxj87_5uo3.css`): `--font-sans` and `--font-heading` = `var(--font-geist)`, `--font-mono` = `var(--font-geist-mono)`, `--font-serif` = `var(--font-source-serif)`. `<body>` has `antialiased font-sans`.

## Colour tokens

From `:root` and `.dark` in `3jqwxj87_5uo3.css`. `next-themes` is set to `defaultTheme: "system"`, so both themes are live. The yellow is the primary button fill in both themes; in dark mode it is `--primary` too.

| Token | Light | Dark |
| --- | --- | --- |
| `--page-background` (body, `bg-page-background`) | `#f1f2f5` | `#080808` |
| `--background` | `#fbfbfc` | `#0b0b0b` |
| `--card` (surface; article `<main>` is `bg-card`) | `#fff` | `#100f0e` |
| `--muted` | `#f5f6f8` | `#0d0d0c` |
| `--foreground` | `#14161a` | `#f4f3f1` |
| `--muted-foreground` | `#14161a9e` (62%) | `#f4f3f199` (60%) |
| `--ah-fg-body` (prose text) | `#14161acc` (80%) | `#f4f3f1b8` (72%) |
| `--ah-fg-muted` (ledes) | `#14161ab3` (70%) | `#f4f3f199` (60%) |
| `--border` | `#14161a1a` (10%) | `#ffffff14` (8%) |
| `--input` | `#14161a24` | `#ffffff1f` |
| `--ring` | `#14161a59` | `#f5c45159` |
| `--primary` / `-foreground` | `#14161a` / `#fbfbfc` | `#f5c451` / `#191510` |
| `--secondary`, `--accent` (hover fill) | `#14161a0f` | `#ffffff12` |
| **`--accent-fill`** (yellow) | **`#f5c451`** | **`#f5c451`** |
| `--accent-fill-hover` | `#eab534` | `#ffd873` |
| `--accent-fill-foreground` | `#191510` | `#191510` |
| `--ah-accent-wash` / `--ah-accent-line` (selected item) | `#14161a0a` / `#14161a38` | `#f5c45112` / `#f5c45159` |
| `--destructive` | `#d2483a` | `#960000` |
| `--radius` | `9px` | `9px` |

Muted text and borders are the foreground colour at reduced alpha, not separate greys.

## Buttons (home hero)

Both are `<a>` elements with inline Tailwind classes, not the shadcn `Button` variants.

**Primary (filled yellow):**
`bg-accent-fill text-accent-fill-foreground hover:bg-accent-fill-hover inline-flex h-[46px] items-center rounded-[9px] px-5 text-[15px] font-bold transition focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2`

- 46px tall, 20px horizontal padding, 9px radius, 15px bold, no border.

**Secondary (outlined):**
`border border-foreground/20 text-foreground hover:border-foreground/40 hover:bg-secondary inline-flex h-[46px] items-center gap-2 rounded-[9px] px-5 text-[15px] font-medium transition-colors` with a 16px arrow icon (`size-4 group-hover:translate-x-0.5`).

- Same size and radius. 1px border at 20% foreground (40% on hover), 15px medium, transparent fill.

The pair sits in `mt-[34px] flex flex-wrap items-center gap-2.5`. Smaller in-article buttons (e.g. "Subscribe") use shadcn sizing: `h-9 px-4 py-2 text-sm font-medium rounded-[9px] border`.

## Type scale

All headings are DM Sans `font-bold`, `text-balance`, with tight negative tracking that grows with size. Values are base / `sm:` / `lg:`.

| Element | Size | Line-height | Tracking |
| --- | --- | --- | --- |
| Home hero `h1` | 44 / 56 / 76px | 1.0, lg 0.96 | -0.04em, lg -0.042em |
| Hero sub (`p`, 70% opacity) | 17 / 19 / 21px, normal weight | 1.45 | - |
| Index page title `h1` (`/open-source`, `/learn`) | 34 / 44 / 52px | 1.04, lg 1.02 | -0.032em, lg -0.036em |
| Article title `h1` (`/the-home-repo-pattern`) | 32 / 40 / 44px | 1.06, lg 1.04 | -0.03em, lg -0.034em |
| Article lede (`p`, `--ah-fg-muted`, `max-w-[48ch]`) | 17 / 18.5px, normal weight | 1.55 | - |
| Home section `h2` | 28 / 33 / 40px | 1.1, lg 1.08 | -0.026em, lg -0.03em |
| `/learn` section `h2` | 24 / 28 / 34px | 1.08, lg 1.06 | -0.028em, lg -0.03em |
| `/open-source` card `h2` | 24 / 30px (`text-2xl sm:text-3xl`), semibold | tight | tight |
| Article body `h2` | Tailwind Typography `prose sm:prose-lg`: 1.5em / 1.667em (24 / 30px), semibold | 1.33 | -0.025em |
| Article body `p` (`.ah-prose-p`) | 15.5px, color `--ah-fg-body` | 1.68 | - |
| Home section body | 16.5 / 17.5px, `--ah-fg-body`, `max-w-[62ch]` | 1.68 | - |
| Mono label (stats captions, eyebrows) | 11px JetBrains Mono, medium, uppercase, `text-muted-foreground` | 1.35 | 0.12em (`tracking-wider` on `/open-source`) |
| Mono stat number | 24 / 26px JetBrains Mono, medium | 1 | -0.02em |
| Mono meta ("7 min read · ...") | 12px JetBrains Mono, normal, muted | 1.4 | normal |

## Other details

- Cards and nav items: `rounded-md border border-border`, `hover:border-foreground/20`; the selected item uses `--ah-accent-line` border on an `--ah-accent-wash` fill. Article callouts: `bg-card rounded-xl border shadow-md/3`.
- Sections are separated by `border-b border-border` hairlines, with page gutters `px-[18px] sm:px-11`.
- Links in prose: `--primary` colour with a 1px underline at `#14161a59`, offset 2px; in dark mode no underline and `--accent-fill-hover` on hover.

## Adapting to the portfolio

- Load `DM_Sans`, `JetBrains_Mono` and (optionally) `Source_Serif_4` from `next/font/google` with `variable` options, and point `--font-sans` / `--font-heading` / `--font-mono` / `--font-serif` at them in `globals.css` `@theme inline`.
- Copy the `:root` / `.dark` hex values above into the shadcn tokens, set `--radius: 9px`, and add `--accent-fill`, `--accent-fill-hover`, `--accent-fill-foreground` and `--page-background` as extra tokens, since shadcn has no slot for a yellow CTA in light mode.
- Add a `cta` button variant (`h-[46px] px-5 rounded-[9px] text-[15px] font-bold bg-accent-fill ...`) and an outline variant (`border-foreground/20 hover:border-foreground/40 font-medium`).
