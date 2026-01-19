import { FlickeringGrid } from "@/components/ui/lickering-grid";
import { Button } from "@/components/ui/button";
import { Icons } from "@/components/shared/icons";
import { Logo } from "@/components/shared";
import Link from "next/link";

const HeroSection = () => {
  return (
    <section className="relative z-10 my-10 flex min-h-[50vh] flex-col items-center gap-8 rounded-2xl px-4 py-16 md:flex-row">
      <FlickeringGrid
        className="mask-[radial-gradient(900px_circle_at_right,white,transparent)] absolute inset-0 -z-1"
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
            <div className="mb-1.5 flex gap-1 text-muted-foreground *:size-4.5">
              <Icons.shadcn />
              <Icons.nextjs />
              <Icons.react />
            </div>

            <h1 className="max-w-xl font-medium text-5xl capitalize leading-tight tracking-tighter md:text-7xl lg:leading-[1.1]">
              Build your component library
            </h1>
            <p className="mt-4 max-w-[750px] text-foreground/80 text-lg sm:text-xl">
              Beautifully designed components that you can copy and paste into your apps.
              Accessible. Customizable. Open Source.
            </p>
          </div>

          <div className="flex gap-4">
            <Button
              size="lg"
              asChild
              className="relative inset-shadow-sm inset-shadow-stone-100/80 overflow-hidden rounded-lg shadow shadow-primary/70 ring-2 ring-primary">
              <Link href="/docs">
                <span className="absolute bottom-0 h-2 w-full rotate-8 bg-white blur"></span>
                Browses Components
              </Link>
            </Button>

            <Button
              size="lg"
              variant="fancy"
              className="relative inset-shadow-sm inset-shadow-stone-100/80 overflow-hidden rounded-lg bg-stone-900 text-stone-50 shadow shadow-stone-900/70 ring-2 ring-stone-600/80 dark:inset-shadow-stone-500/80">
              <span className="absolute bottom-0 h-2 w-full rotate-8 bg-stone-50/80 blur"></span>
              Ai Components
            </Button>
          </div>
        </div>
      </div>
      <div className="rounded-4xl p-4 outline-3 outline-foreground max-md:self-start lg:mx-10">
        <Logo className="size-20 md:size-38" />
      </div>
    </section>
  );
};

export default HeroSection;
