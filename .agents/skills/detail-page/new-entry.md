# New entry

Draft the whole entry, card and Detail fields together. An existing card (`summary`, `thumbnail`) is redrafted too.

## Role repos (Role only)

Propose every repo where the Owner has public PRs inside the Role's dates, with each one's PR count. The Owner confirms or edits this list at the checkpoint, and it is stored as the Role's `repos`.

## Highlights

1. Seed one Highlight per Resume Bullet (a Role's bullets, a Project's PROJECTS line), each backed by 1–3 ranked Code Artifacts from the candidates.
2. Drop a Resume Bullet with no public Code Artifact behind it. It stays on the Resume; the page carries only backed claims.
3. Add at most 2 Highlights from strong PR clusters the Resume does not mention.
4. Land within the Highlight cap. For a Project with no Resume line, seed from the Repo README's features and the PR and commit clusters.

## Other fields

- `subtitle`: a Role's employer; a Project's one-line tagline from its Repo README.
- `links`: the primary first. A Role: the employer's site, then its GitHub org. A Project: its live site if the Repo README links one, then the repo.
- `lede`: the whole entry in one or two sentences.
- `stack`: languages, frameworks and tools the sources show, most central first.
- `resumeBullets`: every Resume Bullet for the entry, including dropped ones; empty for a Project with no PROJECTS line.
- Card `summary` (see the Summary rule in [SKILL.md](SKILL.md)) and, for a Project, `thumbnail` (see [sources.md](sources.md)).

## The proposal

Show, in this order:

1. Role only: the proposed `repos` with PR counts.
2. Each Highlight: heading, body, and its Code Artifacts as links, with the runner-up candidates beside them for swapping.
3. Bullets dropped for lack of a public Code Artifact.
4. `summary`, `subtitle`, `links`, `lede`, `stack`, Thumbnail URL(s).
5. Word count beside every capped field.
