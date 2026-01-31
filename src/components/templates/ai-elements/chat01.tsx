import { Button } from "@/components/ui/button";
import { ArchiveIcon, Plus, SendHorizonal } from "lucide-react";

const Chat01 = () => {
  return (
    <div className="w-full max-w-2xl rounded-4xl border-white/20 bg-linear-150 from-primary/80 via-emerald-50 to-primary/40 p-0.5 shadow-foreground/10 shadow-lg">
      <div className="inset-shadow-foreground/20 inset-shadow-sm h-max w-full rounded-4xl bg-muted/98 p-4 py-4 shadow-foreground/10 shadow-sm backdrop-blur-3xl">
        <textarea
          className="min-h-24 w-full resize-none border-0 p-4 text-foreground outline-0 placeholder:text-foreground/70 focus:border-transparent focus:outline-none focus:ring-0"
          placeholder="Type here your prompt..."
        />

        <div className="flex justify-between gap-1.5 rounded-xl p-1">
          <div className="flex items-center gap-1">
            <Button
              variant="outline"
              className="inset-shadow-muted-foreground/10 inset-shadow-xs rounded-xl border-0 bg-background font-light text-foreground dark:inset-shadow-muted-foreground/35 dark:bg-background">
              <Plus strokeWidth={1.4} />
            </Button>
            <Button
              variant="outline"
              className="inset-shadow-muted-foreground/10 inset-shadow-xs rounded-xl border-0 bg-background font-light text-foreground dark:inset-shadow-muted-foreground/35 dark:bg-background">
              Deep Search
            </Button>
            <Button
              variant="outline"
              className="inset-shadow-muted-foreground/10 inset-shadow-xs rounded-xl border-0 bg-background font-light text-foreground dark:inset-shadow-muted-foreground/35 dark:bg-background">
              <ArchiveIcon strokeWidth={1.4} /> Think
            </Button>
          </div>
          <Button className="rounded-xl">
            <SendHorizonal />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Chat01;
