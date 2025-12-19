"use client";
import Logo from "@/components/logo";
import { cn } from "@/lib/utils";
import Link from "next/link";
import React from "react";
import { Button } from "../button";
import { ThemeToggle } from "@/components/theme-toggle";
import { Menu, X } from "lucide-react";

const Header01 = () => {
  const [menuState, setMenuState] = React.useState(false);
  const menuItems = [
    { name: "Home", href: "/home" },
    { name: "About", href: "/about" },
    { name: "Solution", href: "/solution" },
    { name: "Pricing", href: "/pricing" },
  ];
  return (
    <header className="sticky top-0 w-full z-50">
      <nav className="">
        <div
          className={cn("mx-auto mt-2 relative transition-all duration-300")}
        >
          <div className="relative flex  items-center justify-between gap-6 py-3 md:gap-0 md:py-4">
            <div className="flex items-center gap-2.5 h-18 dark:inset-shadow-foreground/8 dark:inset-shadow-sm  inset-shadow-md    space-x-2 bg-muted md:pl-3 md:pr-5 max-md:px-7 py-2  rounded-4xl w-full justify-between md:w-auto">
              <Link href="/" aria-label="home" className="flex items-center  ">
                <Logo height={40} width={40} />
              </Link>
              <span className="max-md:hidden cursor-pointer">Pricing</span>
              <button
                onClick={() => setMenuState(!menuState)}
                aria-label={menuState ? "Close Menu" : "Open Menu"}
                className="relative z-20 -m-2.5 -mr-4 block cursor-pointer p-2.5 md:hidden"
              >
                <Menu className="in-data-[state=active]:rotate-180 in-data-[state=active]:scale-0 in-data-[state=active]:opacity-0 m-auto size-6 duration-200" />

                <X className="in-data-[state=active]:rotate-0 in-data-[state=active]:scale-100 in-data-[state=active]:opacity-100 absolute inset-0 m-auto size-6 -rotate-180 scale-0 opacity-0 duration-200" />
              </button>
            </div>

            <div
              className="max-md:hidden
                         bg-muted pl-5 pr-3 py-2 h-18 rounded-4xl flex gap-5 dark:inset-shadow-foreground/8 dark:inset-shadow-sm  items-center 
                        inset-shadow-md"
            >
              <Link href="/about">About</Link>
              <Link href="/about">Solution</Link>
              <Button
                className="rounded-3xl  inset-shadow-sm inset-shadow-zinc-200/50"
                size="xl"
              >
                Try a demo
              </Button>

              <ThemeToggle />
            </div>
          </div>

          <div
            className={cn(
              "  transition-all duration-300 overflow-hidden -mt-1 w-full  bg-muted inset-shadow-foreground/8 inset-shadow-sm rounded-4xl ",
              menuState ? "h-[44vh]" : " h-0"
            )}
          >
            <div className="px-8 py-6 ">
              <div className="grid gap-0.5 relative">
                {menuItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={cn(
                      " underline-offset-4 decoration-0  cursor-pointer rounded-md px-3 py-2.5 text-3xl font-medium text-muted-foreground/90 hover:bg-accent hover:text-accent-foreground",
                      item.href === "/home" ? "bg-accent text-foreground" : ""
                    )}
                  >
                    {item.name}
                  </Link>
                ))}
                <ThemeToggle className="absolute -bottom-4 -right-6" />
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header01;
