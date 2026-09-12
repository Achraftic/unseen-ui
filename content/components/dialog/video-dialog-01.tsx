/**
 * @title "Hero Video Modal Dialog"
 * @description "Interactive video dialog triggered by a hero thumbnail preview with play button overlay."
 */
"use client";

import Image from "next/image";
import { Play } from "lucide-react";
import {
  Dialog,
  DialogContent,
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
    <div className="flex w-full items-center justify-center p-4">
      <Dialog>
        <DialogTrigger asChild>
          <div className="group relative w-full max-w-2xl cursor-pointer overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:border-primary/50 hover:shadow-lg">
            <div className="relative aspect-video w-full overflow-hidden bg-muted">
              <Image
                src={thumbnailSrc}
                alt={title}
                fill
                sizes="(max-width: 768px) 100vw, 672px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/10 transition-opacity duration-300 group-hover:opacity-80" />

              {/* Play Button Overlay */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative flex size-14 items-center justify-center rounded-full bg-primary/90 text-primary-foreground shadow-lg backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:bg-primary sm:size-16">
                  <div className="absolute inset-0 -z-10 animate-ping rounded-full bg-primary/30 opacity-75 duration-1000" />
                  <Play className="ml-1 size-5 fill-current sm:size-6" />
                </div>
              </div>

              {/* Caption Bar */}
              <div className="absolute bottom-3 left-4 text-white sm:bottom-4 sm:left-6">
                <p className="font-medium text-sm sm:text-base md:text-lg">{title}</p>
                <p className="text-[11px] text-white/80 sm:text-xs">{duration}</p>
              </div>
            </div>
          </div>
        </DialogTrigger>

        <DialogContent className="w-[95vw] max-w-4xl overflow-hidden border border-border bg-card p-0 shadow-2xl sm:rounded-2xl">
          <DialogHeader className="flex flex-row items-center justify-between border-border/40 border-b px-5 py-3.5 pr-12">
            <div className="flex items-center gap-2">
              <span className="size-2 rounded-full bg-emerald-500" />
              <DialogTitle className="font-medium text-foreground text-sm sm:text-base">
                {title}
              </DialogTitle>
            </div>
            <span className="font-mono text-muted-foreground text-xs uppercase tracking-wider">
              1080p HD
            </span>
          </DialogHeader>

          <div className="relative aspect-video w-full bg-black">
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
