---
status: accepted
---

# The Resume lives in the portfolio

The Resume was a Google Doc, hand-edited outside the portfolio. Job applications want it as a PDF, styled like the site. That meant exporting it by hand, and Google Docs can't use the site's fonts or CSS. Reading the Doc also had a cost: `drift` and Snapshots fetched its Markdown export over the network and parsed a format that changed whenever the Doc's formatting did.

We are moving the Resume into the portfolio as structured content. The site serves it as a page, as a Markdown Twin, and as a PDF printed from that page.

## Considered Options

- **Automate the Google Doc's PDF export.** Rejected. It removes the manual export but not the look: the PDF still looks like a Google Doc.
- **Keep the Doc as the source and render its Markdown export.** Rejected. It gives full styling control, but the export is noisy (escaped pipes, empty bullets) and the parser breaks when the Doc's formatting changes.
- **Hand-written Markdown in the repo.** Rejected. It reads well, but it brings the parser back and repeats Role titles, companies and dates that portfolio content already holds.
- **Structured content that references portfolio content.** Chosen. The Resume stores only what is its own: the Resume Summary, Resume Bullets and Skills. Name, Headline, contact links, Role and Project names and dates, and Credentials are read from the content that already holds them.
- **Render the PDF at build time or on request.** Rejected. Chromium in the Vercel build, or in a serverless function, is slow and fragile. The PDF is rendered when the Resume is authored, by hand with `pnpm resume pdf`, and committed.
- **Re-render the PDF in a pre-commit hook.** Rejected. A site build plus Chromium makes every Resume commit slow. Instead the PDF carries a hash of the Markdown Twin, the `/resume` page component and its print styles it was printed from. Pre-commit compares it with the current hash in milliseconds, without rendering, and CI fails on the same mismatch.
- **A non-browser renderer (react-pdf, Typst).** Rejected. It is robust, but it is styled separately from the site, so the page and the PDF would drift apart visually.

## Consequences

- The Resume is version-controlled. Resume Snapshots and `resume save` are retired: git history replaces them.
- `drift` reads the Resume locally. `/resume-bullet` writes the Candidate Bullet the Owner picks into the Resume instead of the Owner pasting it.
- Credentials are no longer copied by hand from the Resume; the Resume reads them.
- The PDF is light-only, single-column and one page, and follows ATS rules (real text, no letter-spacing on headings, ASCII punctuation). The page follows the site theme.
- Tailored per-application variants are career-ops' job. It reads the Resume's Markdown Twin.
- The Google Doc is no longer updated. Links to it are replaced by links to the site's Resume page.
