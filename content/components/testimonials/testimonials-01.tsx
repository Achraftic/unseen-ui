/**
 * @title "Customer Testimonials Grid"
 * @description "Three-column feedback grid displaying customer quotes, avatars, names, roles, and star ratings."
 */
"use client";

import { cn } from "@/lib/utils";

const TESTIMONIALS = [
  {
    image_url:
      "https://images.unsplash.com/photo-1698510047345-ff32de8a3b74?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NjJ8fGZhY2V8ZW58MHx8MHx8fDA%3D",
    quote:
      "UnseenUI saved us weeks of design and engineering iterations. The copy-paste architecture made integrating components into our existing stack effortless.",
    author: "Sarah Chen",
    role: "VP of Engineering at CloudScale",
    rating: 5,
  },
  {
    image_url:
      "https://images.unsplash.com/photo-1698510047345-ff32de8a3b74?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NjJ8fGZhY2V8ZW58MHx8MHx8fDA%3D",
    quote:
      "The aesthetic polish is unmatched. It avoids generic UI defaults and gave our B2B SaaS application an instantly recognizable, premium visual identity.",
    author: "Marc Dupont",
    role: "Product Design Lead at FlowHQ",
    rating: 5,
  },
  {
    image_url:
      "https://images.unsplash.com/photo-1698510047345-ff32de8a3b74?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NjJ8fGZhY2V8ZW58MHx8MHx8fDA%3D",
    quote:
      "Radix primitives under the hood means zero accessibility compromises. Our team could focus entirely on domain logic rather than low-level keyboard handlers.",
    author: "Elena Rostova",
    role: "Staff Frontend Architect",
    rating: 5,
  },
];

export default function Testimonials01() {
  return (
    <section className="w-full px-2 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <span className="font-medium text-primary text-xs uppercase tracking-wider">
            User Feedback
          </span>
          <h2 className="mt-2 font-medium text-2xl text-foreground tracking-tight sm:text-3xl lg:text-4xl">
            Trusted By Modern Product Teams
          </h2>
        </div>

        <div className="grid gap-4 sm:gap-6 md:grid-cols-3 md:grid-rows-2">
          {TESTIMONIALS.map((item, index) => (
            <div
              key={item.author}
              className={cn(
                "flex flex-col justify-between rounded-2xl bg-card p-4 text-card-foreground sm:p-5",
                index === 1 && "md:col-start-2 md:row-start-2",
                index === 2 && "md:col-start-3",
              )}>
              <img
                src={item.image_url}
                alt=""
                className="mb-8 size-20 rounded-xl object-cover sm:mb-24 sm:size-22"
              />

              <p className="font-medium text-foreground/90 text-sm leading-relaxed sm:text-base">
                "{item.quote}"
              </p>

              <div className="mt-4 pt-1">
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
