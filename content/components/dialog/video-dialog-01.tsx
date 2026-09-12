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

const THUMBNAIL_URL =
  "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1200&auto=format&fit=crop&q=80";

export default function VideoDialog01() {
  return (
    <div className="flex w-full items-center justify-center p-4">
      <Dialog>
        <DialogTrigger asChild>
          <div className="group relative cursor-pointer overflow-hidden rounded-3xl border border-border transition-all duration-300 hover:border-primary/50">
            <div className="relative aspect-video w-full max-w-2xl bg-muted">
              <Image
                src={THUMBNAIL_URL}
                alt="Demo Video Preview"
                fill
                sizes="(max-width: 768px) 100vw, 672px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/40 transition-colors group-hover:bg-black/30" />

              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex size-12 items-center justify-center rounded-full bg-primary/90 text-primary-foreground backdrop-blur-md transition-transform duration-300 group-hover:scale-110 sm:size-16">
                  <Play className="ml-1 size-5 fill-current sm:size-7" />
                </div>
              </div>

              <div className="absolute bottom-3 left-4 text-white sm:bottom-4 sm:left-6">
                <span className="font-medium text-sm sm:text-base md:text-lg">
                  Watch Product Demo
                </span>
                <p className="text-[11px] text-white/80 sm:text-xs">2 min walkthrough</p>
              </div>
            </div>
          </div>
        </DialogTrigger>

        <DialogContent className="w-[95vw] max-w-4xl overflow-hidden border-0 bg-black p-0 sm:rounded-2xl">
          <DialogHeader className="sr-only">
            <DialogTitle>Product Walkthrough Video</DialogTitle>
          </DialogHeader>
          <div className="relative aspect-video w-full">
            <iframe
              src="https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1"
              title="Product Walkthrough"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="size-full border-0"
            />
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
