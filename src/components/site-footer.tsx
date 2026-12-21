import { owner } from "@/content/site";
import { monoLabelClass, socialIconButtonClass } from "@/components/class-names";
import { SocialLinks } from "@/components/social-links";

export function SiteFooter() {
  // oxlint-disable-next-line react/purity -- Server Component: renders once per request, never re-renders
  const year = new Date().getFullYear();
  return (
    <footer className="mt-auto border-t py-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 sm:flex-row sm:justify-between">
        <p className={monoLabelClass}>
          © {year} {owner.name}
        </p>
        <SocialLinks iconClassName="size-6" linkClassName={socialIconButtonClass} />
      </div>
    </footer>
  );
}
