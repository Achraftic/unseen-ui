import Link from "next/link";
import { Icons } from "@/components/core/icons";
import Logo from "@/components/core/logo";
import { Button } from "@/components/ui/button";

const links = [
  {
    title: "Features",
    href: "#",
  },
  {
    title: "Solution",
    href: "#",
  },
  {
    title: "Customers",
    href: "#",
  },
  {
    title: "Pricing",
    href: "#",
  },
  {
    title: "Help",
    href: "#",
  },
  {
    title: "About",
    href: "#",
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden py-16">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 md:flex-row">
        <div className="space-y-4">
          <div className="mb-3 flex items-center gap-3">
            <Logo className="size-8" />
            <h1 className="font-medium text-3xl">ShadowUi</h1>
          </div>

          <div className="flex flex-wrap gap-4 text-sm">
            {links.map((link, index) => (
              <Link
                key={index}
                href={link.href}
                className="block text-muted-foreground duration-150 hover:text-primary">
                <span>{link.title}</span>
              </Link>
            ))}
          </div>
        </div>
        <div className="space-y-3">
          <div className="flex flex-wrap gap-2 text-sm">
            <Button size="icon">
              <Icons.github />
            </Button>
            <Button size="icon">
              <Icons.twitter />
            </Button>
          </div>
          <span className="block text-muted-foreground text-sm">
            {" "}
            © {new Date().getFullYear()} ShadowUi, All rights reserved
          </span>
        </div>
      </div>

      <h1 className="absolute -bottom-14 left-1/2 -translate-x-1/2 transform font-semibold text-[120px] opacity-5 md:-bottom-30 md:text-[180px]">
        ShadowUi
      </h1>
    </footer>
  );
}
