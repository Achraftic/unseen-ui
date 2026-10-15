/**
 * @title "Developer Stack & Profile Form"
 * @description "Full engineering profile form with Zod validation, searchable multi-select tag input, role selectors, experience level, and validation feedback."
 */
"use client";

import * as React from "react";
import { Check, ChevronsUpDown, Search, X, CheckCircle2, ChevronDown, Loader2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { z } from "zod";
import { cn } from "@/lib/utils";

const developerProfileSchema = z.object({
  fullName: z.string().trim().min(2, { error: "Full name is required (at least 2 characters)" }),
  email: z
    .string()
    .trim()
    .pipe(z.email({ error: "Please enter a valid work email" })),
  role: z.string().min(1, { error: "Please select your primary role" }),
  experience: z.string().min(1, { error: "Please select experience level" }),
  skills: z.array(z.string()).min(1, { error: "Please select at least one technology or skill" }),
  bio: z.string().optional(),
});

interface OptionItem {
  id: string;
  name: string;
  category: string;
}

const AVAILABLE_TECH_STACK: OptionItem[] = [
  { id: "react", name: "React 19", category: "Frontend" },
  { id: "nextjs", name: "Next.js 16", category: "Framework" },
  { id: "typescript", name: "TypeScript", category: "Language" },
  { id: "tailwind", name: "Tailwind CSS v4", category: "Styling" },
  { id: "shadcn", name: "shadcn/ui", category: "UI Library" },
  { id: "nodejs", name: "Node.js", category: "Backend" },
  { id: "python", name: "Python", category: "AI / Backend" },
  { id: "golang", name: "Go", category: "Systems" },
  { id: "postgres", name: "PostgreSQL", category: "Database" },
  { id: "graphql", name: "GraphQL", category: "API" },
  { id: "docker", name: "Docker", category: "DevOps" },
  { id: "redis", name: "Redis", category: "Cache" },
  { id: "supabase", name: "Supabase", category: "BaaS" },
  { id: "prisma", name: "Prisma", category: "ORM" },
];

const ROLE_OPTIONS = [
  "Senior Fullstack Engineer",
  "Frontend Systems Architect",
  "Backend & Cloud Engineer",
  "Mobile Application Engineer",
  "AI & Machine Learning Engineer",
];

const EXPERIENCE_OPTIONS = [
  "Junior (1 - 2 Years)",
  "Mid-Level (3 - 5 Years)",
  "Senior (5 - 8 Years)",
  "Staff / Principal (8+ Years)",
];

export default function MultiSelect01() {
  const [fullName, setFullName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [role, setRole] = React.useState("");
  const [experience, setExperience] = React.useState("");
  const [selectedIds, setSelectedIds] = React.useState<string[]>([
    "nextjs",
    "typescript",
    "tailwind",
  ]);
  const [bio, setBio] = React.useState("");
  const [popoverOpen, setPopoverOpen] = React.useState(false);
  const [search, setSearch] = React.useState("");
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isSuccess, setIsSuccess] = React.useState(false);
  const [errors, setErrors] = React.useState<Record<string, string>>({});

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
    if (errors.skills) setErrors((prev) => ({ ...prev, skills: "" }));
  };

  const removeTag = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedIds((prev) => prev.filter((item) => item !== id));
  };

  const clearAll = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedIds([]);
  };

  const filteredOptions = AVAILABLE_TECH_STACK.filter(
    (opt) =>
      opt.name.toLowerCase().includes(search.toLowerCase()) ||
      opt.category.toLowerCase().includes(search.toLowerCase()),
  );

  const selectedOptions = AVAILABLE_TECH_STACK.filter((opt) => selectedIds.includes(opt.id));

  const validate = () => {
    const result = developerProfileSchema.safeParse({
      fullName,
      email,
      role,
      experience,
      skills: selectedIds,
      bio,
    });

    if (!result.success) {
      const flattened = z.flattenError(result.error);
      const nextErrors: Record<string, string> = {};
      for (const [key, msgs] of Object.entries(flattened.fieldErrors)) {
        if (msgs?.[0]) {
          nextErrors[key] = msgs[0];
        }
      }
      setErrors(nextErrors);
      return false;
    }

    setErrors({});
    return true;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 700);
  };

  const handleReset = () => {
    setFullName("");
    setEmail("");
    setRole("");
    setExperience("");
    setSelectedIds(["nextjs", "typescript", "tailwind"]);
    setBio("");
    setErrors({});
    setIsSuccess(false);
  };

  if (isSuccess) {
    return (
      <div className="mx-auto w-full max-w-xl rounded-2xl bg-card p-8 text-center text-card-foreground shadow-none sm:rounded-3xl md:p-12">
        <div className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-foreground text-background sm:size-14">
          <CheckCircle2 className="size-6 sm:size-7" />
        </div>
        <h3 className="mt-4 font-medium text-foreground text-xl tracking-tight sm:mt-6 sm:text-2xl md:text-3xl">
          Profile & Stack Saved
        </h3>
        <p className="mx-auto mt-2 max-w-md text-muted-foreground text-xs sm:text-sm">
          Your engineering profile and core technology preferences have been successfully
          configured.
        </p>

        <div className="mt-6 space-y-3 rounded-2xl bg-muted/30 p-4 text-left sm:mt-8 sm:space-y-3.5 sm:p-6">
          <div className="flex flex-col gap-0.5 text-xs sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:text-sm">
            <span className="shrink-0 text-muted-foreground">Developer:</span>
            <span className="break-all text-left font-medium text-foreground sm:text-right">
              {fullName} ({email})
            </span>
          </div>
          <div className="flex flex-col gap-0.5 text-xs sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:text-sm">
            <span className="shrink-0 text-muted-foreground">Primary Role:</span>
            <span className="text-left font-medium text-foreground sm:text-right">{role}</span>
          </div>
          <div className="flex flex-col gap-0.5 text-xs sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:text-sm">
            <span className="shrink-0 text-muted-foreground">Experience Level:</span>
            <span className="text-left font-medium text-foreground sm:text-right">
              {experience}
            </span>
          </div>
          <div className="space-y-1.5 pt-1">
            <span className="text-muted-foreground text-xs">
              Selected Stack ({selectedOptions.length}):
            </span>
            <div className="flex flex-wrap gap-1.5">
              {selectedOptions.map((opt) => (
                <Badge key={opt.id} variant="secondary" className="rounded-md px-2 py-0.5 text-xs">
                  {opt.name}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 flex justify-center sm:mt-8">
          <Button
            type="button"
            variant="outline"
            onClick={handleReset}
            className="w-full rounded-full px-6 active:scale-[0.98] sm:w-auto">
            Edit Profile & Stack
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-2xl rounded-2xl bg-card p-4 text-card-foreground shadow-none sm:rounded-3xl sm:p-8 md:p-12">
      {/* Header */}
      <div className="space-y-1.5 sm:space-y-2">
        <h3 className="font-medium text-foreground text-xl tracking-tight sm:text-2xl">
          Developer Profile & Stack Setup
        </h3>
        <p className="text-muted-foreground text-xs sm:text-sm">
          Configure your engineering role, experience level, and select the core technologies you
          work with.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-8 space-y-7">
        {/* Contact Info */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
          <div className="space-y-1.5 sm:space-y-2.5">
            <Label htmlFor="dev-name" className="text-xs sm:text-sm">
              Full Name
            </Label>
            <Input
              id="dev-name"
              placeholder="e.g. Jordan Lee"
              value={fullName}
              onChange={(e) => {
                setFullName(e.target.value);
                if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: "" }));
              }}
              className="h-11 bg-muted/40 px-3.5 text-base shadow-none focus-visible:ring-1 sm:px-4 sm:text-sm"
            />
            {errors.fullName && <p className="text-destructive text-xs">{errors.fullName}</p>}
          </div>

          <div className="space-y-1.5 sm:space-y-2.5">
            <Label htmlFor="dev-email" className="text-xs sm:text-sm">
              Work Email
            </Label>
            <Input
              id="dev-email"
              type="email"
              placeholder="jordan@domain.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors((prev) => ({ ...prev, email: "" }));
              }}
              className="h-11 bg-muted/40 px-3.5 text-base shadow-none focus-visible:ring-1 sm:px-4 sm:text-sm"
            />
            {errors.email && <p className="text-destructive text-xs">{errors.email}</p>}
          </div>
        </div>

        {/* Role & Experience Dropdowns */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
          {/* Primary Role */}
          <div className="space-y-1.5 sm:space-y-2.5">
            <Label className="text-xs sm:text-sm">Primary Engineering Role</Label>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  type="button"
                  variant="outline"
                  className="h-11 w-full justify-between bg-muted/40 px-3.5 font-normal text-xs shadow-none hover:bg-muted/60 sm:px-4 sm:text-sm">
                  <span
                    className={
                      role
                        ? "truncate font-medium text-foreground"
                        : "truncate text-muted-foreground"
                    }>
                    {role || "Select role domain..."}
                  </span>
                  <ChevronDown className="ml-2 size-4 shrink-0 text-muted-foreground" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="start"
                className="w-(--radix-dropdown-menu-trigger-width) max-w-[calc(100vw-2.5rem)] p-1.5 shadow-lg">
                {ROLE_OPTIONS.map((item) => (
                  <DropdownMenuItem
                    key={item}
                    onClick={() => {
                      setRole(item);
                      if (errors.role) setErrors((prev) => ({ ...prev, role: "" }));
                    }}
                    className="flex cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-xs sm:px-3.5 sm:py-2.5 sm:text-sm">
                    <span>{item}</span>
                    {role === item && <Check className="size-4 shrink-0 text-foreground" />}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            {errors.role && <p className="text-destructive text-xs">{errors.role}</p>}
          </div>

          {/* Experience Level */}
          <div className="space-y-1.5 sm:space-y-2.5">
            <Label className="text-xs sm:text-sm">Experience Level</Label>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  type="button"
                  variant="outline"
                  className="h-11 w-full justify-between bg-muted/40 px-3.5 font-normal text-xs shadow-none hover:bg-muted/60 sm:px-4 sm:text-sm">
                  <span
                    className={
                      experience
                        ? "truncate font-medium text-foreground"
                        : "truncate text-muted-foreground"
                    }>
                    {experience || "Select experience..."}
                  </span>
                  <ChevronDown className="ml-2 size-4 shrink-0 text-muted-foreground" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="start"
                className="w-(--radix-dropdown-menu-trigger-width) max-w-[calc(100vw-2.5rem)] p-1.5 shadow-lg">
                {EXPERIENCE_OPTIONS.map((item) => (
                  <DropdownMenuItem
                    key={item}
                    onClick={() => {
                      setExperience(item);
                      if (errors.experience) setErrors((prev) => ({ ...prev, experience: "" }));
                    }}
                    className="flex cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-xs sm:px-3.5 sm:py-2.5 sm:text-sm">
                    <span>{item}</span>
                    {experience === item && <Check className="size-4 shrink-0 text-foreground" />}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            {errors.experience && <p className="text-destructive text-xs">{errors.experience}</p>}
          </div>
        </div>

        {/* Multi-Select Tag Input Zone */}
        <div className="space-y-2 sm:space-y-2.5">
          <div className="flex items-center justify-between">
            <Label className="text-xs sm:text-sm">Core Tech Stack & Frameworks</Label>
            {selectedIds.length > 0 && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={clearAll}
                className="h-auto p-0 font-normal text-muted-foreground text-xs hover:text-foreground active:scale-95">
                Clear all ({selectedIds.length})
              </Button>
            )}
          </div>

          <Popover open={popoverOpen} onOpenChange={setPopoverOpen}>
            <PopoverTrigger asChild>
              <Button
                type="button"
                variant="outline"
                role="combobox"
                aria-expanded={popoverOpen}
                className="h-auto min-h-11 w-full justify-between bg-muted/40 p-2.5 text-left font-normal shadow-none hover:bg-muted/60 sm:min-h-12 sm:p-3">
                <div className="flex flex-wrap items-center gap-1.5 pr-2 sm:gap-2">
                  {selectedOptions.length === 0 ? (
                    <span className="pl-1 text-muted-foreground text-xs sm:text-sm">
                      Search and select technologies...
                    </span>
                  ) : (
                    selectedOptions.slice(0, 3).map((item) => (
                      <Badge
                        key={item.id}
                        variant="secondary"
                        className="max-w-[130px] gap-1.5 truncate rounded-xl bg-card py-1 pr-1.5 pl-2.5 font-medium text-card-foreground text-xs sm:max-w-none sm:py-1.5 sm:pr-2 sm:pl-3">
                        <span className="truncate">{item.name}</span>
                        <span
                          role="button"
                          tabIndex={0}
                          onClick={(e) => removeTag(item.id, e)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              removeTag(item.id, e as unknown as React.MouseEvent);
                            }
                          }}
                          className="shrink-0 cursor-pointer rounded-full p-0.5 text-muted-foreground hover:bg-foreground/10 hover:text-foreground"
                          title={`Remove ${item.name}`}>
                          <X className="size-3" />
                        </span>
                      </Badge>
                    ))
                  )}

                  {selectedOptions.length > 3 && (
                    <Badge
                      variant="outline"
                      className="rounded-xl px-2 py-1 text-muted-foreground text-xs sm:px-2.5 sm:py-1.5">
                      +{selectedOptions.length - 3} more
                    </Badge>
                  )}
                </div>

                <ChevronsUpDown className="ml-2 size-4 shrink-0 text-muted-foreground opacity-60" />
              </Button>
            </PopoverTrigger>

            <PopoverContent
              className="w-[calc(100vw-2.5rem)] max-w-sm bg-card p-3 text-card-foreground shadow-xl sm:w-96"
              align="start">
              {/* Search Field */}
              <div className="mb-3 flex items-center gap-2.5 rounded-xl bg-muted/50 px-3 py-2 sm:px-3.5 sm:py-2.5">
                <Search className="size-4 shrink-0 text-muted-foreground" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Filter technologies or categories..."
                  className="w-full bg-transparent text-foreground text-xs placeholder:text-muted-foreground focus:outline-none sm:text-sm"
                />
                {search && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => setSearch("")}
                    className="size-4 shrink-0 text-muted-foreground hover:text-foreground">
                    <X className="size-3" />
                  </Button>
                )}
              </div>

              {/* Options List */}
              <div className="max-h-60 space-y-1.5 overflow-y-auto pr-1">
                {filteredOptions.length === 0 ? (
                  <div className="py-6 text-center text-muted-foreground text-xs">
                    No matching technologies found.
                  </div>
                ) : (
                  filteredOptions.map((opt) => {
                    const isSelected = selectedIds.includes(opt.id);
                    return (
                      <div
                        key={opt.id}
                        onClick={() => toggleSelect(opt.id)}
                        className={cn(
                          "flex cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-xs transition-colors hover:bg-muted/70 sm:px-3.5 sm:py-2.5 sm:text-sm",
                          isSelected && "bg-muted font-medium text-foreground",
                        )}>
                        <div className="flex items-center gap-2 sm:gap-2.5">
                          <span>{opt.name}</span>
                          <span className="rounded-md bg-muted/80 px-1.5 py-0.5 text-[10px] text-muted-foreground">
                            {opt.category}
                          </span>
                        </div>

                        <div
                          className={cn(
                            "flex size-4 shrink-0 items-center justify-center rounded-xs transition-colors",
                            isSelected
                              ? "bg-foreground text-background"
                              : "border border-border opacity-40",
                          )}>
                          {isSelected && <Check className="size-3 stroke-[2.5]" />}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              <div className="mt-3 flex items-center justify-between border-border/40 border-t px-1.5 pt-3 text-muted-foreground text-xs">
                <span>
                  {selectedIds.length} {selectedIds.length > 1 ? "items" : "item"} selected
                </span>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setPopoverOpen(false)}
                  className="h-7 px-3 text-foreground text-xs">
                  Done
                </Button>
              </div>
            </PopoverContent>
          </Popover>

          {errors.skills && <p className="text-destructive text-xs">{errors.skills}</p>}
        </div>

        {/* Bio / Project Focus */}
        <div className="space-y-1.5 sm:space-y-2.5">
          <div className="flex items-center justify-between">
            <Label htmlFor="dev-bio" className="text-xs sm:text-sm">
              Engineering Focus & Summary
            </Label>
            <span className="text-muted-foreground text-xs">{bio.length} / 300</span>
          </div>
          <Textarea
            id="dev-bio"
            rows={3}
            maxLength={300}
            placeholder="Briefly describe the systems you specialize in building and your key technical interests..."
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            className="bg-muted/40 p-3 text-base shadow-none focus-visible:ring-1 sm:p-3.5 sm:text-sm"
          />
        </div>

        {/* Submit */}
        <div className="pt-2 sm:pt-4">
          <Button
            type="submit"
            disabled={isSubmitting}
            className="h-11 w-full font-medium text-sm shadow-none transition-transform active:scale-[0.98]">
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 size-4 animate-spin" />
                Saving Profile & Stack...
              </>
            ) : (
              "Save Developer Profile"
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
