import { TemplateList } from "@/components/site/template-list";

export const metadata = {
  title: "Application Templates | ShadowUI",
  description:
    "Fully assembled layouts and flows built with Next.js, Tailwind CSS, and shadcn/ui. Launch dashboards, auth suites, and SaaS landing pages in minutes.",
};

export default function TemplatesPage() {
  return (
    <main className="min-h-screen">
      <section className="px-6 py-16 md:py-24">
        <div className="mx-auto max-w-5xl text-center">
          <h1 className="font-medium text-4xl tracking-tight sm:text-5xl">Application Templates</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Fully assembled layouts and complete application flows. Built with Next.js, Tailwind
            CSS, and shadcn/ui to help you ship modern web apps in minutes.
          </p>
        </div>
      </section>

      <section className="px-6 py-12 md:py-16">
        <TemplateList />
      </section>
    </main>
  );
}
