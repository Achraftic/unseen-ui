"use client";
import {
  ArchiveIcon,
  ArrowRight,
  AudioLinesIcon,
  Code,
  Database,
  LayoutTemplateIcon,
  Sparkles,
  ZapIcon,
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const suggestions = [
  {
    icon: <Sparkles size={16} strokeWidth={1.3} />,
    text: "Generate a UI layout from a description",
  },
  {
    icon: <Code size={16} strokeWidth={1.3} />,
    text: "Export clean React components",
  },
  {
    icon: <Database size={16} strokeWidth={1.3} />,
    text: "Add a backend model with one click",
  },
];
const Chat = () => {
  const [_open, _setOpen] = useState(true);
  return (
    <div className="relative grid items-center bg-background">
      <div className="m-auto flex w-full max-w-3xl flex-col gap-5">
        <div className="flex h-66 items-end rounded-4xl px-4 py-10 shadow-foreground/10 shadow-sm md:px-6">
          <h1 className="font-medium text-3xl text-foreground">
            Turn you
            <span className="text-foreground dark:text-foreground"> ideas</span> into{" "}
            <span className="text-foreground dark:text-foreground">interfaces</span>
          </h1>
        </div>

        <div className="inset-shadow-foreground/8 inset-shadow-xs h-full rounded-4xl bg-muted py-4 shadow-foreground/10 shadow-sm dark:inset-shadow-foreground/20">
          <textarea
            className="min-h-24 w-full resize-none border-0 p-4 text-foreground outline-0 placeholder:text-foreground focus:border-transparent focus:outline-none focus:ring-0"
            placeholder="Type here your prompt..."
          />

          <div className="flex justify-between gap-1.5 px-4">
            <div className="flex items-center gap-1">
              <Button
                size="icon"
                variant="normal"
                className="inset-shadow-muted-foreground/5 inset-shadow-xs rounded-xl border-0 bg-background font-light text-foreground dark:inset-shadow-muted-foreground/35 dark:bg-background">
                <ArchiveIcon />
              </Button>
              <Button
                size="lg"
                variant="normal"
                className="inset-shadow-muted-foreground/5 inset-shadow-xs rounded-xl border-0 bg-background font-light text-foreground dark:inset-shadow-muted-foreground/35 dark:bg-background">
                Design Style
              </Button>
              <Button
                size="lg"
                variant="normal"
                className="inset-shadow-muted-foreground/5 inset-shadow-xs rounded-xl border-0 bg-background font-light text-foreground dark:inset-shadow-muted-foreground/35 dark:bg-background">
                <ArchiveIcon /> Ideas
              </Button>
            </div>
            <div className="flex w-full items-center justify-end gap-1">
              <Button
                size="lg"
                variant="normal"
                className="inset-shadow-muted-foreground/5 inset-shadow-xs rounded-xl border-0 bg-background font-light text-foreground dark:inset-shadow-muted-foreground/35 dark:bg-background">
                <ZapIcon /> Framer Ai
              </Button>
              <Button
                size="lg"
                variant="default"
                className="inset-shadow-muted/80 inset-shadow-xs rounded-full">
                <AudioLinesIcon />
              </Button>
            </div>

            <div></div>
          </div>
        </div>

        <div className="flex flex-col gap-6 rounded-4xl px-4 py-8 shadow-foreground/10 shadow-sm md:px-6">
          <div className="flex flex-wrap gap-2 gap-y-3 *:flex-1">
            <Button size="lg" variant="normal" className="rounded-full border-0 bg-muted">
              <LayoutTemplateIcon /> Wireframe
            </Button>
            <Button size="lg" variant="normal" className="rounded-full border-0 bg-background/20">
              <LayoutTemplateIcon /> Wireframe
            </Button>
            <Button size="lg" variant="normal" className="rounded-full border-0 bg-background/20">
              <LayoutTemplateIcon /> Wireframe
            </Button>
            <Button size="lg" variant="normal" className="rounded-full border-0 bg-background/20">
              <LayoutTemplateIcon /> Wireframe
            </Button>
            <Button size="lg" variant="normal" className="rounded-full border-0 bg-background/20">
              <LayoutTemplateIcon /> Wireframe
            </Button>
          </div>

          <div className="flex flex-col gap-1.5">
            {suggestions.map(({ icon, text }, index) => (
              <div
                key={index}
                className="group normal-muted hover:normal flex items-center gap-2 rounded-[10px] p-3 text-sm transition-colors ease-in-out hover:bg-muted/60 hover:shadow">
                {icon}

                <span className="flex-1">{text}</span>
                <ArrowRight
                  strokeWidth={1.3}
                  size={16}
                  className="opacity-0 transition-opacity ease-in-out group-hover:opacity-100"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chat;
