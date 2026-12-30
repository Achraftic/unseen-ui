import Link from "next/link";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { PrimaryButton } from "@/components/features/brand/primary-btn";
import { SecondaryButton } from "@/components/features/brand/secondary-btn";
import {
  NextJs,
  React as ReactIcon,
  TailwindCSS,
  FramerDark,
  ShadcnUI,
  Supabase,
  GitHubDark,
} from "developer-icons";
import type { TemplateProject } from "@/data/templates-data";
import { cn } from "@/lib/utils";

const icons = {
  nextjs: NextJs,
  reactjs: ReactIcon,
  react: ReactIcon,
  tailwindcss: TailwindCSS,
  "framer-motion": FramerDark,
  "shadcn-ui": ShadcnUI,
  supabase: Supabase,
} as const;

type TechKey = keyof typeof icons;

export interface TemplateCardProps {
  readonly template: TemplateProject;
  readonly className?: string;
}

export function TemplateCard({ template, className }: TemplateCardProps) {
  const { title, description, image, techStack, previewUrl, githubUrl } = template;

  return (
    <div
      className={cn(
        "border-border bg-card text-card-foreground overflow-hidden rounded-2xl border shadow-2xs",
        className,
      )}>
      <div className="grid gap-6 p-6 md:grid-cols-2 md:gap-8 md:p-8">
        {/* Details & Actions */}
        <div className="flex flex-col justify-center space-y-4">
          <h2 className="text-2xl font-medium tracking-tight md:text-3xl">{title}</h2>
          <p className="text-muted-foreground leading-relaxed">{description}</p>

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-2">
            {techStack.map((tech) => {
              const IconComponent = icons[tech as TechKey];
              const shouldInvert = ["shadcn-ui", "framer-motion", "nextjs"];
              return (
                <div
                  key={tech}
                  className="border-border bg-muted/50 text-foreground flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium">
                  {IconComponent && (
                    <IconComponent
                      aria-hidden="true"
                      className={`size-3.5 ${shouldInvert.includes(tech) ? "dark:invert" : ""}`}
                    />
                  )}
                  <span className="capitalize">{tech.replace("-", " ")}</span>
                </div>
              );
            })}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            {githubUrl && (
              <SecondaryButton asChild size="sm">
                <Link
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gap-1.5">
                  <GitHubDark className="size-3.5 dark:invert" aria-hidden="true" />
                  <span>GitHub</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </Link>
              </SecondaryButton>
            )}
            {previewUrl && (
              <PrimaryButton asChild size="sm">
                <Link
                  href={previewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gap-1.5">
                  <span>Live Preview</span>
                  <ExternalLink className="size-3.5" aria-hidden="true" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </Link>
              </PrimaryButton>
            )}
          </div>
        </div>

        {/* Static Clean Image (No hover jitter) */}
        <div className="border-border bg-muted relative h-72 w-full overflow-hidden rounded-xl border sm:h-96 md:h-full md:min-h-[380px] lg:min-h-[440px]">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover object-top"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
      </div>
    </div>
  );
}

export default TemplateCard;
