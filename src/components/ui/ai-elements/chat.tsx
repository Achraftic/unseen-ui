"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  ArchiveIcon,
  ArrowRight,
  AudioLinesIcon,
  Code,
  Columns,
  Database,
  Grid3X3,
  Layout,
  LayoutTemplateIcon,
  Sparkles,
  Zap,
  ZapIcon,
} from "lucide-react";
import { useState } from "react";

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
  const [open, setOpen] = useState(true);
  return (
    <div className="bg-background relative grid items-center">
      <div className="m-auto flex w-full max-w-3xl flex-col gap-5">
        <div className="flex h-66 items-end rounded-4xl shadow-sm shadow-foreground/10 px-4 py-10 md:px-6">
          <h1 className="text-3xl font-medium text-foreground">
            Turn you
            <span className="text-foreground dark:text-foreground">
              {" "}
              ideas
            </span>{" "}
            into{" "}
            <span className="text-foreground dark:text-foreground">
              interfaces
            </span>
          </h1>
        </div>

        <div className="h-full rounded-4xl bg-background/80 py-4 shadow-sm shadow-foreground/10  ">
          <textarea
            className="min-h-24 w-full resize-none border-0 p-4 text-foreground outline-0 placeholder:text-foreground focus:border-transparent focus:ring-0 focus:outline-none"
            placeholder="Type here your prompt..."
          />

          <div className="flex justify-between gap-1.5 px-4">
            <div className="flex items-center gap-1">
              <Button
                size="icon"
                variant="outline"
                className="bg-background/20 inset-shadow-muted rounded-full border-0 inset-shadow-sm"
              >
                <ArchiveIcon />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-background/20 inset-shadow-muted hidden rounded-full border-0 inset-shadow-sm md:block"
              >
                Design Style
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="inset-shadow-muted rounded-full border-0 inset-shadow-sm"
              >
                <ArchiveIcon /> Ideas
              </Button>
            </div>
            <div className="flex w-full items-center justify-end gap-1">
              <Button
                size="lg"
                variant="outline"
                className="bg-background/20 inset-shadow-muted rounded-full border-0 inset-shadow-sm"
              >
                <ZapIcon /> Framer Ai
              </Button>
              <Button
                size="lg"
                variant="default"
                className="rounded-full inset-shadow-xs inset-shadow-muted/80"
              >
                <AudioLinesIcon />
              </Button>
            </div>

            <div></div>
          </div>
        </div>

        <div className="flex flex-col gap-6 rounded-4xl shadow-sm shadow-foreground/10 px-4 py-8 md:px-6">
          <div className="flex flex-wrap gap-2 gap-y-3 *:flex-1">
            <Button
              size="lg"
              variant="outline"
              className="rounded-full bg-muted border-0"
            >
              <LayoutTemplateIcon /> Wireframe
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-background/20 rounded-full border-0"
            >
              <LayoutTemplateIcon /> Wireframe
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-background/20 rounded-full border-0"
            >
              <LayoutTemplateIcon /> Wireframe
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-background/20 rounded-full border-0"
            >
              <LayoutTemplateIcon /> Wireframe
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-background/20 rounded-full border-0"
            >
              <LayoutTemplateIcon /> Wireframe
            </Button>
          </div>

          <div className="flex flex-col gap-1.5">
            {suggestions.map(({ icon, text }, index) => (
              <div
                key={index}
                className="group flex items-center gap-2 rounded-[10px] p-3 text-sm outline-muted transition-colors ease-in-out hover:bg-muted/60 hover:shadow hover:outline"
              >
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
