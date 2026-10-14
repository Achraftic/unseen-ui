/**
 * @title Card Spotlight
 * @description Spotlight place card featuring an image preview with frosted glass gradient blur and location badge.
 */

import { Card } from "@/components/ui/card";
import { MapPin } from "lucide-react";

export default function CardSpotlight() {
  const IMAGE_SRC =
    "https://images.unsplash.com/photo-1605554041784-1091d8d1f234?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YmFuZmYlMjBjYW5hZGF8ZW58MHx8MHx8fDA%3D";

  return (
    <Card className="flex w-full max-w-sm flex-col gap-4 rounded-3xl border-border bg-card text-card-foreground p-4 sm:p-6">
      <div>
        <h6 className="w-max rounded-md bg-foreground px-3 py-1.5 font-medium text-background text-xs">
          Green and peaceful
        </h6>
      </div>

      <div className="flex flex-col gap-1">
        <h2 className="font-medium text-foreground text-lg">A quiet escape</h2>
        <p className="text-muted-foreground text-sm leading-relaxed">
          Surrounded by forests and distant peaks, this tranquil landscape feels untouched, inviting
          you to slow down and breathe.
        </p>
      </div>

      <div className="relative isolate transform-gpu overflow-hidden rounded-2xl">
        <img src={IMAGE_SRC} alt="Banff, Canada" className="h-48 w-full object-cover" />

        <div className="absolute inset-x-0 bottom-0 isolate h-20 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent backdrop-blur-md [mask-image:linear-gradient(to_top,black_0%,rgba(0,0,0,0.8)_30%,rgba(0,0,0,0.4)_60%,transparent_100%)]" />

          <div className="relative flex h-full w-full items-end gap-1.5 px-3 py-2 pb-3 text-white">
            <MapPin className="size-3.5" />
            <p className="font-medium text-xs">Banff, Canada</p>
          </div>
        </div>
      </div>
    </Card>
  );
}
