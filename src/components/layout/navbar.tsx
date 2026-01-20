"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/docs", label: "Docs" },
  { href: "/templates", label: "Templates" },
  { href: "/github", label: "Github" },
];

export default function CustomNavbar() {
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-50 flex h-20 w-full items-center border-border border-b bg-background/90 px-6 backdrop-blur-md">
      <ul className="ml-auto flex gap-6">
        {navLinks.map(({ href, label }) => (
          <li key={href}>
            <Link
              href={href}
              className={cn(
                "text-sm transition-colors hover:text-primary",
                pathname === href ? "text-primary" : "text-muted-foreground",
              )}>
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
