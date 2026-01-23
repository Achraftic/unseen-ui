import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";
import Logo from "@/components/shared/logo";
import { BookOpen, LayoutTemplate } from "lucide-react";
import { GitHubDark, } from "developer-icons";

/**
 * Shared layout configurations
 *
 * you can customise layouts individually from:
 * Home Layout: app/(home)/layout.tsx
 * Docs Layout: app/docs/layout.tsx
 */
export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <div className="flex items-center gap-2 text-foreground">
          <Logo className="size-6" />
          <h1 className="font-medium text-lg">ShadowUi</h1>
        </div>
      ),
    },
    // see https://fumadocs.dev/docs/ui/navigation/links
    links: [
      {
        text: "Docs",
        url: "/docs",
        icon: <BookOpen />,
      },
      {
        text: "Templates",
        url: "/templates",
        icon: <LayoutTemplate />,
      },
      {
        type: "icon",
        text: "GitHub",
        url: "https://github.com/Achraftic/ShadowUI",
        icon: <GitHubDark className="dark:invert-100" />,
        external: true,
      },
    ],
  };
}
