# Re-run

Find what has changed since it was written, and propose each change as one discrete **change item** the Owner approves or rejects on its own.

## Find change items

- **New PRs**: look up the date of every stored Code Artifact (a PR's `mergedAt`, a commit's author date); the newest is the cutoff. Candidates are public PRs in the entry's repos (a Role's `repos`, a Project's `repo`) merged after the cutoff and, for a Role, before its `end`; a Project also takes commits after the cutoff, per [sources.md](sources.md). Propose one only where it backs a claim better than a stored Code Artifact or backs a new Highlight.
- **Resume**: diff the live bullets against the baseline's `resumeBullets`, text for text. Only added, removed or reworded bullets yield items: an added bullet with a public Code Artifact becomes an add-Highlight item; a removed or weakened bullet becomes an item for any Highlight that now claims more than the Resume and its Code Artifacts support. A bullet already in `resumeBullets` with no Highlight was dropped or declined before, and stays out.
- **Repo README** (Project): compare it against the `subtitle`, `stack`, Highlights and Thumbnail, and propose an item only for a real gap: a changed tagline, stack or Hero, or a feature the page lacks that a public Code Artifact backs. The Owner rejects false positives at the checkpoint.
- **Owner requests**: anything the Owner asked for in the run's argument or at the checkpoint ("rewrite Highlight 2", "drop artifact X").

An item fixes a gap the sources show; an unchanged entry yields an empty list.

## Item shapes

Each item is one of: add a Highlight; add, swap or drop a Code Artifact on a Highlight; reword one named field; change the Role's `repos`; replace the Thumbnail. Show each with its before and after, its source, and word counts for any capped field it touches. The baseline's Highlight and Code Artifact counts plus the items still fit the caps.

A non-empty Resume diff always brings one more item: set `resumeBullets` to the live bullets. It is written even when the Owner declines every other Resume item, so the declined bullets are not proposed again.
