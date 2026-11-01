/**
 * @title "Project Brief and Asset Dropzone Form"
 * @description "Full project request form featuring Zod validation, interactive dropdown selectors, drag-and-drop file upload zone, and real-time submission feedback."
 */
"use client";

import * as React from "react";
import {
  UploadCloud,
  FileText,
  FileImage,
  FileArchive,
  File,
  X,
  ChevronDown,
  Check,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { z } from "zod";

const MAX_FILE_SIZE_BYTES = 50 * 1024 * 1024; // 50MB
const ALLOWED_EXTENSIONS = ["pdf", "png", "jpg", "jpeg", "svg", "webp", "zip", "doc", "docx"];

const uploadedFileSchema = z
  .object({
    id: z.string(),
    name: z.string().min(1, { error: "File name is required" }),
    size: z.string(),
    sizeBytes: z.number().max(MAX_FILE_SIZE_BYTES, { error: "File size exceeds 50MB limit" }),
    type: z.string(),
    progress: z.number(),
  })
  .refine(
    (file) => {
      const ext = file.name.split(".").pop()?.toLowerCase() || "";
      return ALLOWED_EXTENSIONS.includes(ext);
    },
    { error: "Unsupported file format. Please upload PDF, PNG, JPG, SVG, ZIP, or DOC." },
  );

const dropzoneFormSchema = z.object({
  fullName: z.string().trim().min(2, { error: "Full name is required (at least 2 characters)" }),
  email: z
    .string()
    .trim()
    .pipe(z.email({ error: "Please enter a valid work email" })),
  service: z.string().min(1, { error: "Please select a service domain" }),
  budget: z.string().min(1, { error: "Please select an estimated project timeline" }),
  description: z
    .string()
    .trim()
    .min(10, { error: "Please describe your project (at least 10 characters)" }),
  files: z
    .array(uploadedFileSchema)
    .min(1, { error: "Please attach at least one project asset or specification document" })
    .max(10, { error: "You can attach a maximum of 10 files" }),
});

interface UploadedFileItem {
  id: string;
  name: string;
  size: string;
  sizeBytes: number;
  type: string;
  progress: number;
}

const SERVICE_OPTIONS = [
  "Brand Identity & Design System",
  "Fullstack Web Application (Next.js)",
  "Mobile App Development (React Native)",
  "Cloud Architecture & API Infrastructure",
  "AI Integration & LLM Tooling",
];

const BUDGET_OPTIONS = [
  "Rapid Sprint (2 - 4 Weeks | $10k - $20k)",
  "Standard Product (1 - 2 Months | $25k - $50k)",
  "Enterprise Scale (3+ Months | $60k+)",
  "Flexible / Advisory Retainer",
];

export default function DropzoneForm01() {
  const [fullName, setFullName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [selectedService, setSelectedService] = React.useState("");
  const [selectedBudget, setSelectedBudget] = React.useState("");
  const [description, setDescription] = React.useState("");
  const [files, setFiles] = React.useState<UploadedFileItem[]>([]);
  const [isDragging, setIsDragging] = React.useState(false);
  const [isSubmitting, _setIsSubmitting] = React.useState(false);
  const [errors, setErrors] = React.useState<Record<string, string>>({});

  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const getFileIcon = (fileName: string) => {
    const ext = fileName.split(".").pop()?.toLowerCase();
    if (["png", "jpg", "jpeg", "svg", "webp"].includes(ext || "")) {
      return <FileImage className="text-foreground size-5" />;
    }
    if (["zip", "rar", "tar", "gz"].includes(ext || "")) {
      return <FileArchive className="text-foreground size-5" />;
    }
    if (["pdf", "doc", "docx", "txt"].includes(ext || "")) {
      return <FileText className="text-foreground size-5" />;
    }
    return <File className="text-foreground size-5" />;
  };

  const handleProcessFiles = (newFiles: FileList | null) => {
    if (!newFiles || newFiles.length === 0) return;

    const fileList = Array.from(newFiles);
    const acceptedItems: UploadedFileItem[] = [];
    let fileError: string | null = null;

    for (const file of fileList) {
      const ext = file.name.split(".").pop()?.toLowerCase() || "";

      if (!ALLOWED_EXTENSIONS.includes(ext)) {
        fileError = `"${file.name}" has an unsupported format. Please upload PDF, PNG, JPG, SVG, ZIP, or DOC files.`;
        break;
      }

      if (file.size > MAX_FILE_SIZE_BYTES) {
        fileError = `"${file.name}" exceeds the 50MB size limit (${formatFileSize(file.size)}).`;
        break;
      }

      acceptedItems.push({
        id: `${file.name}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        name: file.name,
        size: formatFileSize(file.size),
        sizeBytes: file.size,
        type: file.type || ext,
        progress: 100,
      });
    }

    if (fileError) {
      setErrors((prev) => ({ ...prev, files: fileError }));
      return;
    }

    setFiles((prev) => [...prev, ...acceptedItems]);
    setErrors((prev) => {
      const next = { ...prev };
      delete next.files;
      return next;
    });
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    handleProcessFiles(e.dataTransfer.files);
  };

  const handleRemoveFile = (id: string) => {
    setFiles((prev) => {
      const remaining = prev.filter((file) => file.id !== id);
      return remaining;
    });
  };

  const validate = () => {
    const result = dropzoneFormSchema.safeParse({
      fullName,
      email,
      service: selectedService,
      budget: selectedBudget,
      description,
      files,
    });

    if (!result.success) {
      const flattened = z.flattenError(result.error);
      const nextErrors: Record<string, string> = {};

      for (const [key, msgs] of Object.entries(flattened.fieldErrors)) {
        if (msgs?.[0]) {
          nextErrors[key] = msgs[0];
        }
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const submissionData = {
      fullName,
      email,
      service: selectedService,
      budget: selectedBudget,
      description,
      files: files.map((f) => ({ name: f.name, size: f.size, type: f.type })),
    };

    alert(`Form Data (before sending to server):\n\n${JSON.stringify(submissionData, null, 2)}`);
  };

  return (
    <div className="bg-card text-card-foreground mx-auto w-full max-w-2xl rounded-2xl p-4 shadow-none sm:rounded-3xl sm:p-8 md:p-12">
      {/* Header */}
      <div className="space-y-1.5 sm:space-y-2">
        <h2 className="text-foreground text-xl font-medium tracking-tight sm:text-2xl">
          Project Brief & Asset Upload
        </h2>
        <p className="text-muted-foreground text-xs sm:text-sm">
          Select your required deliverables, describe your product objectives, and drag and drop
          reference assets or design specifications.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4 sm:mt-8 sm:space-y-6">
        {/* Contact Details */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="full-name" className="text-xs sm:text-sm">
              Full Name
            </Label>
            <Input
              id="full-name"
              placeholder="e.g. Alex Morgan"
              value={fullName}
              onChange={(e) => {
                setFullName(e.target.value);
                if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: "" }));
              }}
              className="bg-muted/40 h-11 px-3.5 text-base shadow-none focus-visible:ring-1 sm:px-4 sm:text-sm"
            />
            {errors.fullName && <p className="text-destructive text-xs">{errors.fullName}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="text-xs sm:text-sm">
              Work Email
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="alex@company.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors((prev) => ({ ...prev, email: "" }));
              }}
              className="bg-muted/40 h-11 px-3.5 text-base shadow-none focus-visible:ring-1 sm:px-4 sm:text-sm"
            />
            {errors.email && <p className="text-destructive text-xs">{errors.email}</p>}
          </div>
        </div>

        {/* Dropdown Zone: Two Dropdowns */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {/* Service Dropdown */}
          <div className="space-y-2">
            <Label className="text-xs sm:text-sm">Project Service</Label>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  type="button"
                  variant="outline"
                  className="bg-muted/40 hover:bg-muted/60 h-11 w-full justify-between px-3.5 text-xs font-normal shadow-none sm:px-4 sm:text-sm">
                  <span
                    className={
                      selectedService
                        ? "text-foreground truncate font-medium"
                        : "text-muted-foreground truncate"
                    }>
                    {selectedService || "Select service domain..."}
                  </span>
                  <ChevronDown className="text-muted-foreground ml-2 size-4 shrink-0" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="start"
                className="w-(--radix-dropdown-menu-trigger-width) max-w-[calc(100vw-2.5rem)] p-1 shadow-lg">
                {SERVICE_OPTIONS.map((service) => (
                  <DropdownMenuItem
                    key={service}
                    onClick={() => {
                      setSelectedService(service);
                      if (errors.service) setErrors((prev) => ({ ...prev, service: "" }));
                    }}
                    className="flex cursor-pointer items-center justify-between rounded-md px-3 py-2 text-xs whitespace-normal sm:text-sm">
                    <span>{service}</span>
                    {selectedService === service && (
                      <Check className="text-foreground size-4 shrink-0" />
                    )}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            {errors.service && <p className="text-destructive text-xs">{errors.service}</p>}
          </div>

          {/* Budget & Timeline Dropdown */}
          <div className="space-y-2">
            <Label className="text-xs sm:text-sm">Timeline & Scope</Label>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  type="button"
                  variant="outline"
                  className="bg-muted/40 hover:bg-muted/60 h-11 w-full justify-between px-3.5 text-xs font-normal shadow-none sm:px-4 sm:text-sm">
                  <span
                    className={
                      selectedBudget
                        ? "text-foreground truncate font-medium"
                        : "text-muted-foreground truncate"
                    }>
                    {selectedBudget || "Select timeline..."}
                  </span>
                  <ChevronDown className="text-muted-foreground ml-2 size-4 shrink-0" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="start"
                className="w-(--radix-dropdown-menu-trigger-width) max-w-[calc(100vw-2.5rem)] p-1 shadow-lg">
                {BUDGET_OPTIONS.map((budget) => (
                  <DropdownMenuItem
                    key={budget}
                    onClick={() => {
                      setSelectedBudget(budget);
                      if (errors.budget) setErrors((prev) => ({ ...prev, budget: "" }));
                    }}
                    className="flex cursor-pointer items-center justify-between rounded-md px-3 py-2 text-xs whitespace-normal sm:text-sm">
                    <span>{budget}</span>
                    {selectedBudget === budget && (
                      <Check className="text-foreground size-4 shrink-0" />
                    )}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            {errors.budget && <p className="text-destructive text-xs">{errors.budget}</p>}
          </div>
        </div>

        {/* Dropzone Area: Drag & Drop File Upload */}
        <div className="space-y-2">
          <div className="flex flex-col gap-0.5 sm:flex-row sm:items-center sm:justify-between">
            <Label className="text-xs sm:text-sm">Supporting Assets & Guidelines</Label>
            <span className="text-muted-foreground text-xs">Required (min 1 file, max 50MB)</span>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept=".pdf,.png,.jpg,.jpeg,.svg,.webp,.zip,.doc,.docx"
            className="hidden"
            onChange={(e) => {
              handleProcessFiles(e.target.files);
              if (fileInputRef.current) fileInputRef.current.value = "";
            }}
          />

          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`group relative flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-4 text-center transition-all duration-200 sm:rounded-2xl sm:p-6 md:p-8 ${
              errors.files
                ? "border-destructive/60 bg-destructive/5 hover:border-destructive"
                : isDragging
                  ? "border-foreground bg-accent/30 scale-[1.01]"
                  : "border-border hover:border-foreground/30 hover:bg-muted/30"
            }`}>
            <div className="bg-muted flex size-10 items-center justify-center rounded-md transition-transform duration-300 group-hover:scale-110 sm:size-12">
              <UploadCloud
                className={`size-5 sm:size-6 ${errors.files ? "text-destructive" : "text-foreground"}`}
              />
            </div>
            <p className="text-foreground mt-2.5 text-xs font-medium sm:mt-3 sm:text-sm">
              <span className="underline underline-offset-4">Click to browse</span> or drag and drop
              files here
            </p>
            <p className="text-muted-foreground mt-1 text-[11px] sm:text-xs">
              Supports PDF, PNG, JPG, SVG, DOC, or ZIP (up to 50MB per file)
            </p>
          </div>

          {errors.files && (
            <p className="text-destructive mt-2 flex items-center gap-1.5 text-xs">
              <AlertCircle className="size-3.5 shrink-0" />
              {errors.files}
            </p>
          )}

          {/* Uploaded Files List */}
          {files.length > 0 && (
            <div className="mt-3 space-y-2">
              {files.map((file) => (
                <div
                  key={file.id}
                  className="bg-muted/40 hover:bg-muted/60 flex items-center justify-between gap-2 rounded-md p-2.5 transition-colors sm:p-3">
                  <div className="flex min-w-0 flex-1 items-center gap-2.5 overflow-hidden sm:gap-3">
                    <div className="bg-background flex size-8 shrink-0 items-center justify-center rounded-md sm:size-9">
                      {getFileIcon(file.name)}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-foreground truncate text-xs font-medium sm:text-sm">
                        {file.name}
                      </p>
                      <p className="text-muted-foreground text-[11px] sm:text-xs">{file.size}</p>
                    </div>
                  </div>

                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRemoveFile(file.id);
                    }}
                    className="text-muted-foreground hover:bg-background hover:text-foreground size-8 shrink-0 rounded-full active:scale-95"
                    aria-label={`Remove ${file.name}`}>
                    <X className="size-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Textarea: Project Brief */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="description" className="text-xs sm:text-sm">
              Project Scope & Requirements
            </Label>
            <span className="text-muted-foreground text-xs">{description.length} / 500</span>
          </div>
          <Textarea
            id="description"
            rows={4}
            maxLength={500}
            placeholder="Outline your product vision, key target audience, primary milestones, and must-have functionality..."
            value={description}
            onChange={(e) => {
              setDescription(e.target.value);
              if (errors.description) setErrors((prev) => ({ ...prev, description: "" }));
            }}
            className="bg-muted/40 p-3 text-base shadow-none focus-visible:ring-1 sm:text-sm"
          />
          {errors.description && <p className="text-destructive text-xs">{errors.description}</p>}
        </div>

        {/* Submit Action */}
        <div className="pt-2">
          <Button
            type="submit"
            disabled={isSubmitting}
            className="h-11 w-full text-sm font-medium shadow-none transition-transform active:scale-[0.98]">
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 size-4 animate-spin" />
                Sending Project Brief...
              </>
            ) : (
              <>Submit</>
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
