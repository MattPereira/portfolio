# Sources

A Role reads the Resume and the Owner's PRs. A Project reads its Repo README, the Resume, and the Owner's PRs and commits in its repo.

Both scripts print JSON. If either fails (no token, rate limit, private repo, network), stop and report the error to the Owner.

## Resume

After a Resume edit, run `pnpm --silent resume drift` first. It lists every stale entry, not just the target, so tell the Owner which other entries need a run.

Run `pnpm --silent resume role <slug>` or `pnpm --silent resume project <slug>`. For an entry with no file yet, pass the Resume's employer or Project name instead; `pnpm --silent resume` lists them all. A Project absent from the Resume returns empty `bullets`.

Use the returned `bullets` verbatim for `resumeBullets`; Markdown links are preserved. On a re-run the output adds `resumeDiff`; see [re-run.md](re-run.md).

## GitHub

- `pnpm --silent github role <slug>`: the Owner's PRs, with `repos` (PR counts per repo) for a new entry.
- `pnpm --silent github project <slug>`, or `<owner/repo>` for a Project with no file yet: the Owner's PRs in the repo, `commits` no merged PR carries, the raw `readme` and its `hero`.
- `pnpm --silent github pr <url>`: one PR's full body and file list. Bodies elsewhere are cut to 400 characters; fetch the full one when a candidate's evidence hangs on it.

A new Role covers PRs created within its months, across every repo: work spans more than the employer's org.

### Ranking PRs

Each PR carries signals; rank per candidate Highlight:

- `merged` over unmerged;
- `substantiveLines`, `reviews`, `commits`, `closingIssues`;
- above all, the title and body read as evidence for the claim.

Prefer PRs; use a commit as a Code Artifact only where no PR carries the work.

### Hero

`hero` is the Repo README's first non-badge image, `{ light, dark }` (equal when the README has one variant), or `null`. Download it as the Thumbnail, keeping the file's extension. The `readme` sources the subtitle, the lede and the stack.
