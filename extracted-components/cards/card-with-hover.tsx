"use client";

import Image from "next/image";
import { Button } from "../ui/button";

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

export default function CardWithHover() {
  return (
    <div className="relative mx-auto h-96 w-80 overflow-hidden rounded-2xl border border-zinc-200/80 text-zinc-100 shadow-md dark:border-zinc-800">
      {/* Background Image */}
      <Image src={IMAGE_URL} alt={cardData.title} fill className="z-0 object-cover brightness-95" />

      {/* Bottom gradient overlay */}
      <div className="absolute inset-x-0 bottom-0 z-10 h-52 bg-gradient-to-t from-black via-black/70 to-transparent" />

      {/* Price Badge */}
      <span className="absolute top-4 left-4 z-20 rounded-md border border-white/10 bg-black/50 px-2.5 py-1 font-medium text-white text-xs backdrop-blur-md">
        {cardData.price}
      </span>

      {/* Content */}
      <div className="relative z-20 flex h-full w-full items-end p-5">
        <div className="flex w-full flex-col gap-2">
          <div className="flex flex-col">
            <h3 className="font-semibold text-lg text-white leading-tight">{cardData.title}</h3>
            <span className="text-xs text-zinc-300">{cardData.subtitle}</span>
          </div>

          <div className="flex flex-wrap gap-1">
            {cardData.tags.map((tag, i) => (
              <span
                key={i}
                className="rounded border border-white/20 bg-white/10 px-1.5 py-0.5 text-white text-xs opacity-85">
                {tag}
              </span>
            ))}
          </div>

          <div className="flex w-full gap-2 pt-1">
            <Button
              variant="outline"
              size="sm"
              className="border-white/30 bg-white/10 text-white backdrop-blur-md hover:bg-white/20 hover:text-white">
              Details
            </Button>
            <Button size="sm" className="flex-1 bg-blue-600 text-white shadow-md hover:bg-blue-700">
              Add to Cart
            </Button>
          </div>

          <div className="flex items-center gap-6 pt-1 text-xs text-zinc-300">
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
