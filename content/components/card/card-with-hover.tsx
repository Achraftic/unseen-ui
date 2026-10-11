"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";

/**
 * @title Card With Hover
 * @description Product card featuring layered progressive backdrop blur, ambient glassmorphism depth, and smooth hover interactions.
 */
const IMAGE_URL =
  "https://images.unsplash.com/photo-1488161628813-04466f872be2?ixlib=rb-4.1.0&auto=format&fit=crop&q=60&w=600";

const cardData = {
  title: "Solar Explorer Backpack",
  subtitle: "All-weather travel pack (28L)",
  price: "$129.99",
  tags: ["outdoor", "travel", "solar"],
  weight: "1.35kg",
  warranty: "2 years",
};

const BLUR_LAYERS = [
  {
    blur: "1px",
    mask: "linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 12.5%, rgba(0,0,0,1) 25%, rgba(0,0,0,0) 37.5%)",
  },
  {
    blur: "2px",
    mask: "linear-gradient(to bottom, rgba(0,0,0,0) 12.5%, rgba(0,0,0,1) 25%, rgba(0,0,0,1) 37.5%, rgba(0,0,0,0) 50%)",
  },
  {
    blur: "4px",
    mask: "linear-gradient(to bottom, rgba(0,0,0,0) 25%, rgba(0,0,0,1) 37.5%, rgba(0,0,0,1) 50%, rgba(0,0,0,0) 62.5%)",
  },
  {
    blur: "8px",
    mask: "linear-gradient(to bottom, rgba(0,0,0,0) 37.5%, rgba(0,0,0,1) 50%, rgba(0,0,0,1) 62.5%, rgba(0,0,0,0) 75%)",
  },
  {
    blur: "12px",
    mask: "linear-gradient(to bottom, rgba(0,0,0,0) 50%, rgba(0,0,0,1) 62.5%, rgba(0,0,0,1) 75%, rgba(0,0,0,0) 87.5%)",
  },
  {
    blur: "16px",
    mask: "linear-gradient(to bottom, rgba(0,0,0,0) 62.5%, rgba(0,0,0,1) 75%, rgba(0,0,0,1) 87.5%, rgba(0,0,0,1) 100%)",
  },
  {
    blur: "24px",
    mask: "linear-gradient(to bottom, rgba(0,0,0,0) 75%, rgba(0,0,0,1) 87.5%, rgba(0,0,0,1) 100%, rgba(0,0,0,1) 100%)",
  },
  {
    blur: "32px",
    mask: "linear-gradient(to bottom, rgba(0,0,0,0) 87.5%, rgba(0,0,0,1) 100%, rgba(0,0,0,1) 100%, rgba(0,0,0,1) 100%)",
  },
];

export default function CardWithHover() {
  return (
    <div className="relative mx-auto h-96 w-full max-w-[320px] overflow-hidden rounded-3xl border border-white/10 text-white shadow-none">
      {/* Background Image */}
      <Image
        src={IMAGE_URL}
        alt={cardData.title}
        fill
        sizes="320px"
        className="z-0 object-cover brightness-95"
      />

      {/* Progressive Blur & Ambient Scrim Overlay */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-48 overflow-hidden">
        {/* Layered progressive backdrop blur steps */}
        {BLUR_LAYERS.map((layer, index) => (
          <div
            key={index}
            className="absolute inset-0"
            style={{
              backdropFilter: `blur(${layer.blur})`,
              WebkitBackdropFilter: `blur(${layer.blur})`,
              maskImage: layer.mask,
              WebkitMaskImage: layer.mask,
            }}
          />
        ))}

        {/* Smooth Dark Scrim Gradient for pristine typography contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-transparent" />
      </div>

      {/* Floating Price Badge */}
      <span className="absolute top-4 left-4 z-20 rounded-full border border-white/20 bg-black/40 px-2.5 py-1 text-white text-xs backdrop-blur-md">
        {cardData.price}
      </span>

      {/* Card Content & Action Controls */}
      <div className="relative z-20 flex h-full w-full items-end p-5">
        <div className="flex w-full flex-col gap-2.5">
          <div className="flex flex-col">
            <h3 className="font-medium text-lg text-white tracking-tight">{cardData.title}</h3>
            <span className="text-white/80 text-xs">{cardData.subtitle}</span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {cardData.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/20 bg-white/5 px-2 py-0.5 text-white/80 text-xs backdrop-blur-xs">
                {tag}
              </span>
            ))}
          </div>

          <div className="flex w-full gap-1.5 pt-1">
            <Button
              variant="outline"
              size="sm"
              className="border-white/20 bg-white/10 text-white backdrop-blur-md transition-all hover:border-white/40 hover:bg-white/20 active:scale-95">
              Buy
            </Button>
            <Button
              size="sm"
              className="flex-1 bg-white font-medium text-black transition-all hover:bg-white/90 active:scale-95">
              Add to Cart
            </Button>
          </div>

          <div className="flex items-center justify-between pt-1 font-normal text-white/70 text-xs">
            <p>
              Weight: <span className="font-medium text-white">{cardData.weight}</span>
            </p>
            <p>
              Warranty: <span className="font-medium text-white">{cardData.warranty}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
