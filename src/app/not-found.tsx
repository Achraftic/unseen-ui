import { ArrowUpLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Not Found",
  description: "The page you are looking for does not exist.",
};

const NotFound = () => {
  const repeatCount = 3;
  const message = "page not found";

  return (
    <main
      id="main-content"
      className="flex h-screen flex-col items-center justify-center overflow-hidden text-center">
      <h1 className="sr-only">Page Not Found</h1>
      <Button asChild className="group my-20 size-34 rounded-full" aria-label="Go back to homepage">
        <Link href="/">
          <ArrowUpLeft
            aria-hidden="true"
            className="size-25 transition-transform ease-in-out group-hover:rotate-12"
            strokeWidth={1.5}
          />
        </Link>
      </Button>

      <div aria-hidden="true" className="grid place-content-end gap-5 lg:flex-1">
        {Array.from({ length: repeatCount }).map((_, idx) => (
          <div
            key={idx}
            className="flex rotate-10 gap-2 text-7xl capitalize md:-translate-x-14 md:text-8xl lg:gap-6 lg:text-9xl xl:gap-14 xl:text-[140px] xl:leading-36">
            {Array.from({ length: 5 }).map((_, innerIdx) => (
              <span key={innerIdx} className="text-nowrap">
                {message}
              </span>
            ))}
          </div>
        ))}
      </div>
    </main>
  );
};

export default NotFound;
