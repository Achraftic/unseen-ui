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
  CheckCircle2,
  ChevronDown,
  Check,
  Send,
  Loader2,
  Paperclip,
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
    sizeBytes: z
      .number()
      .max(MAX_FILE_SIZE_BYTES, { error: "File size exceeds 50MB limit" }),
    type: z.string(),
    progress: z.number(),
  })
  .refine(
    (file) => {
      const ext = file.name.split(".").pop()?.toLowerCase() || "";
      return ALLOWED_EXTENSIONS.includes(ext);
    },
    { error: "Unsupported file format. Please upload PDF, PNG, JPG, SVG, ZIP, or DOC." }
  );

const dropzoneFormSchema = z.object({
  fullName: z.string().trim().min(2, { error: "Full name is required (at least 2 characters)" }),
  email: z.string().trim().pipe(z.email({ error: "Please enter a valid work email" })),
  service: z.string().min(1, { error: "Please select a service domain" }),
  budget: z.string().min(1, { error: "Please select an estimated project timeline" }),
  description: z.string().trim().min(10, { error: "Please describe your project (at least 10 characters)" }),
  files: z
    .array(uploadedFileSchema)
    .min(1, { error: "Please attach at least one project asset or specification document" })
    .max(10, { error: "You can attach a maximum of 10 files" }),
});

