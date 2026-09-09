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
          <span className="font-medium text-xs text-primary uppercase tracking-wider">
            User Feedback
          </span>
          <h2 className="mt-2 font-medium text-3xl tracking-tight text-foreground sm:text-4xl">
            Trusted By Modern Product Teams
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item, idx) => (
            <div
              key={idx}
              className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 transition-all duration-200 hover:border-neutral-400 dark:hover:border-neutral-600"
            >
              <div>
                <div className="mb-4 flex items-center gap-1">
                  {Array.from({ length: item.rating }).map((_, i) => (
                     <Star key={i} className="size-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-foreground/90 leading-relaxed italic">
                  "{item.quote}"
                </p>
              </div>

              <div className="mt-6 border-t border-border/60 pt-4">
                <span className="block font-medium text-sm text-foreground">
                  {item.author}
                </span>
                <span className="block text-xs text-muted-foreground">{item.role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
