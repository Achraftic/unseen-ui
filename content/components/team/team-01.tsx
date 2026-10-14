/**
 * @title "Team Showcase Grid"
 * @description "Four-column leadership and team member showcase with portraits, roles, and concise biographies."
 */
"use client";

import Image from "next/image";

const TEAM = [
  {
    name: "Amine El Hadi",
    role: "Creative Director",
    bio: "Leads visual design strategy and oversees UX architecture across digital products.",
    imageUrl:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80",
  },
  {
    name: "Sara Benali",
    role: "Lead Interface Designer",
    bio: "Specializes in design systems, micro-interactions, and accessible typography.",
    imageUrl:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300&auto=format&fit=crop&q=80",
  },
  {
    name: "Youssef Karim",
    role: "Full-Stack Engineer",
    bio: "Builds high-throughput React server components and distributed cloud APIs.",
    imageUrl:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80",
  },
  {
    name: "Lina Tazi",
    role: "Frontend Developer",
    bio: "Crafts responsive, fluid user interfaces with Next.js, Radix UI, and Tailwind CSS.",
    imageUrl:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=300&auto=format&fit=crop&q=80",
  },
];

export default function Team01() {
  return (
    <section className="w-full px-2 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <span className="rounded-md bg-primary/10 px-2 py-1 font-medium text-primary text-xs uppercase tracking-wider">
            Our People
          </span>
          <h2 className="mt-2 font-medium text-2xl text-foreground tracking-tight sm:text-3xl lg:text-4xl">
            Meet the Builders
          </h2>
          <p className="mx-auto mt-3 max-w-md text-muted-foreground text-sm">
            A distributed team of passionate designers and engineers building the future of the web.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM.map((member) => (
            <div
              key={member.name}
              className="group overflow-hidden rounded-2xl bg-card text-card-foreground p-3.5 transition-all duration-300 sm:p-4">
              <div className="relative h-60 w-full overflow-hidden rounded-lg">
                <Image
                  src={member.imageUrl}
                  alt={member.name}
                  fill
                  loading="eager"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="rounded-lg object-cover"
                />
              </div>

              <div className="mt-4">
                <h4 className="font-medium text-foreground text-lg">{member.name}</h4>
                <p className="font-medium text-foreground/70 text-sm">{member.role}</p>
                <p className="mt-2 text-muted-foreground text-xs leading-relaxed">{member.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
