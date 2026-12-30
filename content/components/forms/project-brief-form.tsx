/**
 * @title "Project Brief Form"
 * @description "Minimal project brief form with Zod validation, service and timeline selectors, and drag-and-drop file upload."
 */
"use client";

import * as React from "react";
import {
  Check,
  ChevronDown,
  File,
  FileArchive,
  FileImage,
  FileText,
  Loader2,
  Upload,
  X,
} from "lucide-react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const MAX_FILES = 10;
const MAX_FILE_SIZE_BYTES = 50 * 1024 * 1024;
const ALLOWED_EXTENSIONS = ["pdf", "png", "jpg", "jpeg", "svg", "webp", "zip", "doc", "docx"];

const uploadedFileSchema = z
  .object({
    id: z.string(),
    name: z.string().min(1, { error: "File name is required" }),
    size: z.string(),
    sizeBytes: z.number().max(MAX_FILE_SIZE_BYTES, { error: "Max file size is 50 MB" }),
    type: z.string(),
  })
  .refine(
    (file) => {
      const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
      return ALLOWED_EXTENSIONS.includes(ext);
    },
    { error: "Unsupported file type" },
  );

const projectBriefSchema = z.object({
  fullName: z.string().trim().min(2, { error: "Enter your name" }),
  email: z
    .string()
    .trim()
    .pipe(z.email({ error: "Enter a valid email" })),
  service: z.string().min(1, { error: "Select a service" }),
  budget: z.string().min(1, { error: "Select a timeline" }),
  description: z.string().trim().min(10, { error: "Add at least 10 characters" }),
  files: z
    .array(uploadedFileSchema)
    .min(1, { error: "Attach at least one file" })
    .max(MAX_FILES, { error: `Max ${MAX_FILES} files` }),
});

interface UploadedFileItem {
  id: string;
  name: string;
  size: string;
  sizeBytes: number;
  type: string;
}

const SERVICE_OPTIONS = [
  "Design system",
  "Web app",
  "Mobile app",
  "API and cloud",
  "AI integration",
];

const TIMELINE_OPTIONS = [
  "2 to 4 weeks ($10k - $20k)",
  "1 to 2 months ($25k - $50k)",
  "3+ months ($60k+)",
  "Flexible",
];

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function getFileIcon(fileName: string) {
  const ext = fileName.split(".").pop()?.toLowerCase() ?? "";
  if (["png", "jpg", "jpeg", "svg", "webp"].includes(ext)) {
    return <FileImage aria-hidden="true" className="text-muted-foreground size-4" />;
  }
  if (["zip", "rar", "tar", "gz"].includes(ext)) {
    return <FileArchive aria-hidden="true" className="text-muted-foreground size-4" />;
  }
  if (["pdf", "doc", "docx", "txt"].includes(ext)) {
    return <FileText aria-hidden="true" className="text-muted-foreground size-4" />;
  }
  return <File aria-hidden="true" className="text-muted-foreground size-4" />;
}

