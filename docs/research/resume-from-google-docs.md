# Reading the Resume from Google Docs at skill time

Research for #10 (map #9). Tested 2026-12-01 with unauthenticated `curl -sL`.

## Answer

Yes. The public export URL works with no OAuth and no API key:

```
https://docs.google.com/document/d/1GAvP7iTx6E8Cr7cIe9kg5amQnEYF6r8WjV8-FUUTBrk/export?format=md
```

**Use `format=md`.** Bullets come through as Markdown list items and links are kept. Role lines are **not** headings, though. Each one is a plain paragraph shaped like `Title | Employer | Start - End`. To attribute bullets to a Role, a skill scopes the text to the `EXPERIENCE` section, treats each pipe-delimited line as a Role, and assigns it the `*` bullets that follow until the next Role line. No lighter alternative is needed. The repo's `summarize-experience` skill already reads the `txt` export this way.

## Observed behaviour

| format | HTTP | Content-Type | Size | Notes |
| --- | --- | --- | --- | --- |
| `txt` | 307 to `doc-*-docstext.googleusercontent.com`, then 200 | `text/plain; charset=utf-8` | 4.2 KB | BOM + CRLF. Links are stripped (anchor text only). |
| `md` | 307 to the same host, then 200 | `text/x-markdown; charset=utf-8` | 5.0 KB | Links kept as `[text](url)`. Pipes are escaped as `\|`. |
| `html` | 200 | `text/html; charset=utf-8` | 24 KB | No `<h1-6>`. Only `<p>`/`<ul>`/`<li>` with generated `c<N>` classes. Noisiest of the three. |

The redirect response has `cache-control: no-cache, no-store`, so the export is fresh on every fetch and a Resume edit shows up on the next skill run.

## What structure survives

Section titles (`EXPERIENCE`, `PROJECTS`, `SKILLS`, `EDUCATION`) are bold paragraphs followed by a horizontal rule. They are not headings.

```
**EXPERIENCE**  
---

Software Engineer \| Balancer Labs \| June 2024 \- April 2026

* Built [liquidity pool creation UI](https://balancer.fi/...) abstracting ...
* Created a Scaffold-ETH starter kit ...
```

- **Role lines**: `Title \| Employer \| Dates` in md, `Title | Employer | Dates` in txt. All 4 Roles match. In md, unescape `\|` and `\-` before splitting.
- **Bullets**: `* ` list items, one per line, under their Role in both txt and md.
- **Gotcha: the same pipe pattern appears outside Experience.** PROJECTS lines (`Name | Github | Website`) and EDUCATION lines (`Course | School | Dates`) match it too. 9 lines match across the whole doc, so the parse **must be scoped to the EXPERIENCE section** (up to `**PROJECTS**`).
- **Gotcha: stray blank lines inside a Role's list.** In md, one Role's bullet list has blank lines inside it, which split it into separate lists. Attribution must run "until the next Role line", not "until the end of the list".
- txt lines end in `\r\n` and start with a UTF-8 BOM. Strip both.

## Caveats

- The `/document/d/<id>/export?format=` URL is undocumented. The documented route is Drive API v3 `files.export`, which takes the same MIME types (`text/plain`, `text/html`, `text/markdown`) and caps output at 10 MB ([files.export](https://developers.google.com/workspace/drive/api/reference/rest/v3/files/export), [export formats](https://developers.google.com/workspace/drive/api/guides/ref-export-formats)). The public URL could change without notice, but the repo already depends on it (`.agents/skills/summarize-experience/SKILL.md`).
- It only works while the doc is shared "Anyone with the link". If sharing is tightened, the fetch should land on a Google sign-in page instead of the Resume (expected, not tested). The skill should check that the body contains `EXPERIENCE` before parsing.
- Fallback if the URL ever breaks: Drive API `files.export` with `mimeType=text/markdown`, using an API key (public file; not tested) or OAuth. The output is the same, so the parse rules above still apply.
