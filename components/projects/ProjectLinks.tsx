import clsx from "clsx";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/content/types";
import { Button } from "@/components/ui/Button";
import { GitHubIcon } from "@/components/icons/brands";

/**
 * Link rules: "Live site" only when a live URL exists; "GitHub" only for a
 * public repo. A private repo shows nothing. Renders nothing when neither exists.
 */
export function ProjectLinks({ project, primary = false, className = "" }: { project: Project; primary?: boolean; className?: string }) {
  const { live, repo, title } = project;
  const showRepo = repo?.public === true;
  if (!live && !showRepo) return null;

  return (
    <ul aria-label={`${title} links`} className={clsx("flex flex-wrap justify-center gap-2", className)}>
      {live ? (
        <li>
          <Button
            href={live}
            variant={primary ? "solid" : "quiet"}
            className="pr-4"
            trailingIcon={<ArrowUpRight strokeWidth={1.5} className="size-[18px]" />}
          >
            Live site<span className="sr-only">: {title}, opens in a new tab</span>
          </Button>
        </li>
      ) : null}
      {showRepo ? (
        <li>
          <Button href={repo.url} variant="quiet" className="pl-4" leadingIcon={<GitHubIcon />}>
            GitHub<span className="sr-only">: {title}, opens in a new tab</span>
          </Button>
        </li>
      ) : null}
    </ul>
  );
}
