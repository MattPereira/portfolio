// PROTOTYPE (#13): three Detail Page variants, swapped by ?variant=. Never merge to main.
// Every variant renders Roles and Projects through one template, so flipping between
// /prototype-detail/role/balancer and /prototype-detail/project/scaffold-balancer-v3 answers "can they share it?".
//   A: aihero article (the-home-repo-pattern): meta line, title, lede, byline/actions, "On this page", prose.
//   B: case study: header band, sticky facts sidebar (dates, stack, links) beside the prose.
//   C: evidence ledger: short lede, then every Code Artifact as a filterable-looking table, grouped by highlight.

/* eslint-disable @next/next/no-img-element -- prototype */

import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { ProtoStyle } from "@/components/proto-style";
import type { CodeArtifact, Detail } from "./prototype-detail-data";

export const detailVariants = [
  { key: "d", name: "B header + A body (refined)" },
  { key: "a", name: "aihero article" },
  { key: "b", name: "case study + facts sidebar" },
  { key: "c", name: "evidence ledger" },
];

const tag = "font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground";
const outline =
  "inline-flex h-[46px] items-center gap-2 rounded-[9px] border border-foreground/20 px-5 text-[15px] font-medium transition-colors hover:border-foreground/40 hover:bg-secondary";
const primary =
  "inline-flex h-[46px] items-center gap-2 rounded-[9px] bg-primary px-5 text-[15px] font-bold text-primary-foreground transition-colors hover:bg-accent";

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");
const kindLabel = (d: Detail) => (d.kind === "role" ? "Role" : "Project");

function Icon({ src, className }: { src: string; className: string }) {
  return (
    <div className={`flex shrink-0 items-center justify-center rounded-[9px] bg-white p-2 ${className}`}>
      <img src={src} alt="" className="size-full object-contain" />
    </div>
  );
}

function Back() {
  return (
    <Link href="/#experience" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
      <ArrowLeft className="size-4" /> Back
    </Link>
  );
}

function Artifact({ a }: { a: CodeArtifact }) {
  return (
    <a
      href={a.url}
      target="_blank"
      rel="noreferrer"
      className="group flex items-center gap-3 rounded-[9px] border bg-card px-3 py-2 text-[15px] hover:border-foreground/30"
    >
      <span className="rounded bg-secondary px-1.5 font-mono text-[11px]">{a.kind}</span>
      <span className="min-w-0 flex-1 truncate group-hover:underline">{a.title}</span>
      <span className="hidden font-mono text-xs text-muted-foreground sm:inline">{a.repo}</span>
      <ArrowUpRight className="size-4 shrink-0 text-muted-foreground" />
    </a>
  );
}

