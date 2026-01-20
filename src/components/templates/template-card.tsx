import Image from "next/image";
import Link from "next/link";
import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { TemplateProject } from "@/data/templates-data";
import { cn } from "@/lib/utils";

interface TemplateCardProps {
  template: TemplateProject;
  className?: string;
}

export function TemplateCard({ template, className }: TemplateCardProps) {
  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-2xl border bg-card transition-all hover:shadow-xl",
        className,
      )}
    >
      <div className="grid gap-6 p-6 md:grid-cols-2 md:gap-8 md:p-8">
        {/* Left Side - Content */}
        <div className="flex flex-col justify-center space-y-4">
          <h3 className="font-bold text-2xl tracking-tight md:text-3xl">
            {template.title}
          </h3>
          <p className="text-muted-foreground leading-relaxed">
            {template.description}
          </p>

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-2">
            {template.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full bg-primary/10 px-3 py-1 font-medium text-primary text-xs"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Buttons */}
          <div className="flex flex-wrap gap-3 pt-2">
            <Button asChild variant="default">
              <Link
                href={template.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github className="mr-2 size-4" />
                View on GitHub
              </Link>
            </Button>
            {template.previewUrl && (
              <Button asChild variant="secondary">
                <Link
                  href={template.previewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="mr-2 size-4" />
                  Live Preview
                </Link>
              </Button>
            )}
          </div>
        </div>

        {/* Right Side - Image */}
        <div className="relative aspect-video overflow-hidden rounded-xl bg-muted md:aspect-[4/3]">
          <Image
            src={template.image}
            alt={template.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
        </div>
      </div>
    </div>
  );
}
