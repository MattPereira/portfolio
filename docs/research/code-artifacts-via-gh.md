# Finding the Owner's Code Artifacts per Role with `gh`

Research for issue #11 (map #9). Question: what can `gh` (search prs/issues/commits, `gh api`) return for PRs, issues and commits authored by `MattPereira` in org and personal repos? What are the limits, what private repos can it see, and which fields help rank standout PRs?

Measured 2026-12-01 with `gh` 2.105.0. The token is OAuth with scopes `repo, read:org, gist, admin:public_key`.

## Answer

- `gh` covers everything a Detail Page needs. Use `gh search prs` or REST `search/issues` to list PRs and count them, then GraphQL `search(type: ISSUE)` to get the ranking fields in one call (diff stats, merged, reviews, comments, reactions, linked issues).
- The 1,000-result search cap only matters for commits (4,652 total). All authored PRs (579) fit under it, so a single query can fetch every PR.
- Private visibility: search returns only repos the token can access. Only 4 authored PRs are private, all in `MattPereira/ai-job-search`.
- Ranking signal: reactions and comments are almost always zero, so they are useless. Use `merged`, `additions`/`deletions`/`changedFiles`, `reviews.totalCount`, `commits.totalCount`, `closingIssuesReferences`, and title/body. Let the agent judge from the title and body rather than a formula.

## Real counts (authored by MattPereira)

| Query | Count |
|---|---|
| PRs, all | 579 (575 public, 4 private, 510 merged) |
| PRs `org:balancer` | 260 (231 merged) |
| PRs `org:hackforla` | 45 |
| PRs `org:BuidlGuidl` | 7 |
| PRs `org:scaffold-eth` | 7 |
| PRs in own repos (`user:MattPereira`) | 178 |
| Issues, all | 705 (balancer 155, hackforla 83) |
| Commits, all (`search/commits`) | 4,652 (balancer 838) |

Top repos by authored PRs: MattPereira/open-caddie 140, balancer/frontend-monorepo 115, balancer/b-sdk 40, balancer/pool-creator 37, walletbeat/walletbeat 36, bshevchenko/updev 32, balancer/scaffold-balancer-v3 30, balancer/docs-v3 20, hackforla/CivicTechJobs 19, hackforla/VRMS 18.

Some Roles also span repos outside the obvious org, for example `walletbeat/walletbeat`, `bshevchenko/updev`, `MERLCenter/...` and `waterthetrees/...`. Group results by repo rather than relying only on `org:`.

## Limits

- **1,000 results per search**, max 100 per page. Fetching `page=11` with `per_page=100` returned `422 Only the first 1000 search results are available`. [REST search docs](https://docs.github.com/en/rest/search/search)
- To go past the cap, split the query by `org:`/`repo:` or by date range (`created:`, `merged:`, and `author-date:` for commits). [Search issues/PRs docs](https://docs.github.com/en/search-github/searching-on-github/searching-issues-and-pull-requests)
- **Search rate limit: 30 requests/min** when authenticated (10 unauthenticated). Core and GraphQL each allow 5,000/hr. Observed `rate_limit`: search 30, core 5000, graphql 5000. [REST search docs](https://docs.github.com/en/rest/search/search), [GraphQL limits](https://docs.github.com/en/graphql/overview/rate-limits-and-query-limits-for-the-graphql-api)
- GraphQL: `first` must be between 1 and 100, at most 500,000 nodes per call, and a secondary limit of 2,000 points/min. [GraphQL limits](https://docs.github.com/en/graphql/overview/rate-limits-and-query-limits-for-the-graphql-api)
- A search can time out and return `incomplete_results: true`. [REST search docs](https://docs.github.com/en/rest/search/search)
- `contributionsCollection` spans at most 1 year. A 3-year span errored with "The total time spanned by 'from' and 'to' must not exceed 1 year". Its docs list only the one-year defaults. [Users reference](https://docs.github.com/en/graphql/reference/users)

## Private-repo visibility

- Search results include only resources the token can access, silently. A query that names an inaccessible repo returns 422. [REST search docs](https://docs.github.com/en/rest/search/search)
- `is:private` matches "private repositories you can access". [Search issues/PRs docs](https://docs.github.com/en/search-github/searching-on-github/searching-issues-and-pull-requests)
- Because generation runs locally with the Owner's token (map #9 decision), private PRs can appear in results. The skill should check `repository.isPrivate` and skip or redact those, so private titles and links don't leak onto the public site.
- `contributionsCollection.restrictedContributionsCount` counts contributions the viewer can't access. It is non-zero only if the user shares private contribution counts. It returned 0 for 2025. [Users reference](https://docs.github.com/en/graphql/reference/users)

## Fields

`gh search prs --json` exposes only `assignees, author, authorAssociation, body, closedAt, commentsCount, createdAt, id, isDraft, isLocked, isPullRequest, labels, number, repository, state, title, updatedAt, url`. It has no diff stats, merged flag or reactions, and no `isPrivate` field (verified by passing an unknown field). It can sort by `comments|reactions|interactions|created|updated` and filter by `--merged`, `--visibility`, `--owner`.

GraphQL `PullRequest` has `additions, deletions, changedFiles, merged, mergedAt, reactions, reviews, comments, commits, closingIssuesReferences, files, labels, bodyText` and `repository.isPrivate`. [Pulls reference](https://docs.github.com/en/graphql/reference/pulls)

This verified query returns everything needed for ranking in one call:

```sh
gh api graphql -f query='query($q:String!,$after:String){search(query:$q,type:ISSUE,first:100,after:$after){
  issueCount pageInfo{hasNextPage endCursor}
  nodes{... on PullRequest{number title url bodyText merged mergedAt additions deletions changedFiles
    repository{nameWithOwner isPrivate} comments{totalCount} reviews{totalCount} commits{totalCount}
    reactions{totalCount} labels(first:5){nodes{name}} closingIssuesReferences(first:3){nodes{number title}}}}}}' \
  -f q='author:MattPereira type:pr org:balancer is:merged'
```

Search qualifiers available for pre-filtering: `reactions:>n`, `comments:>n`, `interactions:>n`, `merged:>=DATE`, `created:`, `is:merged`, `is:public`. [Search issues/PRs docs](https://docs.github.com/en/search-github/searching-on-github/searching-issues-and-pull-requests)

## Ranking observations

- **Reactions:** 0 of the first 100 authored PRs had any. Comments are also near zero, because review happens in `reviews`. Social signals don't separate standout work from the rest here.
- **Useful signals:** merged, diff size (watch out for lockfile or generated-code bloat; `files` shows paths), review count, commit count, and linked closing issues. Most useful of all is an LLM reading the title and body. Example: `balancer/b-sdk#510` "Refactor swap examples": +483/-112, 3 reviews, closes #339.
- **Commits:** `gh search commits --json repository,sha,commit,url` gives the message and URL. With 4,652 commits they're too many to rank. Commits are better used as per-repo volume or date-range evidence for a Role's timeline.
- **Per-Role timeline:** `contributionsCollection.pullRequestContributionsByRepository` gives per-repo counts in 1-year windows. For 2025: balancer/frontend-monorepo 64, pool-creator 31, b-sdk 21.
