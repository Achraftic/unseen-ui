import Image from "next/image";
import type { JSX, SVGProps } from "react";
import Logo from "@/components/shared/logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { ArchiveIcon, AudioLinesIcon, Plus, SendHorizonal, ZapIcon } from "lucide-react";
import { ThemeToggle } from "@/components/shared";

const image_url =
  "https://images.unsplash.com/photo-1765873360461-bcb05dd82e7b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDEyNnxibzhqUUtUYUUwWXx8ZW58MHx8fHx8";

const GoogleIcon = (props: JSX.IntrinsicAttributes & SVGProps<SVGSVGElement>) => (
  <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
    <path d="M3.06364 7.50914C4.70909 4.24092 8.09084 2 12 2C14.6954 2 16.959 2.99095 18.6909 4.60455L15.8227 7.47274C14.7864 6.48185 13.4681 5.97727 12 5.97727C9.39542 5.97727 7.19084 7.73637 6.40455 10.1C6.2045 10.7 6.09086 11.3409 6.09086 12C6.09086 12.6591 6.2045 13.3 6.40455 13.9C7.19084 16.2636 9.39542 18.0227 12 18.0227C13.3454 18.0227 14.4909 17.6682 15.3864 17.0682C16.4454 16.3591 17.15 15.3 17.3818 14.05H12V10.1818H21.4181C21.5364 10.8363 21.6 11.5182 21.6 12.2273C21.6 15.2727 20.5091 17.8363 18.6181 19.5773C16.9636 21.1046 14.7 22 12 22C8.09084 22 4.70909 19.7591 3.06364 16.4909C2.38638 15.1409 2 13.6136 2 12C2 10.3864 2.38638 8.85911 3.06364 7.50914Z" />
  </svg>
);
const Page = () => {
  return (
    <div className="flex h-screen items-center justify-center">
      <ThemeToggle />
      <div className="w-full max-w-2xl rounded-4xl border-white/20 bg-linear-150 from-primary/80 via-emerald-50 to-primary/40 p-0.5 shadow-foreground/10 shadow-lg">
        <div className="inset-shadow-foreground/20 inset-shadow-sm h-max w-full rounded-4xl bg-muted/98 p-4 py-4 shadow-foreground/10 shadow-sm backdrop-blur-3xl">
          <textarea
            className="min-h-24 w-full resize-none border-0 p-4 text-foreground outline-0 placeholder:text-foreground/70 focus:border-transparent focus:outline-none focus:ring-0"
            placeholder="Type here your prompt..."
          />

          <div className="flex justify-between gap-1.5 rounded-xl p-1">
            <div className="flex items-center gap-1">
              <Button
                variant="outline"
                className="inset-shadow-muted-foreground/10 inset-shadow-xs rounded-xl border-0 bg-background font-light text-foreground dark:inset-shadow-muted-foreground/35 dark:bg-background">
                <Plus strokeWidth={1.4} />
              </Button>
              <Button
                variant="outline"
                className="inset-shadow-muted-foreground/10 inset-shadow-xs rounded-xl border-0 bg-background font-light text-foreground dark:inset-shadow-muted-foreground/35 dark:bg-background">
                Deep Search
              </Button>
              <Button
                variant="outline"
                className="inset-shadow-muted-foreground/10 inset-shadow-xs rounded-xl border-0 bg-background font-light text-foreground dark:inset-shadow-muted-foreground/35 dark:bg-background">
                <ArchiveIcon strokeWidth={1.4} /> Think
              </Button>
            </div>
            <Button className="rounded-xl">
              <SendHorizonal />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
