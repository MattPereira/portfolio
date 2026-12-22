# Giving the agent a browser

This is how you drive a page in the site, and ask it questions.

It uses [agent-browser](https://github.com/vercel-labs/agent-browser), a CLI
built for exactly this — one command per action, an answer on stdout.

## Once, per machine

```bash
npm install -g agent-browser
agent-browser install
```

## Asking your own question

Start the site with `pnpm dev` first. The examples below use
`http://localhost:3000`, the dev server's default address — if `pnpm dev`
printed a different one, use that. Wait for it with
`until curl -s localhost:3000 >/dev/null; do sleep 1; done` rather than a
fixed sleep.

A screenshot is pixels. To verify a fix you need a yes or a no, so read the
DOM:

```bash
agent-browser open http://localhost:3000/

# Did every Section render? (landing, experience, projects, videos, hackathons, education)
agent-browser get count 'section[id]'

# What does a Section say?
agent-browser get text '#projects'

# Does the Dark setting flip the class on <html>?
agent-browser find role button click --name "Display settings"
agent-browser find role button click --name "Dark"
agent-browser eval "document.documentElement.classList.contains('dark')"

# The mobile menu: shrink the viewport, open it, read its links.
agent-browser set viewport 390 844
agent-browser find role button click --name "Open menu"
agent-browser snapshot -i

# Did anything break?
agent-browser errors
agent-browser console
```

The commands worth knowing: `open`, `click`, `fill`,
`find <role|text|label|placeholder> …`, `wait`, `get text|html|attr|count|url`,
`is visible|enabled|checked`, `eval`, `snapshot` (the accessibility tree, with
refs; `-i` for interactive elements only), `set viewport`, `screenshot`,
`console`, `errors`, `close`. `agent-browser --help` has the rest.

**Ask the page, do not ask the person.** A change you have not looked at is a
change you are reporting on trust.

Screenshots are PR evidence: a before and an after for a change that shows in
the UI. Check both themes and a mobile viewport for a visual change.

## Things that will bite you

**Two `nav[aria-label="Sections"]`.** The header nav (hidden below `lg`) and
the mobile menu's nav share a label, so a CSS selector hits the hidden one
first and `is visible` says `false` with the menu open. Use `snapshot -i` or
`find role …` instead.

**Hydration lags the server HTML.** The settings and menu buttons are in
the HTML before React attaches their `onClick`, so the first click can be a
silent no-op. Poll for the click's effect and click again, rather than
waiting a fixed time.

**Content changes with the collections.** Every Section renders from the
typed content in `src/content/`, so counts and copy change whenever an entry
is added or edited. Assert on structure, not exact copy.

Close the browser with `agent-browser close` when you are done.
