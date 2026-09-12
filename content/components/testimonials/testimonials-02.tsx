/**
 * @title "Masonry Quote Testimonials"
 * @description "Multi-column masonry testimonial cards with watermark quotation marks, subtle gradient frames, and author avatars."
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
    <section className="w-full max-w-6xl px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="font-medium text-3xl text-foreground tracking-tight sm:text-4xl">
          Loved by Growing Businesses
        </h2>
        <p className="mt-3 text-muted-foreground text-sm leading-relaxed sm:text-base">
          Real feedback from storefronts, cafes, and hospitality teams using our counter systems
          daily.
        </p>
      </div>

      <div className="mt-12 columns-1 gap-6 sm:columns-2 lg:columns-3">
        {TESTIMONIALS.map((item, idx) => (
          <div
            key={idx}
            className="mb-6 break-inside-avoid rounded-3xl border border-[#8347E9]/20 bg-[#8347E9]/5 p-1.5 transition-all duration-300 hover:border-[#8347E9]/40 hover:bg-[#8347E9]/10">
            <div className="relative flex flex-col justify-between rounded-2xl border border-border/60 bg-gradient-to-bl from-muted/40 via-card to-card p-6 shadow-xs">
              {/* Large Stylized Watermark Quote */}
              <span className="pointer-events-none absolute top-2 left-4 select-none font-serif text-6xl text-muted-foreground/15">
                &ldquo;
              </span>

              <blockquote className="relative z-10 pt-4 font-normal text-foreground/90 text-sm leading-relaxed sm:text-base">
                {item.quote}
              </blockquote>

              <div className="relative z-10 mt-6 flex items-center gap-3 border-border/50 border-t pt-4">
                <div className="relative size-11 overflow-hidden rounded-full border border-border/80 ring-2 ring-[#8347E9]/30">
                  <Image
                    src={item.avatar}
                    alt={item.name}
                    fill
                    sizes="44px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-medium text-foreground text-sm leading-snug">{item.name}</h4>
                  <p className="text-muted-foreground text-xs">
                    {item.role} &middot; <span className="text-foreground/70">{item.company}</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
