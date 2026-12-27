/**
 * @title "Masonry Quote Testimonials"
 * @description "Multi-column masonry testimonial cards with watermark quotation marks, subtle gradient frames, and author avatars."
 * @new
 */
"use client";

import Image from "next/image";

const TESTIMONIALS = [
  {
    name: "Sarah Johnson",
    role: "General Manager",
    company: "Artisan Bakery",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
    quote:
      "This system completely transformed our peak morning rush. Cashiers breeze through orders, and the inventory alerts prevent us from running out of our signature croissants.",
  },
  {
    name: "Daniel Kim",
    role: "Operations Lead",
    company: "Urban Eatery Collective",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    quote:
      "We deployed this across three locations in under a week. Staff learned it in 15 minutes, table turnover improved by 22%, and the nightly consolidated reporting saves hours.",
  },
  {
    name: "Emily Chen",
    role: "Founder & Owner",
    company: "Matcha Bloom Cafe",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    quote:
      "The customer display and instant digital receipts feel super modern. Our regulars constantly compliment the sleek checkout experience.",
  },
  {
    name: "Raj Mehta",
    role: "Franchise Director",
    company: "Spice Bistro Group",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    quote:
      "Fast, resilient, and never crashes during weekend dinners. Exactly what busy restaurant teams need.",
  },
  {
    name: "Aisha Patel",
    role: "Head of Beverage",
    company: "Roast & Pour",
    avatar:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
    quote:
      "Modifying drinks and custom add-ons used to cause kitchen mix-ups. With clear ticket routing, order errors dropped to virtually zero.",
  },
  {
    name: "Liam Garcia",
    role: "Managing Partner",
    company: "Coastal Taproom",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80",
    quote:
      "Offline transaction caching saved our festival pop-up when cellular signal dropped. It automatically synced everything the moment we reconnected.",
  },
];

export default function Testimonials02() {
  return (
    <section className="w-full max-w-6xl px-3 py-8 sm:px-6">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-foreground text-2xl font-medium tracking-tight sm:text-4xl">
          Loved by Growing Businesses
        </h2>
        <p className="text-muted-foreground mt-3 text-sm leading-relaxed sm:text-base">
          Real feedback from storefronts, cafes, and hospitality teams using our counter systems
          daily.
        </p>
      </div>

      <div className="mt-10 columns-1 gap-4 sm:mt-12 sm:columns-2 sm:gap-6 lg:columns-3">
        {TESTIMONIALS.map((item, idx) => (
          <div
            key={idx}
            className="bg-card text-card-foreground relative mb-4 flex break-inside-avoid flex-col justify-between gap-6 rounded-2xl bg-gradient-to-bl p-4.5 shadow-xs sm:mb-6 sm:gap-8 sm:p-6">
            {/* Large Stylized Watermark Quote */}
            <span className="text-muted-foreground/15 pointer-events-none absolute top-2 left-4 font-serif text-5xl select-none sm:text-6xl">
              &ldquo;
            </span>

            <blockquote className="text-foreground relative z-10 mt-2 pt-3 text-sm leading-relaxed font-medium sm:pt-4 sm:text-base">
              {item.quote}
            </blockquote>

            <div className="relative z-10 mt-3 flex items-center gap-3 pt-1 sm:mt-4">
              <div className="relative size-10 overflow-hidden rounded-full">
                <Image
                  src={item.avatar}
                  alt={item.name}
                  fill
                  sizes="40px"
                  className="object-cover"
                />
              </div>
              <div>
                <h4 className="text-foreground text-sm leading-snug font-medium">{item.name}</h4>
                <p className="text-muted-foreground text-xs">
                  {item.role} &middot; <span className="text-foreground/70">{item.company}</span>
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
