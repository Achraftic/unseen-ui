import Image from "next/image";
import Link from "next/link";
import { ExternalLink, } from "lucide-react";
import { Button } from "@/components/ui/button";
import { templates } from "@/lib/source";
import {
  NextJs,
  React,
  TailwindCSS,
  FramerDark,
  ShadcnUI,
  Supabase,
  GitHubDark,
} from "developer-icons";
import { cn } from "@/lib/utils";

export default function TemplatesPage() {
  const icons = {
    nextjs: NextJs,
    reactjs: React,
    tailwindcss: TailwindCSS,
    "framer-motion": FramerDark,
    "shadcn-ui": ShadcnUI,
    supabase: Supabase,
  } as const;

  type Tech = keyof typeof icons;

  return (
    <main className="min-h-screen">
      <section className="border-b px-6 py-16 md:py-24">
        <div className="mx-auto max-w-5xl text-center">
          <h1 className="font-bold text-4xl tracking-tight md:text-5xl lg:text-6xl">Templates</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground md:text-xl">
            Production-ready UI templates for your next project. Landing pages, dashboards,
            authentication flows, and more.
          </p>
        </div>
      </section>

      <section className="px-6 py-12 md:py-16">
        <div className="mx-auto">
          {templates.map((template, index) => {
            const title = template.title || "Untitled";
            const description = template.description || "";
            const image = template.image || "";
            const techStack = (template.techStack || []) as Tech[];
            const githubUrl = template.githubUrl || "#";
            const previewUrl = template.previewUrl;

            return (
              <div
                key={`template-${index}`}
                className={cn(
                  "flex justify-center",
                  index !== templates.length - 1 ? "border-t" : "border-y",
                )}>
                <div className="group relative max-w-6xl overflow-hidden border border-y-0 bg-card">
                  <div className="grid gap-6 p-3 md:grid-cols-2 md:gap-8">
                    <div className="flex flex-col justify-center space-y-4 py-4 md:px-4">
                      <h3 className="font-medium text-2xl tracking-tight md:text-3xl">{title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{description}</p>

                      <div className="flex flex-wrap gap-2">
                        {techStack.map((tech) => {
                          const IconComponent = icons[tech];
                          const iconToInvert = ["shadcn-ui", "framer-motion"];
                          return (
                            <div key={tech}>
                              <IconComponent
                                className={cn(
                                  iconToInvert.includes(tech) && "invert-0 dark:invert-100",
                                )}
                                size={30}
                              />
                            </div>
                          );
                        })}
                      </div>

                      <div className="flex flex-wrap gap-3 pt-2">
                        <Button asChild variant="default">
                          <Link href={githubUrl} target="_blank" rel="noopener noreferrer">
                            <GitHubDark className="mr-2 size-4" />
                            View on GitHub
                          </Link>
                        </Button>

                        {previewUrl && (
                          <Button asChild variant="secondary">
                            <Link href={previewUrl} target="_blank" rel="noopener noreferrer">
                              <ExternalLink className="mr-2 size-4" />
                              Live Preview
                            </Link>
                          </Button>
                        )}
                      </div>
                    </div>

                    {image && (
                      <div className="relative aspect-video overflow-hidden rounded-md">
                        <Image src={image} alt={title} fill className="object-cover" />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
