/**
 * @title "Customer Testimonials Grid"
 * @description "Three-column feedback grid displaying customer quotes, avatars, names, roles, and star ratings."
 */
"use client";

import { Star } from "lucide-react";

const TESTIMONIALS = [
  {
    quote:
      "ShadowUI saved us weeks of design and engineering iterations. The copy-paste architecture made integrating components into our existing stack effortless.",
    author: "Sarah Chen",
    role: "VP of Engineering at CloudScale",
    rating: 5,
  },
  {
    quote:
      "The aesthetic polish is unmatched. It avoids generic UI defaults and gave our B2B SaaS application an instantly recognizable, premium visual identity.",
    author: "Marc Dupont",
    role: "Product Design Lead at FlowHQ",
    rating: 5,
  },
  {
    quote:
      "Radix primitives under the hood means zero accessibility compromises. Our team could focus entirely on domain logic rather than low-level keyboard handlers.",
    author: "Elena Rostova",
    role: "Staff Frontend Architect",
    rating: 5,
  },
];

export default function Testimonials01() {
  return (
    <section className="w-full py-12">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <span className="font-medium text-primary text-xs uppercase tracking-wider">
            User Feedback
          </span>
          <h2 className="mt-2 font-medium text-2xl text-foreground tracking-tight sm:text-3xl lg:text-4xl">
            Trusted By Modern Product Teams
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <div
              key={item.author}
              className="flex flex-col justify-between rounded-2xl border border-border bg-card p-5 transition-all duration-200 hover:border-foreground/30 sm:p-6">
              <div>
                <div className="mb-4 flex items-center gap-1">
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <Star key={i} className="size-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-foreground/90 text-sm italic leading-relaxed">"{item.quote}"</p>
              </div>

              <div className="mt-6 border-border/60 border-t pt-4">
                <span className="block font-medium text-foreground text-sm">{item.author}</span>
                <span className="block text-muted-foreground text-xs">{item.role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
