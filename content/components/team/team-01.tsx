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
    <section className="w-full py-12">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <span className="font-medium text-xs text-primary uppercase tracking-wider">
            Our People
          </span>
          <h2 className="mt-2 font-medium text-3xl tracking-tight text-foreground sm:text-4xl">
            Meet the Builders
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-muted-foreground">
            A distributed team of passionate designers and engineers building the future of the web.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM.map((member) => (
            <div
              key={member.name}
              className="group overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:border-neutral-400 dark:hover:border-neutral-600"
            >
              <div className="relative h-60 w-full overflow-hidden bg-muted">
                <Image
                  src={member.imageUrl}
                  alt={member.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-4">
                <h4 className="font-medium text-base text-foreground">{member.name}</h4>
                <p className="font-medium text-xs text-primary">{member.role}</p>
                <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                  {member.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
