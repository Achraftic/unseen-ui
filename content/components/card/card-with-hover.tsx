"use client";
import Image from "next/image";
import { Button } from "@/components/ui/button";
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
    <div className="relative mx-auto h-96 w-full max-w-[320px] overflow-hidden rounded-2xl border border-border/40 text-white">
      {/* Image */}
      <Image
        src={IMAGE_URL}
        alt={cardData.title}
        fill
        sizes="320px"
        className="z-0 object-cover brightness-95"
      />
      {/* Bottom gradient overlay */}
      <div className="absolute inset-x-0 bottom-0 z-10 h-48 bg-gradient-to-t from-black via-black/60 to-transparent" />
      {/* Price */}
      <span className="absolute top-4 left-4 z-20 rounded-md border border-white/20 bg-black/40 px-2 py-1 text-white text-xs backdrop-blur-md">
        {cardData.price}
      </span>
      {/* Content */}
      <div className="relative z-20 flex h-full w-full items-end p-4">
        <div className="flex w-full flex-col gap-2">
          <div className="flex flex-col">
            <h3 className="font-medium text-lg text-white"> {cardData.title} </h3>
            <span className="text-white/80 text-xs"> {cardData.subtitle} </span>
          </div>
          <div className="flex flex-wrap gap-1">
            {cardData.tags.map((tag) => (
              <span
                className="rounded-xs border border-white/20 px-1.5 py-0.5 text-white/80 text-xs"
                key={tag}>
                {tag}
              </span>
            ))}
          </div>
          <div className="flex w-full gap-1.5 pt-1">
            <Button
              variant="outline"
              className="border-white/20 bg-white/10 text-white backdrop-blur-md hover:bg-white/20"
              size="sm">
              Buy
            </Button>
            <Button className="flex-1 bg-white font-medium text-black hover:bg-white/90" size="sm">
              Add to Cart
            </Button>
          </div>
          <div className="flex items-center justify-between pt-2 font-medium text-white/90 text-xs">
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
