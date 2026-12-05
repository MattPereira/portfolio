# Sources

A Role reads the Resume and the Owner's PRs. A Project reads its Repo README, the Resume, and the Owner's PRs and commits in its repo. These are an entry's only sources.

## Resume

Run `pnpm --silent resume` for JSON containing all Roles and Projects, or select one with `pnpm --silent resume role "Balancer Labs"` / `pnpm --silent resume project "Open Caddie"`. Selection uses the Resume's employer or Project name, case-insensitively; list everything first when the name is unknown. A Project absent from the Resume has no Resume Bullets.

The script (`scripts/resume.ts`, Node 22.18+) downloads the Markdown export using `resumeUrl` in `src/content/site.ts` and parses it. On failure, stop and report the error to the Owner.

Use the returned `bullets` verbatim for `resumeBullets` and re-run comparisons; Markdown links are preserved.

## GitHub

`scripts/github.ts` gathers every GitHub source as JSON. It reads the entry from `src/content/` and picks the mode itself: an entry with `detail` is a re-run, anything else a new entry. On failure (no token, rate limit, private repo), stop and report the error to the Owner.

- `pnpm --silent github role <slug>`: the Owner's PRs, with `repos` (PR counts per repo) for a new entry.
- `pnpm --silent github project <slug>`, or `<owner/repo>` for a Project with no file yet: the Owner's PRs in the repo, `commits` no merged PR carries, the raw `readme` and its `hero`.
- `pnpm --silent github pr <url>`: one PR's full body and file list. Bodies elsewhere are cut to 400 characters; fetch the full one when a candidate's evidence hangs on it.

Private PRs never appear (`privateDropped` counts them), so every returned PR and commit satisfies Public only.

A new Role covers PRs created within its months, across every repo: work spans more than the employer's org. A re-run returns only work merged after `cutoff`; see [re-run.md](re-run.md).

### Ranking PRs

Each PR carries signals; rank per candidate Highlight:

- `merged` over unmerged;
- `substantiveLines`: the diff with lockfiles and generated code removed;
- `reviews`, `commits`, `closingIssues`;
- above all, the title and body read as evidence for the claim.

Prefer PRs; use a commit as a Code Artifact only where no PR carries the work.

### Hero

`hero` is the Repo README's first non-badge image, `{ light, dark }` (equal when the README has one variant), or `null`. Download it as the Thumbnail, keeping the file's extension. The `readme` sources the subtitle, the lede and the stack.
