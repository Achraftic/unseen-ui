"use client";

import * as React from "react";
import Link from "next/link";
import { GitHubDark } from "developer-icons";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";
import { Star } from "lucide-react";

function formatStars(count: number): string {
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1).replace(/\.0$/, "")}k`;
  }
  return count.toString();
}

export function GithubStarButton() {
  const [stars, setStars] = React.useState<string>("20");

  React.useEffect(() => {
    // Check cached star count first
    const cached = sessionStorage.getItem(siteConfig.storage.githubStarsCache);
    if (cached) {
      setStars(cached);
      return;
    }

    // Extract repo path e.g. "Achraftic/ShadowUI" or from constants
    const repoMatch = siteConfig.links.github.match(/github\.com\/([^/]+\/[^/]+)/);
    if (!repoMatch) return;

    fetch(`https://api.github.com/repos/${repoMatch[1]}`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch");
        return res.json();
      })
      .then((data) => {
        if (typeof data.stargazers_count === "number" && data.stargazers_count > 0) {
          const formatted = formatStars(data.stargazers_count);
          setStars(formatted);
          sessionStorage.setItem(siteConfig.storage.githubStarsCache, formatted);
        }
      })
      .catch(() => {
        // Fallback remains 20
      });
  }, []);

  return (
    <Button asChild variant="outline" size="sm">
      <Link href={siteConfig.links.github} target="_blank" rel="noreferrer">
        <GitHubDark className="size-3.5 dark:invert" aria-hidden="true" />
        <Star className="size-3.5 text-[#FABF21]" fill="#FABF21" aria-hidden="true" />
        <span className="sr-only">Star {siteConfig.name} on GitHub: </span>
        {stars && <span className="rounded py-0.5 text-xs">{stars}</span>}
        <span className="sr-only"> stars (opens in a new tab)</span>
      </Link>
    </Button>
  );
}
