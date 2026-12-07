# Matt Pocock's Approach to Programming

Primary sources only: his own articles (aihero.dev, totaltypescript.com) and his `mattpocock/skills` repo. Gathered 2026-12-06. Skills cited from GitHub `main`; content cross-checked against local copy v1.3.2.

## TL;DR

1. **The codebase steers AI more than the prompt does.** Fix the code, not the prompt.
2. **Deep modules.** Lots of behaviour behind a small interface. You own the interface, AI owns the implementation, tests keep it honest.
3. **Feedback loops are everything.** Types, tests, hooks, CI, dev server. Every change gets checked automatically.
4. **Test behaviour at public seams.** No mocking your own code. Mock only system boundaries.
5. **Tracer bullets and vertical slices.** One red→green slice at a time, end to end. Never build layer by layer.
6. **Align before you build.** Grill the plan, agree a shared domain language (GLOSSARY + sparing ADRs), then spec, tickets, implement.
7. **Debug with a loop, not a theory.** First a tight, deterministic command that goes red, then hypotheses.
8. **Protect the context window.** Keep AGENTS.md tiny, use progressive disclosure, fresh context per task, stay in the smart zone.
9. **TS is "JavaScript with types".** Default to `type`, ban `any`, skip enums, validate untrusted input with Zod, derive only tightly related types.
10. **Old principles apply harder to AI.** TDD, tracer bullets, deep modules, DI. AI amplifies them rather than replacing them.

## Principles in detail