export default function ProjectBriefForm() {
  const baseId = React.useId();
  const nameId = `${baseId}-name`;
  const emailId = `${baseId}-email`;
  const filesId = `${baseId}-files`;
  const briefId = `${baseId}-brief`;

  const [fullName, setFullName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [selectedService, setSelectedService] = React.useState("");
  const [selectedTimeline, setSelectedTimeline] = React.useState("");
  const [description, setDescription] = React.useState("");
  const [files, setFiles] = React.useState<UploadedFileItem[]>([]);
  const [isDragging, setIsDragging] = React.useState(false);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [submittedEmail, setSubmittedEmail] = React.useState<string | null>(null);
  const [errors, setErrors] = React.useState<Record<string, string>>({});

  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const clearError = (field: string) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleProcessFiles = (newFiles: FileList | null) => {
    if (!newFiles || newFiles.length === 0) return;

    const incoming = Array.from(newFiles);
    if (files.length + incoming.length > MAX_FILES) {
      setErrors((prev) => ({ ...prev, files: `Max ${MAX_FILES} files` }));
      return;
    }

    const accepted: UploadedFileItem[] = [];
    let fileError: string | null = null;

    for (const file of incoming) {
      const ext = file.name.split(".").pop()?.toLowerCase() ?? "";

      if (!ALLOWED_EXTENSIONS.includes(ext)) {
        fileError = `"${file.name}" is not supported`;
        break;
      }

      if (file.size > MAX_FILE_SIZE_BYTES) {
        fileError = `"${file.name}" exceeds 50 MB`;
        break;
      }

      accepted.push({
        id: `${file.name}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        name: file.name,
        size: formatFileSize(file.size),
        sizeBytes: file.size,
        type: file.type || ext,
      });
    }

    if (fileError) {
      setErrors((prev) => ({ ...prev, files: fileError }));
      return;
    }

    setFiles((prev) => [...prev, ...accepted]);
    clearError("files");
  };

  const handleDragOver = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isDragging) setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
      setIsDragging(false);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    handleProcessFiles(e.dataTransfer.files);
  };

  const handleRemoveFile = (id: string) => {
    setFiles((prev) => prev.filter((file) => file.id !== id));
  };

  const validate = () => {
    const result = projectBriefSchema.safeParse({
      fullName,
      email,
      service: selectedService,
      budget: selectedTimeline,
      description,
      files,
    });

    if (!result.success) {
      const flattened = z.flattenError(result.error);
      const nextErrors: Record<string, string> = {};

      for (const [key, msgs] of Object.entries(flattened.fieldErrors)) {
        if (msgs?.[0]) nextErrors[key] = msgs[0];
      }

      if (flattened.formErrors.length > 0 && !nextErrors.files) {
        nextErrors.files = flattened.formErrors[0];
      }

      setErrors(nextErrors);
      return false;
    }

    setErrors({});
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 400));
    setIsSubmitting(false);
    setSubmittedEmail(email.trim());
  };

  const handleReset = () => {
    setFullName("");
    setEmail("");
    setSelectedService("");
    setSelectedTimeline("");
    setDescription("");
    setFiles([]);
    setErrors({});
    setSubmittedEmail(null);
  };

  if (submittedEmail) {
    return (
      <div className="bg-card text-card-foreground mx-auto w-full max-w-xl rounded-3xl p-8 text-center shadow-none sm:p-12">
        <div className="bg-muted mx-auto flex size-10 items-center justify-center rounded-full">
          <Check aria-hidden="true" className="text-foreground size-5" />
        </div>
        <h2 className="text-foreground mt-4 text-xl font-medium tracking-tight">Brief sent</h2>
        <p className="text-muted-foreground mt-1.5 text-sm">
          Confirmation sent to {submittedEmail}.
        </p>
        <Button variant="outline" onClick={handleReset} className="mt-6 h-10 rounded-xl px-5">
          New brief
        </Button>
      </div>
    );
  }

  return (
    <div className="bg-card text-card-foreground mx-auto w-full max-w-xl rounded-3xl p-6 shadow-none sm:p-8 md:p-10">
      <div className="space-y-1.5">
        <h2 className="text-foreground text-xl font-medium tracking-tight sm:text-2xl">
          Project brief
        </h2>
        <p className="text-muted-foreground text-sm">
          Share your scope and attach reference files.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor={nameId} className="text-sm font-medium">
              Name
            </Label>
            <Input
              id={nameId}
              autoComplete="name"
              placeholder="Alex Morgan"
              value={fullName}
              aria-invalid={Boolean(errors.fullName)}
              onChange={(e) => {
                setFullName(e.target.value);
                clearError("fullName");
              }}
              className="bg-muted/60 h-11 rounded-xl border-0 px-3.5 text-sm shadow-none transition-colors focus-visible:ring-1"
            />
            {errors.fullName && <p className="text-destructive text-xs">{errors.fullName}</p>}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor={emailId} className="text-sm font-medium">
              Email
            </Label>
            <Input
              id={emailId}
              type="email"
              autoComplete="email"
              spellCheck={false}
              placeholder="alex@company.com"
              value={email}
              aria-invalid={Boolean(errors.email)}
              onChange={(e) => {
                setEmail(e.target.value);
                clearError("email");
              }}
              className="bg-muted/60 h-11 rounded-xl border-0 px-3.5 text-sm shadow-none transition-colors focus-visible:ring-1"
            />
            {errors.email && <p className="text-destructive text-xs">{errors.email}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label className="text-sm font-medium">Service</Label>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  type="button"
                  variant="ghost"
                  aria-invalid={Boolean(errors.service)}
                  className="bg-muted/60 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-muted h-11 w-full justify-between rounded-xl px-3.5 text-sm font-normal shadow-none transition-colors">
                  <span
                    className={cn(
                      "truncate",
                      selectedService ? "text-foreground" : "text-muted-foreground",
                    )}>
                    {selectedService || "Select service"}
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className="text-muted-foreground ml-2 size-4 shrink-0"
                  />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="start"
                className="w-(--radix-dropdown-menu-trigger-width) max-w-[calc(100vw-2.5rem)] rounded-xl p-1 shadow-none">
                {SERVICE_OPTIONS.map((service) => (
                  <DropdownMenuItem
                    key={service}
                    onClick={() => {
                      setSelectedService(service);
                      clearError("service");
                    }}
                    className="flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-sm">
                    <span>{service}</span>
                    {selectedService === service && (
                      <Check aria-hidden="true" className="text-foreground size-4 shrink-0" />
                    )}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            {errors.service && <p className="text-destructive text-xs">{errors.service}</p>}
          </div>

          <div className="space-y-1.5">
            <Label className="text-sm font-medium">Timeline</Label>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  type="button"
                  variant="ghost"
                  aria-invalid={Boolean(errors.budget)}
                  className="bg-muted/60 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-muted h-11 w-full justify-between rounded-xl px-3.5 text-sm font-normal shadow-none transition-colors">
                  <span
                    className={cn(
                      "truncate",
                      selectedTimeline ? "text-foreground" : "text-muted-foreground",
                    )}>
                    {selectedTimeline || "Select timeline"}
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className="text-muted-foreground ml-2 size-4 shrink-0"
                  />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="start"
                className="w-(--radix-dropdown-menu-trigger-width) max-w-[calc(100vw-2.5rem)] rounded-xl p-1 shadow-none">
                {TIMELINE_OPTIONS.map((timeline) => (
                  <DropdownMenuItem
                    key={timeline}
                    onClick={() => {
                      setSelectedTimeline(timeline);
                      clearError("budget");
                    }}
                    className="flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-sm">
                    <span>{timeline}</span>
                    {selectedTimeline === timeline && (
                      <Check aria-hidden="true" className="text-foreground size-4 shrink-0" />
                    )}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            {errors.budget && <p className="text-destructive text-xs">{errors.budget}</p>}
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <Label htmlFor={filesId} className="text-sm font-medium">
              Files
            </Label>
            <span className="text-muted-foreground text-xs tabular-nums">
              {files.length}/{MAX_FILES} max, 50 MB
            </span>
          </div>

          <label
            htmlFor={filesId}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={cn(
              "has-[:focus-visible]:ring-ring/50 flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed px-4 py-6 text-center transition-[color,background-color,border-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] has-[:focus-visible]:ring-2",
              errors.files
                ? "border-destructive/60 bg-destructive/5"
                : isDragging
                  ? "border-foreground bg-accent"
                  : "border-input bg-muted/40 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-muted/70",
            )}>
            <input
              ref={fileInputRef}
              id={filesId}
              type="file"
              multiple
              accept=".pdf,.png,.jpg,.jpeg,.svg,.webp,.zip,.doc,.docx"
              className="sr-only"
              onChange={(e) => {
                handleProcessFiles(e.target.files);
                if (fileInputRef.current) fileInputRef.current.value = "";
              }}
            />
            <Upload
              aria-hidden="true"
              className={cn("size-4", errors.files ? "text-destructive" : "text-muted-foreground")}
            />
            <p className="text-foreground mt-2 text-sm font-medium">Drop files or browse</p>
            <p className="text-muted-foreground mt-0.5 text-xs">PDF, PNG, JPG, SVG, DOC, ZIP</p>
          </label>

          {errors.files && <p className="text-destructive text-xs">{errors.files}</p>}

          {files.length > 0 && (
            <ul className="mt-2 space-y-1.5">
              {files.map((file) => (
                <li
                  key={file.id}
                  className="bg-muted/60 flex items-center justify-between gap-3 rounded-xl px-3 py-2">
                  <div className="flex min-w-0 flex-1 items-center gap-2.5">
                    <span className="bg-card flex size-8 shrink-0 items-center justify-center rounded-lg">
                      {getFileIcon(file.name)}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-foreground truncate text-sm font-medium">{file.name}</p>
                      <p className="text-muted-foreground text-xs tabular-nums">{file.size}</p>
                    </div>
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => handleRemoveFile(file.id)}
                    className="text-muted-foreground [@media(hover:hover)_and_(pointer:fine)]:hover:bg-card [@media(hover:hover)_and_(pointer:fine)]:hover:text-foreground size-8 shrink-0 rounded-lg"
                    aria-label={`Remove ${file.name}`}>
                    <X aria-hidden="true" className="size-4" />
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <Label htmlFor={briefId} className="text-sm font-medium">
              Brief
            </Label>
            <span className="text-muted-foreground text-xs tabular-nums">
              {description.length}/500
            </span>
          </div>
          <Textarea
            id={briefId}
            rows={4}
            maxLength={500}
            placeholder="Goals, key features, or constraints"
            value={description}
            aria-invalid={Boolean(errors.description)}
            onChange={(e) => {
              setDescription(e.target.value);
              clearError("description");
            }}
            className="bg-muted/60 resize-none rounded-xl border-0 p-3.5 text-sm shadow-none transition-colors focus-visible:ring-1"
          />
          {errors.description && <p className="text-destructive text-xs">{errors.description}</p>}
        </div>

        <Button
          type="submit"
          disabled={isSubmitting}
          className="h-11 w-full rounded-xl text-sm font-medium shadow-none transition-[color,background-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)]">
          {isSubmitting ? (
            <>
              <Loader2 aria-hidden="true" className="size-4 animate-spin" />
              Sending...
            </>
          ) : (
            "Send brief"
          )}
        </Button>
      </form>
    </div>
  );
}
