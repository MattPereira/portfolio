# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- Hiring teams evaluating Matt Pereira for a software engineering Role.
- Potential clients and collaborators evaluating his work and fit.
- Engineering peers exploring what he built and how he built it.

Audience priority is open.

## Product Purpose

Show what Matt has owned, built, and shipped. Readers can understand the scope of his work, inspect its evidence, and reach him when they want to discuss it.

## Positioning

The portfolio connects Resume claims to public code. The Fidelity Ladder gives readers three levels of detail: the Resume summarizes the portfolio, and the portfolio explains the work behind the repos, pull requests, and commits.

## Operating Context

The Owner edits the live Resume in Google Docs. Role and Project content is generated at authoring time from the live Resume and Code Artifacts, then reviewed by the Owner and committed. Resume Snapshots are historical records. The site serves the committed content without calling an LLM at build time or runtime.

## Capabilities and Constraints

- Readers can browse Experience, Projects, Videos, Hackathons, and Education, open the Resume, and find contact links.
- Roles and Projects have Detail Pages. Each Highlight links to the Code Artifacts that support its claim. Projects link to a GitHub repo, and Hackathon Wins carry Proof Links.
- A Role Summary states what the Owner owned. Detail Pages carry the individual Highlights. Use the terms in [GLOSSARY.md](./GLOSSARY.md).

## Evidence on Hand

- Owner profile, Resume and contact links, portrait, and Social Image in [site content](./src/content/site.ts) and [public assets](./public/).
- Role and Project Highlights and their Code Artifacts in [Roles](./src/content/roles/) and [Projects](./src/content/projects/).
- [Videos](./src/content/videos.ts), [Hackathon Wins](./src/content/hackathon-wins.ts) with Proof Links, and [Credentials](./src/content/credentials.ts).

## Product Principles

- Make ownership clear so readers can tell what Matt did.
- Let readers go from a short summary to the evidence behind each claim.
- Ground claims in the live Resume and Code Artifacts. Keep the Owner in control of what gets published.
