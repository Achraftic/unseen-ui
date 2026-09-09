import Link from "next/link";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NextJs, React, TailwindCSS, FramerDark, ShadcnUI, Supabase } from "developer-icons";
import { cn } from "@/lib/utils";

interface Template {
  title: string;
  description: string;
  image: string;
  techStack: string[];
  githubUrl: string;
  previewUrl: string;
}

const templates: Template[] = [
  {
    title: "Admin Dashboard",
    description:
      "Interactive admin dashboard with real-time charts, data tables, analytics widgets, and user management. Built for monitoring and managing your applications.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop",
    techStack: ["nextjs", "tailwindcss", "framer-motion", "shadcn-ui"],
    githubUrl: "https://github.com/example/admin-dashboard",
    previewUrl: "https://admin-dashboard-demo.vercel.app",
  },
  {
    title: "Authentication Pages",
    description:
      "Complete authentication suite including sign in, sign up, password recovery, and multi-factor authentication flows.",
    image:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&h=500&fit=crop",
    techStack: ["nextjs", "tailwindcss", "shadcn-ui", "supabase"],
    githubUrl: "https://github.com/example/auth-pages",
    previewUrl: "https://auth-pages-demo.vercel.app",
  },
  {
    title: "Startup Landing Page",
    description:
      "High-converting landing page template designed for SaaS startups with hero section, feature showcases, pricing tables, and testimonials.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop",
    techStack: ["nextjs", "tailwindcss", "framer-motion", "shadcn-ui"],
    githubUrl: "https://github.com/example/startup-landing",
    previewUrl: "https://startup-landing-demo.vercel.app",
  },
];

export const metadata = {
  title: "Templates - ShadowUI",
  description:
    "Production-ready UI templates for your next project. Landing pages, dashboards, authentication flows, and more.",
};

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
      <section className="px-6 py-16 md:py-24">
        <div className="mx-auto max-w-5xl text-center">
          <h1 className="font-medium text-4xl tracking-tight md:text-5xl lg:text-6xl">
            Templates
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground md:text-xl">
            Production-ready UI templates for your next project. Landing pages,
            dashboards, authentication flows, and more.
          </p>
        </div>
      </section>

      <section className="px-6 py-12 md:py-16">
        <div className="mx-auto max-w-6xl space-y-8">
          {templates.map((template, index) => {
            const title = template.title;
            const description = template.description;
            const image = template.image;
            const techStack = template.techStack as Tech[];
            const previewUrl = template.previewUrl;

            return (
              <div
                key={`template-${index}`}
                className="overflow-hidden rounded-xl border bg-card shadow-sm"
              >
                <div className="grid gap-6 p-6 md:grid-cols-2 md:gap-8">
                  <div className="flex flex-col justify-center space-y-4">
                    <h3 className="font-medium text-2xl tracking-tight">
                      {title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {techStack.map((tech) => {
                        const IconComponent = icons[tech];
                        return (
                          <div
                            key={tech}
                            className="flex items-center gap-1.5 rounded-md border bg-muted/50 px-2.5 py-1 text-xs font-medium text-foreground"
                          >
                            {IconComponent && <IconComponent className="size-3.5" />}
                            <span>{tech}</span>
                          </div>
                        );
                      })}
                    </div>

                    <div className="pt-2">
                      <Button asChild size="sm">
                        <Link
                          href={previewUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="gap-1.5"
                        >
                          Live Preview
                          <ExternalLink className="size-3.5" />
                        </Link>
                      </Button>
                    </div>
                  </div>

                  <div className="relative aspect-video overflow-hidden rounded-lg border bg-muted">
                    <Image
                      src={image}
                      alt={title}
                      fill
                      className="object-cover transition-transform duration-300 hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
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
