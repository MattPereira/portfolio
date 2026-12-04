import { socials, type SocialId } from "@/content/site";
import { socialIcons } from "@/components/social-icons";
import { cn } from "@/lib/utils";

export function SocialLinks({
  className,
  iconClassName,
  linkClassName,
  exclude = [],
}: {
  className?: string;
  iconClassName?: string;
  linkClassName?: string;
  exclude?: SocialId[];
}) {
  return (
    <ul className={cn("flex items-center gap-3", className)}>
      {socials.filter(({ id }) => !exclude.includes(id)).map(({ id, label, href }) => {
        const Icon = socialIcons[id];
        return (
          <li key={id}>
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className={cn(
                "inline-flex items-center justify-center rounded-full transition-colors hover:text-muted-foreground dark:hover:text-primary",
                linkClassName,
              )}
            >
              <Icon className={cn("size-7", iconClassName)} />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