### Code design / modules
- Codebase shapes AI output "way more than your prompt or your `AGENTS.md` file" ([AI Hero: codebases AI agents love](https://www.aihero.dev/how-to-make-codebases-ai-agents-love)).
- Deep module = "lots of implementation controlled by a simple interface" (from Ousterhout). Grey box: "You own the interface. AI owns the implementation. Tests keep it honest." ([same](https://www.aihero.dev/how-to-make-codebases-ai-agents-love))
- File system should match your mental map of the system ([same](https://www.aihero.dev/how-to-make-codebases-ai-agents-love)).
- "Good codebases have a few big modules with simple interfaces" ([9 ways AI rewired my brain](https://www.aihero.dev/ways-ai-coding-has-rewired-my-brain)).
- Depth = leverage at the interface, not a ratio of implementation lines to interface lines (he rejects Ousterhout's framing). Payoffs: leverage for callers, locality for maintainers ([codebase-design](https://github.com/mattpocock/skills/blob/main/skills/engineering/codebase-design/SKILL.md)).
- Deletion test: delete the module. If complexity vanishes it was a pass-through; if it spreads to callers it earned its keep ([same](https://github.com/mattpocock/skills/blob/main/skills/engineering/codebase-design/SKILL.md)).
- One adapter = hypothetical seam; two = real. No seam unless something varies across it ([same](https://github.com/mattpocock/skills/blob/main/skills/engineering/codebase-design/SKILL.md)).
- Accept deps (don't create them). Return results (don't mutate). Keep surfaces small ([same](https://github.com/mattpocock/skills/blob/main/skills/engineering/codebase-design/SKILL.md)). Likes Effect.ts for DI with agents ([9 ways](https://www.aihero.dev/ways-ai-coding-has-rewired-my-brain)).
- Prefactor first: "Make the change easy, then make the easy change." Wide refactors go expand → migrate → contract ([to-tickets](https://github.com/mattpocock/skills/blob/main/skills/engineering/to-tickets/SKILL.md)).
- Focus architecture work on hot spots in recent git history (YAGNI) ([improve-codebase-architecture](https://github.com/mattpocock/skills/blob/main/skills/engineering/improve-codebase-architecture/SKILL.md)).
- Review smells baseline from Fowler, e.g. Speculative Generality ("delete it; inline back until a real need shows"), Shotgun Surgery, Middle Man ([code-review](https://github.com/mattpocock/skills/blob/main/skills/engineering/code-review/SKILL.md)).

### Testing / feedback loops
- Tests verify behaviour through public interfaces. A good test "reads like a specification" and survives refactors ([tdd](https://github.com/mattpocock/skills/blob/main/skills/engineering/tdd/SKILL.md)).
- Agree on seams before writing tests. Anti-patterns: implementation-coupled tests, tautological tests, horizontal slicing (all tests first). Red before green, one slice per cycle, refactor during review ([same](https://github.com/mattpocock/skills/blob/main/skills/engineering/tdd/SKILL.md)).
- Mock only at system boundaries (external APIs, time, randomness, sometimes DB/fs). Never your own modules. Prefer SDK-style per-endpoint interfaces ([tdd/mocking.md](https://github.com/mattpocock/skills/blob/main/skills/engineering/tdd/mocking.md)).
- "Raising test boundaries lets you catch more bugs" with agents ([9 ways](https://www.aihero.dev/ways-ai-coding-has-rewired-my-brain)).
- Types are "essentially free feedback for your AI". Add Vitest, Husky pre-commit, lint-staged/Prettier, dev server access. "AI agents don't get frustrated by repetition" ([feedback loops for TS](https://www.aihero.dev/essential-ai-coding-feedback-loops-for-type-script-projects)).
- Debugging: "Build the right feedback loop, and the bug is 90% fixed". Loop must be red-capable, deterministic, fast, agent-runnable. Then minimise, then 3-5 falsifiable ranked hypotheses, change one variable at a time, regression test at a correct seam, tagged debug logs removed ([diagnosing-bugs](https://github.com/mattpocock/skills/blob/main/skills/engineering/diagnosing-bugs/SKILL.md)).
- Prefer deterministic checks (lint rule, hook, CI) to written rules for mechanical mistakes. Coding standards are for judgement calls ([retro](https://github.com/mattpocock/skills/blob/main/skills/engineering/retro/SKILL.md)).

### Working with AI agents
- Real engineering, "not vibe coding". Skills stay small, composable, and easy to adapt rather than frameworks that "own the process" ([skills README](https://github.com/mattpocock/skills)).
- Flow: grill → (prototype) → spec → tickets → implement via TDD → two-axis code review (Standards and Spec, run separately) → retro ([ask-matt](https://github.com/mattpocock/skills/blob/main/skills/engineering/ask-matt/SKILL.md), [code-review](https://github.com/mattpocock/skills/blob/main/skills/engineering/code-review/SKILL.md)). Article version: idea, research, prototype, PRD, kanban, execution, QA ([7 phases](https://www.aihero.dev/my-7-phases-of-ai-development)).
- Grilling: interview relentlessly over a design tree. Facts are the agent's job, decisions are the human's ([grilling](https://github.com/mattpocock/skills/blob/main/skills/productivity/grilling/SKILL.md)). Goal is shared vocabulary "agreed once" ([grill-with-docs article](https://www.aihero.dev/grill-with-docs)).
- Domain language: challenge fuzzy terms and keep GLOSSARY.md free of implementation detail. ADR only when hard to reverse, surprising, and a real trade-off ([domain-modeling](https://github.com/mattpocock/skills/blob/main/skills/engineering/domain-modeling/SKILL.md)).
- Tracer bullets: AI "produces all of the code needed in one leap" and outruns its headlights. Build "a small, end-to-end slice … that touches all the layers" first. Old principles "apply harder to AI than they ever did to humans" ([tracer bullets](https://www.aihero.dev/tracer-bullets)). Tickets are vertical slices that fit one fresh context window and declare their blockers ([to-tickets](https://github.com/mattpocock/skills/blob/main/skills/engineering/to-tickets/SKILL.md)).
- Prototypes are throwaway code that answers one question. Keep them on a branch as a primary source ([prototype](https://github.com/mattpocock/skills/blob/main/skills/engineering/prototype/SKILL.md)).
- Context hygiene: the smart zone is about 150k tokens. Fresh context per ticket, compact at phase boundaries ([ask-matt](https://github.com/mattpocock/skills/blob/main/skills/engineering/ask-matt/SKILL.md)).
- AGENTS.md "as small as possible". Progressive disclosure. No file paths, because stale info "actively _poisons_ the context". Write it by hand ([AGENTS.md guide](https://www.aihero.dev/a-complete-guide-to-agents-md)).
- Writing for agents: context pointers, single source of truth, prune no-ops, leading words. Prompt the positive, because negation primes the banned behaviour ([writing-for-agents](https://github.com/mattpocock/skills/blob/main/skills/productivity/writing-for-agents/SKILL.md)).
- Research against primary sources, cached as cited Markdown in the repo ([research](https://github.com/mattpocock/skills/blob/main/skills/engineering/research/SKILL.md), [7 phases](https://www.aihero.dev/my-7-phases-of-ai-development)).
- Changes need an observed failure, not a hypothetical ([SCOPE.md](https://github.com/mattpocock/skills/blob/main/SCOPE.md)).

### TypeScript / types
- "I like my TypeScript to be just JavaScript with types." No enums in fresh code; use `as const` ([enums](https://www.totaltypescript.com/why-i-dont-like-typescript-enums)).
- `type` by default. `interface` only for object inheritance, where `extends` is faster than `&` ([type vs interface](https://www.totaltypescript.com/type-vs-interface-which-should-you-use)).
- Ban `any` with the ESLint rule. Exceptions: generic constraints, and conditional return types (`as any` plus a unit test) ([any](https://www.totaltypescript.com/any-considered-harmful)).
- Declare return types on top-level functions to help AI understand them, but not on JSX components ([return types](https://www.totaltypescript.com/should-you-declare-return-types)).
- Derive types that must change together; decouple unrelated ones. "Often, it's smarter to do the simple thing" ([deriving vs decoupling](https://www.totaltypescript.com/deriving-vs-decoupling)).
- Zod for untrusted input and for trusted input you don't control. Usually skip it for input you control. "Robustness is the key concern" ([Zod](https://www.totaltypescript.com/when-should-you-use-zod)).

### Learning / teaching
- Learning needs knowledge (from high-trust resources), skills (interactive lessons) and wisdom (other practitioners). "Never trust your parametric knowledge." Separate fluency from storage strength ([teach](https://github.com/mattpocock/skills/blob/main/skills/productivity/teach/SKILL.md)).
- Lessons are single-scoped and tied to the learner's mission. Learning records are tracked like ADRs to stay in the zone of proximal development ([same](https://github.com/mattpocock/skills/blob/main/skills/productivity/teach/SKILL.md)).
- Not verified: his exercise-driven Total TypeScript course style. The skills repo's `scaffold-exercises` suggests it, but I did not read a first-party statement of that philosophy.

## Sources
- https://github.com/mattpocock/skills (README, SCOPE.md; skills: codebase-design, tdd + mocking.md, diagnosing-bugs, grilling, domain-modeling, prototype, research, code-review, to-tickets, retro, improve-codebase-architecture, ask-matt, writing-for-agents, teach). Local copy: `~/.claude/plugins/cache/mattpocock/mattpocock-skills/1.3.2/skills/`
- https://www.aihero.dev/how-to-make-codebases-ai-agents-love
- https://www.aihero.dev/ways-ai-coding-has-rewired-my-brain
- https://www.aihero.dev/essential-ai-coding-feedback-loops-for-type-script-projects
- https://www.aihero.dev/tracer-bullets
- https://www.aihero.dev/my-7-phases-of-ai-development
- https://www.aihero.dev/a-complete-guide-to-agents-md
- https://www.aihero.dev/grill-with-docs
- https://www.totaltypescript.com/why-i-dont-like-typescript-enums
- https://www.totaltypescript.com/type-vs-interface-which-should-you-use
- https://www.totaltypescript.com/any-considered-harmful
- https://www.totaltypescript.com/should-you-declare-return-types
- https://www.totaltypescript.com/deriving-vs-decoupling
- https://www.totaltypescript.com/when-should-you-use-zod
- Not fetched: X/Twitter, YouTube, smart-zone dictionary page (404). Smart-zone figure comes from the ask-matt skill.
