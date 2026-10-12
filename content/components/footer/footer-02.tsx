/**
 * @title "Editorial Portfolio Footer"
 * @description "Minimal editorial portfolio footer with interactive CTA headline, local time widget, and back to top anchor."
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

export default function Footer02() {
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
    <footer className="relative w-full overflow-hidden rounded-2xl p-4 text-foreground sm:p-10">
      <div className="relative z-10">
        {/* Large interactive CTA */}
        <div className="group mb-10 inline-flex flex-wrap items-center gap-2 font-medium text-2xl tracking-tight transition-colors hover:text-muted-foreground sm:gap-3 sm:text-5xl md:text-6xl">
          <a href="#contact" className="cursor-pointer uppercase">
            Get In Touch
          </a>
          <ArrowUpRight
            className="size-6 transition-transform duration-300 group-hover:translate-x-1.5 group-hover:-translate-y-1.5 sm:size-10"
            strokeWidth={1.5}
          />
        </div>

        {/* Directory columns */}
        <div className="grid grid-cols-1 gap-8 text-sm sm:grid-cols-3 sm:gap-12">
          {/* Navigate */}
          <div className="space-y-2">
            <p className="font-medium text-muted-foreground text-xs uppercase tracking-wider">
              Navigate
            </p>
            <ul className="space-y-1.5">
              {NAV_LINKS.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="text-foreground/80 transition-colors hover:text-foreground hover:underline">
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div className="space-y-2">
            <p className="font-medium text-muted-foreground text-xs uppercase tracking-wider">
              Connect
            </p>
            <ul className="space-y-1.5">
              {SOCIAL_LINKS.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-foreground/80 transition-colors hover:text-foreground hover:underline">
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Location & Time */}
          <div className="space-y-2 sm:col-span-1">
            <p className="font-medium text-muted-foreground text-xs uppercase tracking-wider">
              Location
            </p>
            <div className="space-y-1 text-foreground/80 text-sm">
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
                <span className="inline-flex items-center gap-1.5 text-foreground text-xs">
                  <span className="size-1.5 animate-pulse rounded-full bg-emerald-500" />
                  Available for projects
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom meta row */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 pt-6 text-muted-foreground text-xs sm:flex-row">
          <p>© {new Date().getFullYear()} Achraf. All rights reserved.</p>

          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={scrollToTop}
            className="h-auto p-0 font-normal text-muted-foreground transition-colors hover:bg-transparent hover:text-foreground">
            <span>Back to top</span>
            <ArrowUpRight size={14} strokeWidth={1.5} />
          </Button>
        </div>
      </div>
    </footer>
  );
}
