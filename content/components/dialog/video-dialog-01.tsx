/**
 * @title "Hero Video Modal Dialog"
 * @description "Interactive video dialog triggered by a hero thumbnail preview with play button overlay."
 */
"use client";

import Image from "next/image";
import { Play, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const DEFAULT_THUMBNAIL =
  "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1200&auto=format&fit=crop&q=80";
const DEFAULT_VIDEO = "https://vjs.zencdn.net/v/oceans.mp4";

interface VideoDialog01Props {
  videoSrc?: string;
  thumbnailSrc?: string;
  title?: string;
  duration?: string;
}

export default function VideoDialog01({
  videoSrc = DEFAULT_VIDEO,
  thumbnailSrc = DEFAULT_THUMBNAIL,
  title = "Product Walkthrough Demo",
  duration = "2 min walkthrough",
}: VideoDialog01Props) {
  return (
    <div className="flex w-full items-center justify-center p-2 sm:p-8">
      <Dialog>
        <DialogTrigger asChild>
          <button
            type="button"
            aria-label={`Play video: ${title}`}
            className="group relative w-full max-w-4xl cursor-pointer overflow-hidden rounded-3xl border-0 bg-card p-0 text-left text-card-foreground shadow-none outline-none transition-transform duration-300 ease-out hover:scale-[1.01] focus-visible:ring-2 focus-visible:ring-ring lg:max-w-5xl">
            <div className="relative aspect-video w-full overflow-hidden bg-muted">
              <Image
                src={thumbnailSrc}
                alt={title}
                fill
                sizes="(max-width: 1024px) 100vw, 1200px"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/10 transition-opacity duration-300 group-hover:opacity-90" />

              {/* Play Button Overlay */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex size-16 items-center justify-center rounded-full bg-foreground text-background shadow-none transition-transform duration-300 ease-out active:scale-95 group-hover:scale-110 sm:size-20">
                  <Play className="ml-1 size-6 fill-current sm:size-7" aria-hidden="true" />
                </div>
              </div>

              {/* Caption Bar */}
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4 sm:p-8">
                <div className="space-y-1">
                  <p className="font-medium text-base text-white tracking-tight sm:text-xl">
                    {title}
                  </p>
                  <p className="text-white/70 text-xs sm:text-sm">{duration}</p>
                </div>
              </div>
            </div>
          </button>
        </DialogTrigger>

        <DialogContent
          showCloseButton={false}
          className="w-[96vw] max-w-7xl overflow-hidden rounded-3xl border-0 bg-transparent p-0 shadow-none sm:max-w-4xl sm:rounded-3xl md:max-w-5xl lg:max-w-6xl">
          {/* Transparent Header with Close Button on the Right */}
          <DialogHeader className="pointer-events-none absolute inset-x-0 top-0 z-20 flex flex-row items-center justify-end bg-transparent p-3 sm:p-5">
            <DialogTitle className="sr-only">{title}</DialogTitle>
            <DialogDescription className="sr-only">Video preview modal</DialogDescription>
            <DialogClose asChild>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="pointer-events-auto size-9 cursor-pointer rounded-full bg-black/60 text-white shadow-none backdrop-blur-md transition-all hover:bg-black/80 hover:text-white active:scale-95 sm:size-10"
                aria-label="Close dialog">
                <X className="size-4 sm:size-5" aria-hidden="true" />
                <span className="sr-only">Close</span>
              </Button>
            </DialogClose>
          </DialogHeader>

          <div className="relative aspect-video w-full overflow-hidden rounded-3xl bg-black">
            <video
              src={videoSrc}
              poster={thumbnailSrc}
              controls
              autoPlay
              playsInline
              className="size-full object-cover">
              <source src={videoSrc} type="video/mp4" />
              <track kind="captions" />
              Your browser does not support the video tag.
            </video>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
