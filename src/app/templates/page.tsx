import Image from "next/image";
import Link from "next/link";
import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { templates } from "@/lib/source";

export default function TemplatesPage() {
  console.log("Templates:", JSON.stringify(templates, null, 2));

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="border-b bg-gradient-to-b from-muted/50 to-background px-6 py-16 md:py-24">
        <div className="mx-auto max-w-5xl text-center">
          <h1 className="font-bold text-4xl tracking-tight md:text-5xl lg:text-6xl">
            Templates
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground md:text-xl">
            Production-ready UI templates for your next project. Landing pages,
            dashboards, authentication flows, and more.
          </p>
        </div>
      </section>

      {/* Templates Grid */}
      <section className="px-6 py-12 md:py-16">
        <div className="mx-auto max-w-6xl space-y-8">
          {templates.map((template, index) => {
            // Access frontmatter directly
            const frontmatter =
              template.frontmatter || template.data || template;
            const title = frontmatter.title || "Untitled";
            const description = frontmatter.description || "";
            const image = frontmatter.image || "";
            const techStack = frontmatter.techStack || [];
            const githubUrl = frontmatter.githubUrl || "#";
            const previewUrl = frontmatter.previewUrl;

            return (
              <div
                key={template.path || template._id || `template-${index}`}
                className="group relative overflow-hidden rounded-2xl border bg-card transition-all hover:shadow-xl"
              >
                <div className="grid gap-6 p-6 md:grid-cols-2 md:gap-8 md:p-8">
                  {/* Left Side - Content */}
                  <div className="flex flex-col justify-center space-y-4">
                    <h3 className="font-bold text-2xl tracking-tight md:text-3xl">
                      {title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {description}
                    </p>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2">
                      {techStack.map((tech: string) => (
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
                          href={githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Github className="mr-2 size-4" />
                          View on GitHub
                        </Link>
                      </Button>
                      {previewUrl && (
                        <Button asChild variant="secondary">
                          <Link
                            href={previewUrl}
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
                  {image && (
                    <div className="relative aspect-video overflow-hidden rounded-xl bg-muted md:aspect-[4/3]">
                      <Image
                        src={image}
                        alt={title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
