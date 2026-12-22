# Portfolio

A personal portfolio site for its Owner. Its content is the source of truth: generated at authoring time from the Resume and Code Artifacts, and reviewed by the Owner.

## Language

### People

**Owner**:
The person the portfolio presents.
_Avoid_: User, author, profile, me

**Headline**:
The Owner's one-line professional title, shown on the landing page.
_Avoid_: Role, title

**Role**:
A position the Owner has held at an employer, shown under Experience.
_Avoid_: Job, position

**Target Role**:
A kind of position the Owner is looking for next, ranked by preference. Unlike a Role, the Owner hasn't held it.
_Avoid_: Role (unqualified), desired job, Headline

### Sources

**Repo README**:
The README of a repo linked from a Project or Proof Link; read to find that entry's Thumbnail, and as a source when a Project's Detail Page is generated.
_Avoid_: Project README, README (unqualified)

**Resume**:
The Owner's resume, kept in the portfolio and edited by the Owner; served from the site as a page and a PDF. Read (never written) when Roles and Projects are generated. The lowest rung of the Fidelity Ladder.
_Avoid_: CV

**Resume Summary**:
The paragraph that opens the Resume, written for recruiters. Separate from the landing page's tagline.
_Avoid_: Summary (unqualified), objective, bio

**Skills**:
The Resume's own lines of comma-separated tools and technologies, grouped by area and listed under Skills. Stored in the Resume, not derived from Roles or Projects.
_Avoid_: Technologies, tools

**Resume Bullet**:
One line of the Resume listed under a Role, Project, or Credential. Under a Role or Project it seeds at most one Highlight; under a Credential it is shown verbatim. A Role or Project with a Detail Page stores its Resume Bullets as of its last generation, including ones dropped for lack of a public Code Artifact, so a re-run doesn't propose a Resume Bullet the Owner declined again.
_Avoid_: Bullet (unqualified), point

**Candidate Bullet**:
A proposed Resume Bullet for a Role or Project, backed by a Highlight or Code Artifact, that the Owner hasn't added to the Resume yet.
_Avoid_: Suggestion, draft bullet

**Code Artifact**:
A public repo, PR, or commit by the Owner that backs a claim in the portfolio. The portfolio stores its title as of authoring time. The highest rung of the Fidelity Ladder.
_Avoid_: Contribution, link

**Fidelity Ladder**:
The three levels of detail the Owner's work is described at: Resume, then portfolio, then Code Artifacts. Each level summarises the one above it.

### Content

**Section**:
A titled block on the page with its own anchor: Experience, Projects, Videos, Hackathons, or Education.
_Avoid_: Page, panel

**Project**:
A piece of the Owner's work listed under Projects, always linked to a GitHub repo.
_Avoid_: App, repo

**Summary**:
The one line of text on a Role or Project row. A Role's Summary states what the Owner owned there; it is not a list of the Role's Highlights.
_Avoid_: Description, tagline, blurb

**Detail Page**:
A page of its own for one Role or Project, made of Highlights.
_Avoid_: Case study, project page

**Markdown Twin**:
A Detail Page or the Resume rendered as Markdown for LLMs, served at the page's path plus `.md` and listed in `/llms.txt`.
_Avoid_: Markdown version, .md page

**Agent View**:
The current page shown as the text an agent would fetch: `/llms.txt` on the home page, the Markdown Twin elsewhere. A reader reaches it with the Human / Agent mode in the settings menu.
_Avoid_: Raw mode, LLM mode

**Highlight**:
One claim on a Detail Page, backed by the Code Artifacts listed under it.
_Avoid_: Bullet, achievement

**Video**:
A YouTube video by the Owner listed under Videos.

**Credential**:
A course, certification, or degree the Owner completed, listed under Education.
_Avoid_: Degree, Course, School

**Hackathon Win**:
An award the Owner won at a hackathon, backed by one or more Proof Links.
_Avoid_: Hackathon, entry

**Proof Link**:
A link that backs a Hackathon Win's claim, such as its code, writeup, or on-chain artifact.
_Avoid_: Link, source

### Images

**Thumbnail**:
The image shown on a Project, Hackathon Win, or Video row.
_Avoid_: Preview, cover

**Hero**:
The image a Repo README shows at its top; preferred as that entry's Thumbnail.
_Avoid_: Banner, header image

**Social Image**:
The image link previews show when the site is shared.
_Avoid_: Thumbnail, OG image
