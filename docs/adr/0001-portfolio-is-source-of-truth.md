---
status: accepted
---

# The portfolio is the source of truth, and writes the Profile README

The Owner's work is described at three levels of detail, a **Fidelity Ladder**: the Resume is the lowest, the portfolio is in the middle, and Code Artifacts (repos, PRs, issues, commits) are the highest. Each level summarises the one above it. Projects, Videos and Hackathon Wins used to be read live from the Profile README, which forced website content into the shape of a README. We are reversing that. Portfolio content is the source of truth, and the Profile README is generated from it.

## Considered Options

- **Keep the Profile README as the source.** Rejected. Detail Pages need richer content than a README can hold, and parsing the README into site content kept getting harder.
- **Write back to the Resume too.** Rejected. The Resume stays hand-edited in Google Docs; the portfolio only reads from it.

## Consequences

- Portfolio content is generated when it is authored: an agent skill reads the Resume and Code Artifacts, and the Owner reviews and commits the result. Nothing calls an LLM at build time or at runtime.
- The `profile-readme` module stops being a runtime dependency. It seeds the new content once, then gets deleted.
