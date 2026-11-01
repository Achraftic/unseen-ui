import Link from "next/link";
import { Logo } from "../features";
import { cn } from "cn";
import { siteConfig } from "@/lib/site";

type BrandLogoProps = {
  className?: string;
  logoClassName?: string;
  size?: "sm" | "md" | "lg";
};

const sizeVariants = {
  sm: {
    logo: "size-5",
    text: "text-sm",
    gap: "gap-1.5",
  },
  md: {
    logo: "size-6",
    text: "text-base",
    gap: "gap-2",
  },
  lg: {
    logo: "size-7",
    text: "text-lg",
    gap: "gap-2",
  },
};

export function BrandLogo({ className, logoClassName, size = "md" }: BrandLogoProps) {
  const styles = sizeVariants[size];

  return (
    <Link href="/" className={cn("text-foreground flex items-center", styles.gap, className)}>
      <Logo className={cn(styles.logo, logoClassName)} aria-hidden="true" />
      <span className={cn("text-base font-medium tracking-tight", styles.text)}>
        {siteConfig.name}
      </span>
    </Link>
  );
}