function Prose({ d }: { d: Detail }) {
  return (
    <div className="space-y-12">
      {d.highlights.map(h => (
        <section key={h.heading} id={slugify(h.heading)} className="scroll-mt-24 space-y-4">
          <h2 className="font-heading text-2xl font-bold tracking-[-0.03em]">{h.heading}</h2>
          <p className="text-[17px] leading-[1.75] text-foreground/85">{h.body}</p>
          {h.artifacts.length > 0 && (
            <ul className="space-y-2">
              {h.artifacts.map(a => (
                <li key={a.url}>
                  <Artifact a={a} />
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </div>
  );
}

function Toc({ d }: { d: Detail }) {
  return (
    <nav className="space-y-3">
      <p className={tag}>On this page</p>
      <ul className="space-y-2 border-l text-sm">
        {d.highlights.map(h => (
          <li key={h.heading}>
            <a href={`#${slugify(h.heading)}`} className="-ml-px block border-l border-transparent pl-3 text-muted-foreground hover:border-foreground hover:text-foreground">
              {h.heading}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function VariantA({ d }: { d: Detail }) {
  const primaryLink = d.links[0];
  return (
    <article className="mx-auto max-w-6xl px-4 py-12 lg:py-20">
      <div className="mx-auto max-w-3xl">
        <Back />
        <p className={`${tag} mt-8`}>
          {kindLabel(d)} · {d.subtitle}
          {d.dates && <> · {d.dates}</>}
        </p>
        <h1 className="mt-3 font-heading text-[40px] font-bold leading-[1.08] tracking-[-0.03em] sm:text-[52px]">
          {d.title}
        </h1>
        <p className="mt-5 text-[19px] leading-[1.6] text-foreground/70">{d.summary}</p>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-y py-4">
          <div className="flex items-center gap-3">
            <Icon src={d.icon} className="size-10" />
            <div className="text-sm">
              <p className="font-semibold">{d.subtitle}</p>
              <p className="text-muted-foreground">{d.stack.slice(0, 4).join(" · ")}</p>
            </div>
          </div>
          {primaryLink && (
            <a href={primaryLink.url} target="_blank" rel="noreferrer" className={outline}>
              {primaryLink.label} <ArrowUpRight className="size-4" />
            </a>
          )}
        </div>
      </div>
      <div className="mx-auto mt-12 grid max-w-3xl gap-12 lg:max-w-none lg:grid-cols-[1fr_minmax(0,48rem)_1fr]">
        <div className="hidden lg:block" />
        <Prose d={d} />
        <aside className="order-first lg:order-none">
          <div className="lg:sticky lg:top-24">
            <Toc d={d} />
          </div>
        </aside>
      </div>
    </article>
  );
}

function VariantB({ d }: { d: Detail }) {
  return (
    <article>
      <header className="border-b bg-card">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-12 lg:flex-row lg:items-center lg:py-16">
          <Icon src={d.icon} className="size-24 p-3" />
          <div className="space-y-3">
            <Back />
            <p className={tag}>{kindLabel(d)}</p>
            <h1 className="font-heading text-4xl font-bold tracking-[-0.03em] sm:text-5xl">{d.title}</h1>
            <p className="text-xl text-foreground/70">{d.subtitle}</p>
          </div>
        </div>
      </header>
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-12 lg:grid-cols-[1fr_280px]">
        <div className="space-y-12">
          <p className="text-[19px] leading-[1.6]">{d.summary}</p>
          <Prose d={d} />
        </div>
        <aside className="order-first lg:order-none">
          <dl className="space-y-6 rounded-[13px] border bg-card p-6 lg:sticky lg:top-24">
            {d.dates && (
              <div>
                <dt className={tag}>Dates</dt>
                <dd className="mt-1 font-medium">{d.dates}</dd>
              </div>
            )}
            <div>
              <dt className={tag}>Stack</dt>
              <dd className="mt-2 flex flex-wrap gap-1.5">
                {d.stack.map(s => (
                  <span key={s} className="rounded-md bg-secondary px-2 py-0.5 text-sm">
                    {s}
                  </span>
                ))}
              </dd>
            </div>
            <div>
              <dt className={tag}>Code Artifacts</dt>
              <dd className="mt-1 font-heading text-3xl font-bold">
                {d.highlights.reduce((n, h) => n + h.artifacts.length, 0)}
              </dd>
            </div>
            <div className="flex flex-col gap-2">
              {d.links.map(l => (
                <a key={l.url} href={l.url} target="_blank" rel="noreferrer" className={`${primary} justify-center`}>
                  {l.label} <ArrowUpRight className="size-4" />
                </a>
              ))}
            </div>
          </dl>
        </aside>
      </div>
    </article>
  );
}

function VariantC({ d }: { d: Detail }) {
  const rows = d.highlights.flatMap(h => h.artifacts.map(a => ({ ...a, highlight: h.heading })));
  return (
    <article className="mx-auto max-w-5xl px-4 py-12 lg:py-20">
      <Back />
      <div className="mt-8 flex items-start gap-5">
        <Icon src={d.icon} className="size-16" />
        <div>
          <p className={tag}>
            {kindLabel(d)} · {d.subtitle}
            {d.dates && <> · {d.dates}</>}
          </p>
          <h1 className="mt-2 font-heading text-4xl font-bold tracking-[-0.03em]">{d.title}</h1>
        </div>
      </div>
      <p className="mt-6 max-w-3xl text-[17px] leading-[1.7] text-foreground/80">{d.summary}</p>
      <ul className="mt-8 grid gap-4 sm:grid-cols-3">
        {d.highlights.map(h => (
          <li key={h.heading} className="rounded-[13px] border bg-card p-4">
            <h2 className="font-bold">{h.heading}</h2>
            <p className="mt-1 text-sm text-foreground/70">{h.body}</p>
          </li>
        ))}
      </ul>
      <div className="mt-12 overflow-hidden rounded-[13px] border bg-card">
        <div className="flex items-center justify-between border-b px-4 py-3">
          <p className={tag}>Code Artifacts ({rows.length})</p>
          <div className="flex gap-2">
            {["All", ...new Set(rows.map(r => r.repo))].map((r, i) => (
              <span key={r} className={`rounded-md px-2 py-0.5 font-mono text-xs ${i === 0 ? "bg-primary text-primary-foreground" : "bg-secondary"}`}>
                {r}
              </span>
            ))}
          </div>
        </div>
        <table className="w-full text-left text-[15px]">
          <thead className={tag}>
            <tr className="border-b">
              <th className="px-4 py-2 font-medium">Kind</th>
              <th className="px-4 py-2 font-medium">Title</th>
              <th className="hidden px-4 py-2 font-medium md:table-cell">Highlight</th>
              <th className="hidden px-4 py-2 font-medium sm:table-cell">Repo</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {rows.map(r => (
              <tr key={r.url} className="hover:bg-secondary">
                <td className="px-4 py-3 font-mono text-xs">{r.kind}</td>
                <td className="px-4 py-3">
                  <a href={r.url} target="_blank" rel="noreferrer" className="hover:underline">
                    {r.title}
                  </a>
                </td>
                <td className="hidden px-4 py-3 text-muted-foreground md:table-cell">{r.highlight}</td>
                <td className="hidden px-4 py-3 font-mono text-xs text-muted-foreground sm:table-cell">{r.repo}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </article>
  );
}

// Owner feedback: B's header band (Back on its own row, link buttons inside the band), A's body, no "On this page".
function VariantD({ d }: { d: Detail }) {
  return (
    <article>
      <header className="border-b bg-card">
        <div className="mx-auto max-w-6xl px-4 pt-6 pb-12 lg:pb-16">
          <Back />
          <div className="mt-8 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
              <Icon src={d.icon} className="size-24 p-3" />
              <div className="space-y-3">
                <p className={tag}>
                  {kindLabel(d)}
                  {d.dates && <> · {d.dates}</>}
                </p>
                <h1 className="font-heading text-4xl font-bold tracking-[-0.03em] sm:text-5xl">{d.title}</h1>
                <p className="text-xl text-foreground/70">{d.subtitle}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              {d.links.map((l, i) => (
                <a key={l.url} href={l.url} target="_blank" rel="noreferrer" className={i === 0 ? primary : outline}>
                  {l.label} <ArrowUpRight className="size-4" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </header>
      <div className="mx-auto max-w-3xl px-4 py-12 lg:py-16">
        <p className="text-[19px] leading-[1.6] text-foreground/70">{d.summary}</p>
        <p className="mt-4 text-sm text-muted-foreground">{d.stack.join(" · ")}</p>
        <div className="mt-12">
          <Prose d={d} />
        </div>
      </div>
    </article>
  );
}

export function PrototypeDetail({ d, variant }: { d: Detail; variant: string }) {
  return (
    <>
      <ProtoStyle variant="d" />
      {variant === "b" ? (
        <VariantB d={d} />
      ) : variant === "c" ? (
        <VariantC d={d} />
      ) : variant === "a" ? (
        <VariantA d={d} />
      ) : (
        <VariantD d={d} />
      )}
    </>
  );
}
