# Sources

A Role reads the Resume and the Owner's PRs. A Project reads its Repo README, the Resume, and the Owner's PRs and commits in its repo. These are an entry's only sources.

## Resume

`resumeUrl` in `src/content/site.ts` is a Google Doc `/edit` link. Replace `/edit?…` with `/export?format=md` and `curl -sL` it. Check the body contains `EXPERIENCE` before parsing: a sign-in page means the doc's sharing changed, so stop and tell the Owner.

In the md export, unescape `\|` and `\-` first. Section titles are bold paragraphs (`**EXPERIENCE**`, `**PROJECTS**`, …), not headings.

- **Role**: scope to EXPERIENCE (up to `**PROJECTS**`); PROJECTS and EDUCATION lines share the pipe shape. Each `Title | Employer | Dates` line is a Role; its Resume Bullets are every `*` line until the next Role line. One Role's list has blank lines inside it, so stop at the next Role line, not at the end of the list.
- **Project**: the `*` Resume Bullets under its PROJECTS line, if one names it. Many Projects have none.

A bullet's text is the line after unescaping, with the leading `* ` and trailing whitespace removed, links kept as `[text](url)`. This exact text is what `resumeBullets` stores and what a re-run compares against.

## Owner's PRs

One GraphQL search returns every ranking field. Search allows 30 requests/min, so page through one query rather than firing many.

```sh
gh api graphql --paginate -f query='query($q:String!,$endCursor:String){search(query:$q,type:ISSUE,first:100,after:$endCursor){
  issueCount pageInfo{hasNextPage endCursor}
  nodes{... on PullRequest{number title url bodyText merged mergedAt createdAt additions deletions changedFiles
    repository{nameWithOwner isPrivate} reviews{totalCount} commits{totalCount}
    closingIssuesReferences(first:3){nodes{number title}} files(first:20){nodes{path}}}}}}' \
  -f q='author:MattPereira type:pr created:<start>..<end>'
```

- **Role**: bound `created:` by the Role's dates as `YYYY-MM-DD` (`end: null` means today). Group the results by repo; work spans more than the employer's org (personal forks, other orgs).
- **Project**: `repo:<owner/repo>` instead of a date range.

Keep the public nodes (see Public only in [SKILL.md](SKILL.md)) and rank them per candidate Highlight:

- merged over unmerged;
- diff size, discounting lockfiles and generated code (read `files`);
- review count, commit count, linked closing issues;
- above all, the title and body read as evidence for the claim.

Reactions and comments are near zero across the Owner's PRs; ignore them.

## Commits (Project only)

Solo repos have few PRs. `gh search commits --author MattPereira --repo <owner/repo> --json sha,commit,url` lists commits; prefer PRs, and use a commit as a Code Artifact only where no PR carries the work.

## Repo README (Project only)

`gh api repos/<owner/repo>/readme -H 'Accept: application/vnd.github.raw'` returns the raw Repo README. It sources the lede, the stack and the Thumbnail.

The Thumbnail is the Repo README's Hero: its first image. A `<picture>` with a `prefers-color-scheme: dark` source, or a `#gh-dark-mode-only` / `#gh-light-mode-only` pair, gives both variants; otherwise `dark` equals `light`. Resolve relative paths against the repo's default branch on `raw.githubusercontent.com`, and keep the file's extension.
