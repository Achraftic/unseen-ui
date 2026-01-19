"use client";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import React from "react";
import Logo from "@/components/shared/logo";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const Header01 = () => {
  const [menuState, setMenuState] = React.useState(false);
  const menuItems = [
    { name: "Home", href: "/home" },
    { name: "About", href: "/about" },
    { name: "Solution", href: "/solution" },
    { name: "home", href: "/home" },
  ];
  return (
    <header className="sticky top-0 w-full">
      <nav className="">
        <div className={cn("relative mx-auto mt-2 transition-all duration-300")}>
          <div className="relative flex items-center justify-between gap-6 py-3 md:gap-0 md:py-4">
            <div className="inset-shadow-md flex h-18 w-full items-center justify-between gap-2.5 space-x-2 rounded-4xl bg-muted py-2 capitalize max-md:px-7 md:w-auto md:pr-5 md:pl-3 dark:inset-shadow-foreground/8 dark:inset-shadow-sm">
              <Link href="/" aria-label="home" className="flex items-center">
                <Logo height={40} width={40} />
              </Link>
              <span className="cursor-pointer font-medium max-md:hidden">home</span>
              <button
                type="button"
                onClick={() => setMenuState(!menuState)}
                aria-label={menuState ? "Close Menu" : "Open Menu"}
                className="relative z-20 -m-2.5 -mr-4 block cursor-pointer p-2.5 md:hidden">
                <Menu className="m-auto size-6 in-data-[state=active]:rotate-180 in-data-[state=active]:scale-0 in-data-[state=active]:opacity-0 duration-200" />

                <X className="absolute inset-0 m-auto size-6 -rotate-180 in-data-[state=active]:rotate-0 in-data-[state=active]:scale-100 scale-0 in-data-[state=active]:opacity-100 opacity-0 duration-200" />
              </button>
            </div>

            <div className="inset-shadow-md flex h-18 items-center gap-5 rounded-4xl bg-muted py-2 pr-3 pl-5 max-md:hidden dark:inset-shadow-foreground/8 dark:inset-shadow-sm">
              <Link href="/about">About</Link>
              <Link href="/about">Solution</Link>
              <Button className="inset-shadow-sm inset-shadow-zinc-200/50 rounded-3xl" size="xl">
                Try a demo
              </Button>

              <ThemeToggle />
            </div>
          </div>

          <div
            className={cn(
              "inset-shadow-foreground/8 inset-shadow-sm -mt-1 w-full overflow-hidden rounded-4xl bg-muted transition-all duration-300",
              menuState ? "h-[44vh]" : "h-0",
            )}>
            <div className="px-8 py-6">
              <div className="relative grid gap-0.5">
                {menuItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={cn(
                      "cursor-pointer rounded-md px-3 py-2.5 font-medium text-3xl text-muted-foreground/90 decoration-0 underline-offset-4 hover:bg-accent hover:text-accent-foreground",
                      item.href === "/home" ? "bg-accent text-foreground" : "",
                    )}>
                    {item.name}
                  </Link>
                ))}
                <ThemeToggle className="absolute -right-6 -bottom-4" />
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header01;
