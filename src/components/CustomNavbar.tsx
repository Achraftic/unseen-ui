"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/docs", label: "Docs" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
];

export default function CustomNavbar() {
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-50 flex h-20 w-full items-center border-border border-b bg-background/90 px-6 backdrop-blur-md">
      <Link href="/" className="font-bold text-xl">
        MyDocs
      </Link>
      <ul className="ml-auto flex gap-6">
        {navLinks.map(({ href, label }) => (
          <li key={href}>
            <Link
              href={href}
              className={cn(
                "font-medium text-sm transition-colors hover:text-primary",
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
