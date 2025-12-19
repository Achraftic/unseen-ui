import { ArrowUpRight } from "lucide-react";

const InvertedCard = () => {
  const tags = ["Accessible", "Customizable", "Open Source"];
  return (
    <div className="relative overflow-hidden rounded-3xl z-3">
      <div className="inverted-radius bg-stone-50 dark:bg-stone-800        min-h-60 min-w-70"></div>
      <div className="absolute bottom-0 right-0 blur-2xl size-30 bg-primary/80 rounded-full  "></div>
      <div className="absolute top-40 right-0 blur-2xl size-30 bg-foreground/10 rounded-full"></div>
      <div className="size-14 cursor-pointer right-2 top-0 absolute rounded-full bg-primary grid place-items-center z-20 group">
        <ArrowUpRight
          size={42}
          strokeWidth={1.3}
          className="text-primary-foreground/80 cursor-pointer transform transition-transform duration-300 ease-in-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 "
        />
      </div>

      <div className="absolute inset-0 flex flex-col justify-between text-left p-4 z-10">
        <span className="text-sm text-card-foreground font-medium">
          Explore Components
        </span>
        <h2 className="text-3xl font-light  text-card-foreground  leading-tight">
          Discover Why People Love Us
        </h2>
        <div className="text-xs text-muted-foreground space-x-2">
          {tags.map((tag, i) => (
            <span key={i}>{tag}</span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default InvertedCard;
