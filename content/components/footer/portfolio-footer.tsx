/**
 * @title "Editorial Portfolio Footer"
 * @description "Minimal editorial portfolio footer with interactive CTA headline, local time widget, and back to top anchor."
 * @new
 */

"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const NAV_LINKS = [
  { name: "Overview", href: "#" },
  { name: "Selected Work", href: "#" },
  { name: "Design System", href: "#" },
  { name: "Writing", href: "#" },
];

const SOCIAL_LINKS = [
  { name: "Twitter / X", href: "https://x.com" },
  { name: "GitHub", href: "https://github.com" },
  { name: "LinkedIn", href: "https://linkedin.com" },
  { name: "ReadCV", href: "https://read.cv" },
];

export default function PortfolioFooter() {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }),
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="text-foreground relative w-full overflow-hidden rounded-2xl p-4 sm:p-6 md:p-8 lg:p-10">
      <div className="relative z-10">
        {/* Large interactive CTA */}
        <div className="group hover:text-muted-foreground mb-10 inline-flex flex-wrap items-center gap-3 font-serif text-5xl tracking-tight transition-colors sm:text-6xl">
          <a href="#contact" className="cursor-pointer uppercase">
            Get In Touch
          </a>
          <ArrowUpRight className="size-16 transition-transform duration-300 group-hover:translate-x-1.5 group-hover:-translate-y-1.5 sm:size-18" />
        </div>

        {/* Directory columns */}
        <div className="grid grid-cols-1 gap-8 text-sm sm:grid-cols-3 sm:gap-12">
          {/* Navigate */}
          <div className="space-y-2">
            <p className="text-muted-foreground text-xs font-semibold tracking-wider uppercase">
              Navigate
            </p>
            <ul className="space-y-1.5">
              {NAV_LINKS.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="text-foreground/80 hover:text-foreground transition-colors hover:underline">
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div className="space-y-2">
            <p className="text-muted-foreground text-xs font-semibold tracking-wider uppercase">
              Connect
            </p>
            <ul className="space-y-1.5">
              {SOCIAL_LINKS.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-foreground/80 hover:text-foreground transition-colors hover:underline">
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Location & Time */}
          <div className="space-y-2 sm:col-span-1">
            <p className="text-muted-foreground text-xs font-semibold tracking-wider uppercase">
              Location
            </p>
            <div className="text-foreground/80 space-y-1 text-sm">
              <p className="flex items-center gap-2">
                <span className="text-muted-foreground">Local time:</span>
                <span className="font-mono text-xs">{time || "12:00:00"}</span>
              </p>
              <p className="flex items-center gap-2">
                <span className="text-muted-foreground">City:</span>
                <span>Marrakech, Morocco</span>
              </p>
              <p className="flex items-center gap-2">
                <span className="text-muted-foreground">Status:</span>
                <span className="text-foreground inline-flex items-center gap-1.5 text-xs">
                  <span className="size-1.5 animate-pulse rounded-full bg-emerald-500" />
                  Available for projects
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom meta row */}
        <div className="text-muted-foreground mt-12 flex flex-col items-center justify-between gap-4 pt-6 text-xs sm:flex-row">
          <p>© {new Date().getFullYear()} Your Name. All rights reserved.</p>

          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={scrollToTop}
            className="text-muted-foreground hover:text-foreground h-auto p-0 font-normal transition-colors hover:bg-transparent">
            <span>Back to top</span>
            <ArrowUpRight size={14} strokeWidth={1.5} />
          </Button>
        </div>
      </div>
    </footer>
  );
}
