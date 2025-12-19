import { ArrowUpRight } from "lucide-react";

const InvertedCard = () => {
  const tags = [
    "Accessible",
    "Customizable",
    "Open Source",
    "Responsive",
    "Dark Mode",
  ];
  return (
    <div className="relative overflow-hidden  z-3 w-full">
      <div className="inverted-radius bg-zinc-950/40  w-full min-h-60"></div>
      <div className="absolute bottom-0 right-0 blur-2xl size-30 bg-primary/80 rounded-full  "></div>
      <div className="absolute top-40 right-0 blur-2xl size-30 bg-background/30 rounded-full"></div>
      <div className="size-14 cursor-pointer right-0 top-0 absolute  bg-primary grid place-items-center z-20 group inset-shadow-sm inset-shadow-accent">
        <ArrowUpRight
          size={42}
          strokeWidth={1.3}
          className="text-primary-foreground/80 cursor-pointer transform transition-transform duration-300 ease-in-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 "
        />
      </div>

      <div className="absolute inset-0 flex flex-col justify-between text-left p-4 z-10">
        <span className="text-sm text-background font-medium">
          Explore Components
        </span>
        <h2 className="text-3xl font-light  text-background  leading-tight">
          Discover a world of beautifully designed, accessible, and customizable
          components to elevate your projects.
        </h2>
        <div className="text-xs text-muted space-x-2">
          {tags.map((tag, i) => (
            <span key={i}>{tag}</span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default InvertedCard;
