# Pushing the Profile README from the portfolio repo

Research for [#12](https://github.com/MattPereira/portfolio/issues/12) (map [#9](https://github.com/MattPereira/portfolio/issues/9)).

**Question:** how can `MattPereira/portfolio` write `README.md` in `MattPereira/MattPereira`? Which tokens and scopes does each option need, what can trigger it, and how do existing profile-README generators do it?

## Answer

All three options work. The deciding fact is that **`GITHUB_TOKEN` cannot write to another repo**, so whichever repo runs the workflow decides which credential is needed:

| Option | Runs in | Credential | Trigger | Latency |
| --- | --- | --- | --- | --- |
| A. Push | portfolio | Fine-grained PAT (or GitHub App) with **Contents: write** on `MattPereira/MattPereira` only, stored as a portfolio secret | `push` to `main` (path-filtered), `workflow_dispatch` | Immediate |
| B. Pull | MattPereira/MattPereira | Built-in `GITHUB_TOKEN` with `permissions: contents: write`. No secret needed | `schedule` + `workflow_dispatch` (or `repository_dispatch` from the portfolio, which needs a PAT again) | Up to one cron interval, plus Vercel deploy time if it fetches from the site |
| C. Local script | Owner's machine | Owner's existing `gh`/git credentials | Manual | Manual |

**Recommendation: Option A**, using a fine-grained PAT scoped to the single repo. It keeps the portfolio as the one place to act, updates the README in the same push that changes content, and fits the map's "Owner reviews and commits" model. Use B if no secrets is the priority, and C if the Owner would rather run it by hand next to the authoring-time skill.

## Facts from primary sources

### `GITHUB_TOKEN` is limited to its own repo

- "The token's permissions are limited to the repository that contains your workflow." The token expires when the job finishes (at most 6 h on hosted runners). ([GitHub docs: GITHUB_TOKEN](https://docs.github.com/en/actions/concepts/security/github_token))
- "Events triggered by the `GITHUB_TOKEN` will not create a new workflow run." `workflow_dispatch` and `repository_dispatch` are the exceptions. (same page)
- `actions/checkout`: `${{ github.token }}` "is scoped to the current repository", so checking out another private repo needs your own PAT. The README example uses `repository: my-org/my-private-tools` with `token: ${{ secrets.GH_PAT }}`. `persist-credentials` (default true) leaves the token set up so that a later `git push` works. ([actions/checkout README](https://github.com/actions/checkout))

### Fine-grained PAT

- You choose "Only select repositories". Expiry can be 1–366 days or none ("Infinite lifetimes are allowed but may be blocked by a maximum lifetime policy", and no such org policy applies to a personal account). Each token belongs to one resource owner. GitHub recommends fine-grained PATs over classic ones, and a GitHub App "for long-lived integrations". ([Managing PATs](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens))
- `PUT /repos/{owner}/{repo}/contents/{path}` (create/update a file) needs **Contents: write**. It also appears under **Workflows: write**, but that only matters for files in `.github/workflows/`. `POST /repos/{owner}/{repo}/dispatches` (`repository_dispatch`) also needs **Contents: write**. ([Permissions for fine-grained PATs](https://docs.github.com/en/rest/authentication/permissions-required-for-fine-grained-personal-access-tokens))
- A classic PAT needs the full `repo` scope for both endpoints, which is far broader. ([Contents API](https://docs.github.com/en/rest/repos/contents?apiVersion=2022-11-28), [Repos API: dispatch](https://docs.github.com/en/rest/repos/repos?apiVersion=2022-11-28#create-a-repository-dispatch-event))
- Commits pushed with a PAT are authored as the Owner.

### GitHub App (alternative credential for Option A)

- [`actions/create-github-app-token`](https://github.com/actions/create-github-app-token) takes `client-id` plus `private-key` secrets, with optional `owner`/`repositories` (for example `repositories: MattPereira`) and `permission-<name>` to narrow the token. "An installation access token expires after 1 hour", and the action revokes it in its post step.
- Commits come from `<app-slug>[bot]`.
- Compared with a PAT, nothing long-lived carries the Owner's identity and the token never needs rotating. The cost is a one-time setup: create an App, install it on the profile repo, and store two secrets. That is overkill for a single personal repo.

### Triggers ([Events that trigger workflows](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows))

- `schedule`: runs at most every 5 minutes, only on the default branch, "can be delayed during periods of high loads", and "in a public repository, scheduled workflows are automatically disabled when no repository activity has occurred in 60 days". The last point matters for Option B, because the profile repo is public and rarely changes.
- `repository_dispatch`: fired through the REST API for "activity that happens outside of GitHub". Only workflow files on the default branch run. `client_payload` allows at most 10 top-level keys and 65,535 chars.
- `workflow_dispatch`: manual trigger from the UI, `gh workflow run`, or the API.
- `deployment_status`: runs "when a third party provides a deployment status". Option A could use it to run after a Vercel deploy, but this research did not verify how Vercel reports deployment status.

### Profile README display rules ([docs](https://docs.github.com/en/account-and-profile/how-tos/profile-customization/managing-your-profile-readme))

The repo name must match the username, the repo must be public, and `README.md` must sit at the root and not be empty. `MattPereira/MattPereira` meets all of these: it is public, its default branch is `main`, and it has no workflows yet.

## How popular generators do it

All three run **in the profile repo on a cron** and commit with that repo's token. In other words they use the pull model (B). Any PAT they need is for *reading* GitHub data the repo-scoped token can't see, not for writing.

- **gautamkrishnar/blog-post-workflow**: `schedule` (daily) + `workflow_dispatch` in the profile repo. Fetches RSS feeds and writes between `<!-- BLOG-POST-LIST:START -->`/`END` markers. Needs `permissions: contents: write`, and an optional `gh_token` input. ([README](https://github.com/gautamkrishnar/blog-post-workflow))
- **lowlighter/metrics**: workflow in the profile repo with `schedule` + `workflow_dispatch` + `push`. Takes `token` (a PAT, "required since this action will fetch data that cannot be accessed through repository-scoped tokens") for reading. `committer_token` defaults to `${{ github.token }}` for the commit, with `permissions: contents: write`. ([setup/action.md](https://github.com/lowlighter/metrics/blob/master/.github/readme/partials/documentation/setup/action.md), `action.yml`)
- **anmol098/waka-readme-stats**: profile repo with cron + `workflow_dispatch`. Uses a `GH_TOKEN` PAT with `repo` + `user` scopes to read commit metrics, and the README itself calls the `repo` scope "DANGEROUS". ([README](https://github.com/anmol098/waka-readme-stats))

These tools pull because their data lives outside the profile repo (RSS, the GitHub API, WakaTime), so polling is the natural fit. Here the source is a repo the Owner controls and commits to, so a push-on-change (A) is just as natural and avoids polling.

## Option details and tradeoffs

### A. Action in the portfolio pushes to `MattPereira/MattPereira`

```yaml
on:
  push: { branches: [main], paths: ["src/content/**"] }  # adjust to wherever content lives
  workflow_dispatch:
jobs:
  readme:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v6
      - uses: actions/checkout@v6
        with: { repository: MattPereira/MattPereira, token: "${{ secrets.PROFILE_README_TOKEN }}", path: profile }
      - run: pnpm install && pnpm tsx scripts/render-profile-readme.ts > profile/README.md
      - run: cd profile && git add README.md && (git diff --cached --quiet || (git -c user.name=... commit -m "Sync from portfolio" && git push))
```

- **Token:** fine-grained PAT, "Only select repositories" = `MattPereira/MattPereira`, Repository permissions **Contents: Read and write** (Metadata: read is added automatically). Pick an expiry, or set none and accept the risk of a long-lived token.
- **Pros:** one source of truth, and the README updates within about a minute of the content commit. Rendering runs from source, so it doesn't depend on Vercel. It is easy to skip when nothing changed (`git diff --quiet`).
- **Cons:** a long-lived secret in the portfolio repo. Its blast radius is write access to one public repo. Each commit to the profile repo is authored as the Owner.
- **Variant:** call `PUT /repos/MattPereira/MattPereira/contents/README.md` (same permission) instead of a second checkout. That needs the current blob `sha`, so the checkout-and-push version is usually simpler.

### B. Action in `MattPereira/MattPereira` pulls from the portfolio

- **Source options:**
  - Fetch a rendered artifact from the deployed site, for example `https://matt-pereira.vercel.app/profile-readme.md` served by a route handler or a static file.
  - Or check out the public `MattPereira/portfolio` repo, which needs no token, and render there.
- **Token:** `GITHUB_TOKEN` with `permissions: contents: write`. No secrets anywhere.
- **Pros:** no cross-repo credential, and it matches how generators work.
- **Cons:**
  - Staleness is bounded only by the cron interval.
  - The deployed site has to expose a README endpoint, which adds a route that exists only for this.
  - The logic is split across two repos.
  - The 60-day inactivity auto-disable on public-repo schedules.
  - Removing the lag with `repository_dispatch` from the portfolio needs a Contents: write PAT on the profile repo, exactly as A does, so A is strictly simpler.

### C. Local script

- `pnpm readme:sync`: render, write to a local clone of the profile repo (or call `gh api -X PUT .../contents/README.md`), commit, push.
- **Token:** the Owner's existing git/`gh` auth. Nothing new to store.
- **Pros:** zero infrastructure, and it matches the map's "authoring time, Owner reviews and commits" decision. The diff can be reviewed before pushing.
- **Cons:** easy to forget, so the README drifts from the site unless the generation skill runs it as its last step.
- **Upgrade path:** could later become the `run:` step of Option A unchanged.
