import React from "react";
import { Button } from "../ui/button";
import Link from "next/link";
import { Star } from "lucide-react";
import Showcase from "./showcase";
import { FlickeringGrid } from "../ui/lickering-grid";
import { Icons } from "../icons";
import Logo from "../logo";

const HeroSection = () => {
  return (
    <section className="relative z-10 my-10 flex min-h-[50vh] flex-col items-center gap-8 rounded-2xl px-4 py-16 md:flex-row">
      <FlickeringGrid
        className="absolute inset-0 -z-1 mask-[radial-gradient(900px_circle_at_right,white,transparent)]"
        squareSize={4}
        gridGap={6}
        color="#9fd300"
        maxOpacity={0.5}
        flickerChance={0.1}
        height={800}
        width={1300}
      />
      <div className="relative z-0 w-full">
        <div className="z-10">
          <div className="mb-5">
            <div className="text-muted-foreground mb-1.5 flex gap-1 *:size-4.5">
              <Icons.shadcn />
              <Icons.nextjs />
              <Icons.react />
            </div>

            <h1 className="max-w-xl capitalize text-5xl leading-tight font-medium tracking-tighter md:text-7xl lg:leading-[1.1]">
              Build your component library
            </h1>
            <p className="text-foreground/80 mt-4 max-w-[750px] text-lg sm:text-xl">
              Beautifully designed components that you can copy and paste into
              your apps. Accessible. Customizable. Open Source.
            </p>
          </div>

          <div className="flex gap-4">
            <Button
              size="lg"
              asChild
              className="rounded-lg ring-2 ring-primary inset-shadow-sm inset-shadow-stone-100/80 shadow  shadow-primary/70 relative overflow-hidden"
            >
              <Link href="/docs">
                <span className=" absolute bottom-0 w-full h-2  blur rotate-8 bg-white"></span>
                Browses Components
              </Link>
            </Button>

            <Button
              size="lg"
              variant="fancy"
              className="rounded-lg ring-2 ring-stone-600/80 bg-stone-900 text-stone-50  inset-shadow-sm inset-shadow-stone-100/80 dark:inset-shadow-stone-500/80 shadow  shadow-stone-900/70 relative overflow-hidden"
            >
              <span className=" absolute bottom-0 w-full h-2  blur rotate-8 bg-stone-50/80"></span>
              Ai Components
            </Button>
          </div>
        </div>
      </div>
      <div className="outline-foreground rounded-4xl p-4 outline-3 max-md:self-start lg:mx-10">
        <Logo className="size-20 md:size-38" />
      </div>
    </section>
  );
};

export default HeroSection;
