/**
 * @title "Floating Pill Navigation Header"
 * @description "A floating pill-style navigation header with smooth, animated dropdown menus for key site sections."
 */
"use client";

import { Layers, Cpu, CreditCard, Feather } from "lucide-react";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "motion/react";
import { useLayoutEffect, useRef, useState } from "react";

const NAV_ITEMS = [
  {
    name: "Product",
    href: "#features",
    icon: Feather,
    active: true,
    navigation: [
      {
        name: "Product overview",
        href: "#overview",
        description: "See the features that help teams move faster.",
      },
      {
        name: "Workflow insights",
        href: "#analytics",
        description: "Turn activity into clear decisions and momentum.",
      },
      {
        name: "Built to connect",
        href: "#integrations",
        description: "Plug into the tools your team already relies on.",
      },
    ],
  },
  {
    name: "Solutions",
    href: "#solutions",
    icon: Layers,
    navigation: [
      {
        name: "For startups",
        href: "#startups",
        description: "Launch faster with a lean setup that scales.",
      },
      {
        name: "For teams",
        href: "#teams",
        description: "Keep projects aligned, visible, and moving.",
      },
      {
        name: "Enterprise",
        href: "#enterprise",
        description: "Power large organizations with security and control.",
      },
    ],
  },
  {
    name: "Resources",
    href: "#hardware",
    icon: Cpu,
    navigation: [
      {
        name: "Guides",
        href: "#processors",
        description: "Learn practical ways to improve delivery and quality.",
      },
      {
        name: "Case studies",
        href: "#graphics",
        description: "See how teams ship better outcomes with less friction.",
      },
      {
        name: "Support",
        href: "#accessories",
        description: "Get the help you need when your team is moving quickly.",
      },
    ],
  },
  {
    name: "Pricing",
    href: "#pricing",
    icon: CreditCard,
    navigation: [
      {
        name: "Starter",
        href: "#free",
        description: "Get the essentials for launching with confidence.",
      },
      {
        name: "Growth",
        href: "#pro",
        description: "Unlock more power for fast-moving teams.",
      },
      {
        name: "Scale",
        href: "#enterprise-plan",
        description: "Custom pricing for complex operations and support.",
      },
    ],
  },
];

type SubItems = (typeof NAV_ITEMS)[number]["navigation"];
type Size = { w: number; h: number };

const spring = {
  type: "spring" as const,
  stiffness: 600,
  damping: 45,
  mass: 0.6,
};

const instantTransition = { duration: 0 };

function SubmenuList({ items }: { items: SubItems }) {
  return (
    <ul className="space-y-4">
      {items.map((nav) => (
        <li key={nav.href} className="space-y-px text-sm">
          <h4 className="text-foreground">{nav.name}</h4>
          <p className="text-muted-foreground/70">{nav.description}</p>
        </li>
      ))}
    </ul>
  );
}

export default function Header04() {
  const [hovered, setHovered] = useState<string | null>(null);
  const [shown, setShown] = useState<string>(NAV_ITEMS[0].href);
  const [anchorX, setAnchorX] = useState(0);
  const [instant, setInstant] = useState(true);
  const [sizes, setSizes] = useState<Record<string, Size>>({});
  const sizeRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const activeItem = hovered ?? NAV_ITEMS.find((item) => item.active)?.href;
  const isOpen = hovered !== null;
  const current = NAV_ITEMS.find((item) => item.href === shown) ?? NAV_ITEMS[0];
  const size = sizes[current.href];
  const move = instant ? instantTransition : spring;

  useLayoutEffect(() => {
    const measure = () => {
      const next: Record<string, Size> = {};
      NAV_ITEMS.forEach((item) => {
        const el = sizeRefs.current[item.href];
        if (el) next[item.href] = { w: el.offsetWidth, h: el.offsetHeight };
      });
      setSizes((prev) => (JSON.stringify(prev) === JSON.stringify(next) ? prev : next));
    };

    measure();

    const observer = new ResizeObserver(measure);
    NAV_ITEMS.forEach((item) => {
      const el = sizeRefs.current[item.href];
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const open = (href: string, el: HTMLElement) => {
    setInstant(hovered === null);
    setShown(href);
    setAnchorX(el.offsetLeft + el.offsetWidth / 2);
    setHovered(href);
  };

  return (
    <nav
      onPointerLeave={() => setHovered(null)}
      className="bg-card outline-card relative top-0 z-40 w-full max-w-lg overflow-visible rounded-full p-1 shadow-md backdrop-blur-md">
      <ul className="bg-muted flex justify-between overflow-visible rounded-full border p-1 shadow-2xs">
        {NAV_ITEMS.map((item) => {
          const isActive = activeItem === item.href;
          const Icon = item.icon;

          return (
            <li
              key={item.href}
              onPointerEnter={(e) => open(item.href, e.currentTarget)}
              onFocus={(e) => open(item.href, e.currentTarget)}
              onBlur={() => setHovered(null)}
              tabIndex={0}
              className={cn(
                "relative flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full py-4 text-center text-sm font-semibold transition-colors duration-150",
                isActive ? "text-primary-foreground" : "text-muted-foreground",
              )}>
              {isActive && (
                <motion.div
                  layoutId="active-nav"
                  className="bg-primary absolute inset-0 z-0 rounded-full shadow-xs"
                  transition={spring}
                />
              )}

              <Icon size={16} className="relative z-10" />

              <span className="relative z-10">{item.name}</span>
            </li>
          );
        })}
      </ul>

      <motion.div
        initial={false}
        animate={{
          left: anchorX,
          opacity: isOpen ? 1 : 0,
          y: isOpen ? 0 : -6,
          scale: isOpen ? 1 : 0.98,
        }}
        transition={{
          left: move,
          opacity: { duration: isOpen ? 0.1 : 0.08, ease: "easeOut" },
          y: isOpen ? spring : { duration: 0.1, ease: "easeOut" },
          scale: isOpen ? spring : { duration: 0.1, ease: "easeOut" },
        }}
        style={{
          x: "-50%",
          originY: 0,
          pointerEvents: isOpen ? "auto" : "none",
          willChange: "transform, opacity",
        }}
        className="absolute top-full z-50 mt-4 before:absolute before:inset-x-0 before:-top-4 before:h-4 before:content-['']">
        <motion.div
          initial={false}
          animate={size ? { width: size.w, height: size.h } : {}}
          transition={move}
          className="bg-muted relative overflow-hidden rounded-xl shadow-none">
          <AnimatePresence initial={false} mode="popLayout">
            <motion.div
              key={current.href}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.12, ease: "easeOut" }}
              className="w-max p-4 text-start">
              <SubmenuList items={current.navigation} />
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </motion.div>

      <div aria-hidden className="pointer-events-none invisible absolute top-0 left-0 -z-10">
        {NAV_ITEMS.map((item) => (
          <div
            key={item.href}
            ref={(el) => {
              sizeRefs.current[item.href] = el;
            }}
            className="absolute top-0 left-0 w-max p-4 text-start">
            <SubmenuList items={item.navigation} />
          </div>
        ))}
      </div>
    </nav>
  );
}