type DropzoneFormValues = z.infer<typeof dropzoneFormSchema>;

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
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isSuccess, setIsSuccess] = React.useState(false);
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
      return <FileImage className="size-5 text-foreground" />;
    }
    if (["zip", "rar", "tar", "gz"].includes(ext || "")) {
      return <FileArchive className="size-5 text-foreground" />;
    }
    if (["pdf", "doc", "docx", "txt"].includes(ext || "")) {
      return <FileText className="size-5 text-foreground" />;
    }
    return <File className="size-5 text-foreground" />;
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
        if (msgs && msgs[0]) {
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

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 900);
  };

  const handleReset = () => {
    setFullName("");
    setEmail("");
    setSelectedService("");
    setSelectedBudget("");
    setDescription("");
    setFiles([]);
    setErrors({});
    setIsSuccess(false);
  };

  if (isSuccess) {
    return (
      <div className="mx-auto w-full max-w-2xl rounded-3xl bg-card p-8 text-center shadow-none sm:p-12">
        <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-foreground text-background">
          <CheckCircle2 className="size-7" />
        </div>
        <h3 className="mt-6 font-medium text-2xl text-foreground tracking-tight sm:text-3xl">
          Brief & Assets Received
        </h3>
        <p className="mx-auto mt-2 max-w-md text-muted-foreground text-sm sm:text-base">
          Thank you for providing your project scope. Our engineering and design team will review
          your brief and attached files and respond within 24 hours.
        </p>

        <div className="mt-8 rounded-2xl bg-muted/30 p-6 text-left space-y-3">
          <div className="flex justify-between text-xs sm:text-sm">
            <span className="text-muted-foreground">Client:</span>
            <span className="font-medium text-foreground">{fullName} ({email})</span>
          </div>
          <div className="flex justify-between text-xs sm:text-sm">
            <span className="text-muted-foreground">Selected Service:</span>
            <span className="font-medium text-foreground">{selectedService}</span>
          </div>
          <div className="flex justify-between text-xs sm:text-sm">
            <span className="text-muted-foreground">Timeline & Scope:</span>
            <span className="font-medium text-foreground">{selectedBudget}</span>
          </div>
          <div className="flex justify-between text-xs sm:text-sm">
            <span className="text-muted-foreground">Attached Assets:</span>
            <span className="font-medium text-foreground">{files.length} document(s)</span>
          </div>
        </div>

        <div className="mt-8 flex justify-center">
          <Button
            type="button"
            variant="outline"
            onClick={handleReset}
            className="rounded-full px-6 active:scale-[0.98]"
          >
            Submit Another Project Brief
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-2xl rounded-3xl bg-card p-8 shadow-none sm:p-12">
      {/* Header */}
      <div className="space-y-2">
     
        <h3 className="font-medium text-2xl text-foreground tracking-tight ">
          Project Brief & Asset Upload
        </h3>
        <p className="text-muted-foreground text-xs sm:text-sm">
          Select your required deliverables, describe your product objectives, and drag and drop
          reference assets or design specifications.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-8 space-y-6">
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
              className="h-11 bg-muted/40 shadow-none focus-visible:ring-1"
            />
            {errors.fullName && (
              <p className="text-destructive text-xs">{errors.fullName}</p>
            )}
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
              className="h-11 bg-muted/40 shadow-none focus-visible:ring-1"
            />
            {errors.email && (
              <p className="text-destructive text-xs">{errors.email}</p>
            )}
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
                  className="h-11 w-full justify-between bg-muted/40 px-4 font-normal text-xs sm:text-sm shadow-none hover:bg-muted/60"
                >
                  <span className={selectedService ? "text-foreground font-medium truncate" : "text-muted-foreground truncate"}>
                    {selectedService || "Select service domain..."}
                  </span>
                  <ChevronDown className="ml-2 size-4 shrink-0 text-muted-foreground" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-(--radix-dropdown-menu-trigger-width) p-1 shadow-lg">
                {SERVICE_OPTIONS.map((service) => (
                  <DropdownMenuItem
                    key={service}
                    onClick={() => {
                      setSelectedService(service);
                      if (errors.service) setErrors((prev) => ({ ...prev, service: "" }));
                    }}
                    className="flex cursor-pointer items-center justify-between rounded-md px-3 py-2 text-xs sm:text-sm"
                  >
                    <span>{service}</span>
                    {selectedService === service && <Check className="size-4 text-foreground" />}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            {errors.service && (
              <p className="text-destructive text-xs">{errors.service}</p>
            )}
          </div>

          {/* Budget & Timeline Dropdown */}
          <div className="space-y-2">
            <Label className="text-xs sm:text-sm">Timeline & Scope</Label>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  type="button"
                  variant="outline"
                  className="h-11 w-full justify-between bg-muted/40 px-4 font-normal text-xs sm:text-sm shadow-none hover:bg-muted/60"
                >
                  <span className={selectedBudget ? "text-foreground font-medium truncate" : "text-muted-foreground truncate"}>
                    {selectedBudget || "Select timeline..."}
                  </span>
                  <ChevronDown className="ml-2 size-4 shrink-0 text-muted-foreground" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-(--radix-dropdown-menu-trigger-width) p-1 shadow-lg">
                {BUDGET_OPTIONS.map((budget) => (
                  <DropdownMenuItem
                    key={budget}
                    onClick={() => {
                      setSelectedBudget(budget);
                      if (errors.budget) setErrors((prev) => ({ ...prev, budget: "" }));
                    }}
                    className="flex cursor-pointer items-center justify-between rounded-md px-3 py-2 text-xs sm:text-sm"
                  >
                    <span>{budget}</span>
                    {selectedBudget === budget && <Check className="size-4 text-foreground" />}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            {errors.budget && (
              <p className="text-destructive text-xs">{errors.budget}</p>
            )}
          </div>
        </div>

        {/* Dropzone Area: Drag & Drop File Upload */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label className="text-xs sm:text-sm">
              Supporting Assets & Guidelines
            </Label>
            <span className="text-muted-foreground text-xs">
              Required (min 1 file, max 50MB)
            </span>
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
            className={`group relative flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed p-6 text-center transition-all duration-200 sm:p-8 ${
              errors.files
                ? "border-destructive/60 bg-destructive/5 hover:border-destructive"
                : isDragging
                  ? "border-foreground bg-accent/30 scale-[1.01]"
                  : "border-border hover:border-foreground/30 hover:bg-muted/30"
            }`}
          >
            <div className="flex size-12 items-center justify-center rounded-md bg-muted transition-transform duration-300 group-hover:scale-110">
              <UploadCloud
                className={`size-6 ${errors.files ? "text-destructive" : "text-foreground"}`}
              />
            </div>
            <p className="mt-3 font-medium text-foreground text-xs sm:text-sm">
              <span className="underline underline-offset-4">Click to browse</span> or drag and drop files here
            </p>
            <p className="mt-1 text-muted-foreground text-xs">
              Supports PDF, PNG, JPG, SVG, DOC, or ZIP (up to 50MB per file)
            </p>
          </div>

          {errors.files && (
            <p className="text-destructive text-xs flex items-center gap-1.5 mt-2">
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
                  className="flex items-center justify-between rounded-md bg-muted/40 p-3 transition-colors hover:bg-muted/60"
                >
                  <div className="flex items-center gap-3 overflow-hidden">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-md bg-background">
                      {getFileIcon(file.name)}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate font-medium text-foreground text-xs sm:text-sm">
                        {file.name}
                      </p>
                      <p className="text-muted-foreground text-xs">{file.size}</p>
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
                    className="size-8 rounded-full text-muted-foreground hover:bg-background hover:text-foreground active:scale-95"
                    aria-label={`Remove ${file.name}`}
                  >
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
            <span className="text-muted-foreground text-xs">
              {description.length} / 500
            </span>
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
            className="bg-muted/40 p-3 text-xs sm:text-sm shadow-none focus-visible:ring-1"
          />
          {errors.description && (
            <p className="text-destructive text-xs">{errors.description}</p>
          )}
        </div>

        {/* Submit Action */}
        <div className="pt-2">
          <Button
            type="submit"
            disabled={isSubmitting}
            className="h-11 w-full font-medium shadow-none active:scale-[0.98] transition-transform"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 size-4 animate-spin" />
                Sending Project Brief...
              </>
            ) : (
              <>
                
                Submit 
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
