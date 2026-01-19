import { cn } from "@/lib/utils";

interface PreviewProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export function Preview({ children, className, ...props }: PreviewProps) {
  return (
    <div
      className={cn(
        "not-prose flex min-h-[350px] w-full items-center justify-center rounded-lg bg-background p-10",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
