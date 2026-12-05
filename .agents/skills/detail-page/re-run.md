# Re-run

Find what has changed since it was written, and propose each change as one discrete **change item** the Owner approves or rejects on its own.

## Find change items

- **New PRs**: the `github` script (see [sources.md](sources.md)) takes the newest stored Code Artifact's date as `cutoff` and returns `prs` merged after it: in a Role's `repos` and before its `end`, or in a Project's `repo` alongside its newer `commits`. Propose one only where it backs a claim better than a stored Code Artifact or backs a new Highlight.
- **Other repos** (Role): `otherRepos` counts the Role's PRs after the cutoff outside its `repos`. Propose a `repos` change only for a repo whose work would back a Highlight.
- **Stored Code Artifacts**: `stored` shows each one as GitHub has it now. `titleChanged` yields a snapshot item setting `title` to `currentTitle`; `nowPrivate` or `missing` yields a drop item, required by Public only.
- **Resume**: diff the live bullets against the baseline's `resumeBullets`, text for text. Only added, removed or reworded bullets yield items: an added bullet with a public Code Artifact becomes an add-Highlight item; a removed or weakened bullet becomes an item for any Highlight that now claims more than the Resume and its Code Artifacts support. A bullet already in `resumeBullets` with no Highlight was dropped or declined before, and stays out.
- **Repo README** (Project): compare it against the `subtitle`, `stack`, Highlights and Thumbnail, and propose an item only for a real gap: a changed tagline, stack or Hero, or a feature the page lacks that a public Code Artifact backs. The Owner rejects false positives at the checkpoint.
- **Owner requests**: anything the Owner asked for in the run's argument or at the checkpoint ("rewrite Highlight 2", "drop artifact X").

An item fixes a gap the sources show; an unchanged entry yields an empty list.

## Item shapes

Each item is one of: add a Highlight; add, swap or drop a Code Artifact on a Highlight; reword one named field; change the Role's `repos`; replace the Thumbnail. Show each with its before and after, its source, and word counts for any capped field it touches. The baseline's Highlight and Code Artifact counts plus the items still fit the caps.

A non-empty Resume diff always brings one more item: set `resumeBullets` to the live bullets. It is written even when the Owner declines every other Resume item, so the declined bullets are not proposed again.
