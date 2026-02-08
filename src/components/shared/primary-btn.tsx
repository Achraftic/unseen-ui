import { cn } from "@/lib/utils";
import { Button } from "../ui/button";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type PrimaryBtnProps = React.ComponentProps<typeof Button>;

const PrimaryBtn = ({ className, ...props }: PrimaryBtnProps) => {
  return (
    <Button
      {...props}
      size="lg"
      asChild
      className={cn(
        "relative inset-shadow-sm inset-shadow-stone-100/80 overflow-hidden rounded-lg shadow shadow-primary/70",
        className,
      )}>
      <Link href="/docs">
        <span className="absolute bottom-0 h-2 w-full rotate-8 bg-white blur" />
        <p>Browse Components</p>
        <ArrowUpRight />
      </Link>
    </Button>
  );
};

export default PrimaryBtn;
