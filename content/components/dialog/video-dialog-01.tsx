/**
 * @title "Hero Video Modal Dialog"
 * @description "Interactive video dialog triggered by a hero thumbnail preview with play button overlay."
 */
"use client";

import * as React from "react";
import Image from "next/image";
import { Play, X } from "lucide-react";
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
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/40 transition-colors group-hover:bg-black/30" />

              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex size-16 items-center justify-center rounded-full bg-primary/90 text-primary-foreground backdrop-blur-md transition-transform duration-300 group-hover:scale-110">
                  <Play className="ml-1 size-7 fill-current" />
                </div>
              </div>

              <div className="absolute bottom-4 left-6 text-white">
                <span className="font-medium text-base sm:text-lg">
                  Watch Product Demo
                </span>
                <p className="text-xs text-neutral-300">2 min walkthrough</p>
              </div>
            </div>
          </div>
        </DialogTrigger>

        <DialogContent className="max-w-4xl border-0 bg-black p-0 overflow-hidden sm:rounded-2xl">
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
