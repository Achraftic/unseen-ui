"use client";

/**
 * @title Image Folder
 * @description Minimalist frosted-glass folder card that fans out images on hover, supports drag-and-drop and file uploads, inline renaming, and clean lightbox and grid dialogs.
 * @new
 */

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, ImagePlus, Plus, Trash2, Upload, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

export interface ImageFolderItem {
  id: string;
  src: string;
  name: string;
  isLocal?: boolean;
}

export interface ImageFolderProps {
  folderName?: string;
  initialImages?: ImageFolderItem[];
  maxImages?: number;
  maxVisible?: number;
  onImagesChange?: (images: ImageFolderItem[]) => void;
  onFolderNameChange?: (name: string) => void;
  className?: string;
}

const DEFAULT_IMAGES: ImageFolderItem[] = [
  {
    id: "sample-1",
    src: "https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&w=800&q=80",
    name: "Concrete Arch",
  },
  {
    id: "sample-2",
    src: "https://images.unsplash.com/photo-1691929434931-bb3c47682e62?auto=format&fit=crop&w=800&q=80",
    name: "Quiet Light",
  },
  {
    id: "sample-3",
    src: "https://images.unsplash.com/photo-1635776062127-d379bfcba9f8?auto=format&fit=crop&w=800&q=80",
    name: "Soft Grain",
  },
  {
    id: "sample-4",
    src: "https://images.unsplash.com/photo-1699901853492-8bc942fc6a5c?auto=format&fit=crop&w=800&q=80",
    name: "Studio Form",
  },
];

const FOLDER_SPRING = {
  type: "spring" as const,
  duration: 0.42,
  bounce: 0.16,
};

const FAST_SPRING = {
  type: "spring" as const,
  duration: 0.3,
  bounce: 0.1,
};

interface FanPose {
  x: number;
  y: number;
  rotate: number;
  scale: number;
  zIndex: number;
}

function getFanPose(index: number, total: number, isOpen: boolean, reduced: boolean): FanPose {
  if (total === 1) {
    return {
      x: 0,
      y: isOpen ? (reduced ? -54 : -118) : -46,
      rotate: 0,
      scale: isOpen ? (reduced ? 1 : 1.04) : 0.96,
      zIndex: 2,
    };
  }

  if (total === 2) {
    const dir = index === 0 ? -1 : 1;
    return {
      x: isOpen ? (reduced ? dir * 32 : dir * 58) : dir * 32,
      y: isOpen ? (reduced ? -50 : -112) : index === 0 ? -38 : -48,
      rotate: reduced ? 0 : isOpen ? dir * 10 : dir * 6,
      scale: isOpen ? 1 : 0.95,
      zIndex: index === 0 ? 1 : 2,
    };
  }

  if (index === 0) {
    return {
      x: isOpen ? (reduced ? -42 : -92) : -40,
      y: isOpen ? (reduced ? -44 : -104) : -38,
      rotate: reduced ? 0 : isOpen ? -12 : -8,
      scale: isOpen ? 0.98 : 0.93,
      zIndex: 1,
    };
  }

  if (index === 1) {
    return {
      x: 0,
      y: isOpen ? (reduced ? -56 : -128) : -52,
      rotate: 0,
      scale: isOpen ? (reduced ? 1 : 1.04) : 0.97,
      zIndex: 3,
    };
  }

  return {
    x: isOpen ? (reduced ? 42 : 92) : 40,
    y: isOpen ? (reduced ? -44 : -104) : -38,
    rotate: reduced ? 0 : isOpen ? 12 : 8,
    scale: isOpen ? 0.98 : 0.93,
    zIndex: 2,
  };
}

function formatFileName(fileName: string): string {
  const clean = fileName
    .replace(/\.[^/.]+$/, "")
    .replace(/[-_]+/g, " ")
    .trim();
  return clean || "Image";
}

export function ImageFolder({
  folderName: initialFolderName = "References",
  initialImages = DEFAULT_IMAGES,
  maxImages = 12,
  maxVisible = 3,
  onImagesChange,
  onFolderNameChange,
  className,
}: ImageFolderProps) {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const titleInputRef = React.useRef<HTMLInputElement>(null);
  const dragDepthRef = React.useRef(0);
  const objectUrlsRef = React.useRef<Set<string>>(new Set());

  const [images, setImages] = React.useState<ImageFolderItem[]>(initialImages);
  const [name, setName] = React.useState(initialFolderName);
  const [draftName, setDraftName] = React.useState(initialFolderName);
  const [isEditingName, setIsEditingName] = React.useState(false);

  const [isHovered, setIsHovered] = React.useState(false);
  const [hoveredCardIndex, setHoveredCardIndex] = React.useState<number | null>(null);
  const [isTouchOpen, setIsTouchOpen] = React.useState(false);
  const [isDragging, setIsDragging] = React.useState(false);

  const [lightboxIndex, setLightboxIndex] = React.useState<number | null>(null);
  const [lightboxDirection, setLightboxDirection] = React.useState<number>(0);
  const [isGridOpen, setIsGridOpen] = React.useState(false);

  const isOpen = isHovered || isTouchOpen || isDragging;
  const visibleImages = images.slice(0, Math.min(Math.max(1, maxVisible), 3));
  const overflowCount = Math.max(0, images.length - visibleImages.length);
  const activeImage = lightboxIndex !== null ? (images[lightboxIndex] ?? null) : null;
  const isAtLimit = images.length >= maxImages;

  React.useEffect(() => {
    const urls = objectUrlsRef.current;
    return () => {
      for (const url of urls) {
        URL.revokeObjectURL(url);
      }
      urls.clear();
    };
  }, []);

  React.useEffect(() => {
    if (isEditingName) {
      titleInputRef.current?.focus();
      titleInputRef.current?.select();
    }
  }, [isEditingName]);

  const openLightbox = React.useCallback((index: number) => {
    setLightboxDirection(0);
    setLightboxIndex(index);
  }, []);

  const stepLightbox = React.useCallback(
    (delta: 1 | -1) => {
      if (images.length <= 1) return;
      setLightboxDirection(delta);
      setLightboxIndex((prev) =>
        prev === null ? null : (prev + delta + images.length) % images.length,
      );
    },
    [images.length],
  );

  React.useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        stepLightbox(1);
      } else if (event.key === "ArrowLeft") {
        stepLightbox(-1);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, stepLightbox]);

  const updateImages = React.useCallback(
    (updater: (prev: ImageFolderItem[]) => ImageFolderItem[]) => {
      setImages((prev) => {
        const next = updater(prev);
        onImagesChange?.(next);
        return next;
      });
    },
    [onImagesChange],
  );

  const addFiles = React.useCallback(
    (fileList: FileList | File[]) => {
      const incoming = Array.from(fileList).filter((file) => file.type.startsWith("image/"));
      if (incoming.length === 0) return;

      updateImages((prev) => {
        const remaining = Math.max(0, maxImages - prev.length);
        if (remaining === 0) return prev;

        const additions: ImageFolderItem[] = incoming.slice(0, remaining).map((file, idx) => {
          const src = URL.createObjectURL(file);
          objectUrlsRef.current.add(src);
          return {
            id: `${Date.now()}-${idx}-${file.name}`,
            src,
            name: formatFileName(file.name),
            isLocal: true,
          };
        });

        return [...additions, ...prev];
      });
    },
    [maxImages, updateImages],
  );

  const removeImage = React.useCallback(
    (id: string) => {
      updateImages((prev) => {
        const target = prev.find((item) => item.id === id);
        if (target?.isLocal) {
          URL.revokeObjectURL(target.src);
          objectUrlsRef.current.delete(target.src);
        }
        const next = prev.filter((item) => item.id !== id);
        setLightboxIndex((current) => {
          if (current === null) return null;
          if (next.length === 0) return null;
          return Math.min(current, next.length - 1);
        });
        return next;
      });
    },
    [updateImages],
  );

  const commitTitle = React.useCallback(() => {
    const trimmed = draftName.trim();
    const nextName = trimmed || initialFolderName;
    setName(nextName);
    setDraftName(nextName);
    setIsEditingName(false);
    onFolderNameChange?.(nextName);
  }, [draftName, initialFolderName, onFolderNameChange]);

  const handleOpenPicker = (event: React.MouseEvent) => {
    event.stopPropagation();
    if (isAtLimit) {
      setIsGridOpen(true);
      return;
    }
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      addFiles(event.target.files);
      event.target.value = "";
    }
  };

  const handleDragEnter = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    dragDepthRef.current += 1;
    if (event.dataTransfer.types.includes("Files")) {
      setIsDragging(true);
    }
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    event.dataTransfer.dropEffect = isAtLimit ? "none" : "copy";
  };

  const handleDragLeave = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    dragDepthRef.current = Math.max(0, dragDepthRef.current - 1);
    if (dragDepthRef.current === 0) {
      setIsDragging(false);
    }
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    dragDepthRef.current = 0;
    setIsDragging(false);
    if (event.dataTransfer.files?.length) {
      addFiles(event.dataTransfer.files);
    }
  };

  const handlePointerEnter = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse") {
      setIsHovered(true);
    }
  };

  const handlePointerLeave = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse") {
      setIsHovered(false);
      setHoveredCardIndex(null);
    }
  };

  return (
    <div
      className={cn(
        "flex min-h-[380px] w-full items-center justify-center p-8 sm:p-12",
        className,
      )}>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        multiple
        className="sr-only"
        aria-label="Add images to folder"
        onChange={handleFileChange}
      />

      <div
        className="relative mt-10 aspect-[320/232] w-[280px] select-none sm:w-[320px]"
        style={{ perspective: "1100px" }}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        onDragEnter={handleDragEnter}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onFocusCapture={() => setIsHovered(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            setIsHovered(false);
          }
        }}>
        {/* Seamless Back Folder Silhouette (single mathematical path, exact R=24 corners) */}
        <motion.div
          aria-hidden="true"
          animate={{ scale: isDragging ? (shouldReduceMotion ? 1 : 1.02) : 1 }}
          transition={FAST_SPRING}
          className="pointer-events-none absolute inset-0">
          <svg
            viewBox="0 0 320 232"
            fill="none"
            className="text-muted h-full w-full drop-shadow-xs"
            aria-hidden="true">
            <path
              d="M0 24A24 24 0 0 1 24 0H92C108 0 114 26 134 26H296A24 24 0 0 1 320 50V208A24 24 0 0 1 296 232H24A24 24 0 0 1 0 208Z"
              fill="currentColor"
            />
          </svg>
        </motion.div>

        {/* Fanned Image Stack */}
        <div className="pointer-events-none absolute inset-x-0 bottom-7 flex items-end justify-center">
          <AnimatePresence initial={false}>
            {visibleImages.map((image, index) => {
              const pose = getFanPose(index, visibleImages.length, isOpen, shouldReduceMotion);
              const isCardHovered = isOpen && hoveredCardIndex === index;
              return (
                <motion.div
                  key={image.id}
                  layout={false}
                  initial={
                    shouldReduceMotion ? { opacity: 0, y: -12 } : { opacity: 0, scale: 0.92, y: 12 }
                  }
                  animate={{
                    opacity: 1,
                    x: pose.x,
                    y: isCardHovered && !shouldReduceMotion ? pose.y - 16 : pose.y,
                    rotate: isCardHovered && !shouldReduceMotion ? pose.rotate * 0.4 : pose.rotate,
                    scale: isCardHovered && !shouldReduceMotion ? pose.scale + 0.03 : pose.scale,
                  }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.9, y: 10 }}
                  transition={{
                    ...FOLDER_SPRING,
                    delay: hoveredCardIndex !== null ? 0 : isOpen ? index * 0.035 : 0,
                  }}
                  onPointerEnter={(event) => {
                    if (event.pointerType === "mouse") {
                      setHoveredCardIndex(index);
                    }
                  }}
                  onPointerLeave={(event) => {
                    if (event.pointerType === "mouse") {
                      setHoveredCardIndex((prev) => (prev === index ? null : prev));
                    }
                  }}
                  style={{
                    zIndex: isCardHovered ? 10 : pose.zIndex,
                    transformOrigin: "bottom center",
                  }}
                  className="group/photo bg-card ring-foreground/10 pointer-events-auto absolute aspect-[4/3] w-[144px] overflow-hidden rounded-2xl shadow-xs ring-1 sm:w-[164px]">
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => openLightbox(index)}
                    aria-label={`Preview ${image.name}`}
                    className="focus-visible:ring-ring h-full w-full rounded-2xl p-0 hover:bg-transparent focus-visible:ring-2 focus-visible:ring-inset">
                    <img
                      src={image.src}
                      alt={image.name}
                      draggable={false}
                      className="h-full w-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover/photo:scale-[1.03]"
                    />
                  </Button>

                  <Button
                    type="button"
                    variant="secondary"
                    size="icon"
                    aria-label={`Remove ${image.name}`}
                    onClick={(event) => {
                      event.stopPropagation();
                      removeImage(image.id);
                    }}
                    className={cn(
                      "bg-background/75 text-foreground hover:bg-background absolute top-1.5 right-1.5 size-6 rounded-full opacity-0 shadow-none backdrop-blur-md transition-[opacity,transform,background-color] duration-150 focus-visible:opacity-100 active:scale-95",
                      isOpen && "group-hover/photo:opacity-100",
                    )}>
                    <X className="size-3" strokeWidth={1.75} aria-hidden="true" />
                  </Button>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Front Frosted-Glass Pocket Flap */}
        <motion.div
          animate={{
            rotateX: shouldReduceMotion ? 0 : isDragging ? -26 : isOpen ? -18 : 0,
            y: isDragging
              ? shouldReduceMotion
                ? 0
                : 8
              : isOpen
                ? shouldReduceMotion
                  ? 0
                  : 4
                : 0,
            scale: isDragging ? (shouldReduceMotion ? 1 : 1.02) : 1,
          }}
          transition={FOLDER_SPRING}
          style={{ transformOrigin: "bottom center", transformStyle: "preserve-3d" }}
          onClick={() => {
            if (typeof window !== "undefined" && window.matchMedia("(hover: none)").matches) {
              setIsTouchOpen((prev) => !prev);
            }
          }}
          className={cn(
            "absolute inset-x-0 bottom-0 z-20 flex h-[67%] flex-col justify-between overflow-hidden rounded-[21px] p-5 shadow-xs backdrop-blur-lg transition-colors duration-200 sm:rounded-[24px]",
            "bg-card/65 dark:bg-card/50",
            isDragging && "bg-card/85 backdrop-blur-xl",
          )}>
          {/* Subtle single-neutral glass sheen */}
          <div
            aria-hidden="true"
            className="from-foreground/[0.06] to-foreground/[0.02] pointer-events-none absolute inset-0 bg-gradient-to-b via-transparent"
          />

          {/* Top pocket area: Empty / Drag state OR quiet overflow trigger */}
          <div className="relative z-10 flex min-h-8 items-start justify-end">
            <AnimatePresence mode="wait">
              {isDragging ? (
                <motion.div
                  key="drop-cue"
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={FAST_SPRING}
                  className="text-foreground flex w-full items-center justify-center gap-2 pt-4 text-sm font-medium">
                  <Upload className="size-4" strokeWidth={1.75} aria-hidden="true" />
                  <span>{isAtLimit ? "Folder full" : "Drop"}</span>
                </motion.div>
              ) : images.length === 0 ? (
                <motion.div
                  key="empty-cue"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={FAST_SPRING}
                  className="flex w-full justify-center pt-2">
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={handleOpenPicker}
                    className="text-muted-foreground hover:text-foreground h-auto flex-col gap-2 rounded-2xl px-4 py-2 font-normal hover:bg-transparent">
                    <ImagePlus className="size-5" strokeWidth={1.5} aria-hidden="true" />
                    <span className="text-xs">Drop images</span>
                  </Button>
                </motion.div>
              ) : overflowCount > 0 ? (
                <motion.div
                  key="overflow"
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={FAST_SPRING}>
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={(event) => {
                      event.stopPropagation();
                      setIsGridOpen(true);
                    }}
                    className="bg-background/65 text-foreground hover:bg-background/85 h-7 rounded-full px-2.5 text-xs font-medium tabular-nums shadow-none backdrop-blur-md transition-[background-color,transform] duration-150 active:scale-95">
                    +{overflowCount}
                  </Button>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>

          {/* Bottom Folder Bar */}
          <div className="relative z-10 flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-baseline gap-2">
              {isEditingName ? (
                <input
                  ref={titleInputRef}
                  type="text"
                  value={draftName}
                  maxLength={28}
                  aria-label="Folder name"
                  onClick={(event) => event.stopPropagation()}
                  onChange={(event) => setDraftName(event.target.value)}
                  onBlur={commitTitle}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") {
                      commitTitle();
                    } else if (event.key === "Escape") {
                      setDraftName(name);
                      setIsEditingName(false);
                    }
                  }}
                  className="text-foreground focus-visible:ring-ring bg-background/60 w-36 rounded-md px-1.5 py-0.5 text-sm font-medium outline-none focus-visible:ring-1"
                />
              ) : (
                <Button
                  type="button"
                  variant="ghost"
                  onClick={(event) => {
                    event.stopPropagation();
                    setDraftName(name);
                    setIsEditingName(true);
                  }}
                  title="Rename"
                  className="text-foreground hover:bg-foreground/[0.06] -ml-1.5 h-auto max-w-[168px] truncate rounded-md px-1.5 py-0.5 text-sm font-medium">
                  <span className="truncate">{name}</span>
                </Button>
              )}

              <Button
                type="button"
                variant="ghost"
                onClick={(event) => {
                  event.stopPropagation();
                  if (images.length > 0) {
                    setIsGridOpen(true);
                  }
                }}
                aria-label={`${images.length} images, open grid`}
                className="text-muted-foreground hover:text-foreground h-auto rounded-md px-1 py-0.5 text-xs font-normal tabular-nums hover:bg-transparent">
                {images.length}
              </Button>
            </div>

            <Button
              type="button"
              variant="secondary"
              size="icon"
              onClick={handleOpenPicker}
              aria-label={isAtLimit ? "View all images" : "Add images"}
              className="bg-primary text-primary-foreground hover:bg-primary/90 size-8 shrink-0 rounded-full shadow-none transition-[transform,background-color] duration-150 active:scale-95">
              <Plus className="size-4" strokeWidth={1.75} aria-hidden="true" />
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Lightbox Dialog */}
      <Dialog
        open={activeImage !== null}
        onOpenChange={(open) => {
          if (!open) setLightboxIndex(null);
        }}>
        <DialogContent
          showCloseButton={false}
          className="flex max-h-[92vh] w-auto max-w-[min(92vw,960px)] flex-col items-center gap-4 border-0 bg-transparent p-0 shadow-none inset-shadow-none duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] outline-none! sm:max-w-[min(92vw,960px)]">
          <DialogHeader className="sr-only">
            <DialogTitle>{activeImage?.name ?? name}</DialogTitle>
            <DialogDescription>Image preview</DialogDescription>
          </DialogHeader>

          {activeImage ? (
            <>
              <div className="relative flex min-h-[200px] items-center justify-center">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.img
                    key={activeImage.id}
                    src={activeImage.src}
                    alt={activeImage.name}
                    initial={
                      shouldReduceMotion
                        ? { opacity: 0 }
                        : {
                            opacity: 0,
                            x: lightboxDirection * 24,
                            scale: lightboxDirection === 0 ? 0.96 : 0.985,
                          }
                    }
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={
                      shouldReduceMotion
                        ? { opacity: 0 }
                        : {
                            opacity: 0,
                            x: lightboxDirection * -20,
                            scale: 0.985,
                          }
                    }
                    transition={{
                      duration: 0.22,
                      ease: [0.23, 1, 0.32, 1],
                    }}
                    className="block max-h-[78vh] w-auto max-w-full rounded-2xl object-contain"
                  />
                </AnimatePresence>
              </div>

              <motion.div
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1], delay: 0.04 }}
                className="bg-background/70 flex w-fit max-w-full items-center gap-4 rounded-full py-1.5 pr-1.5 pl-4 backdrop-blur-xl">
                <div className="flex min-w-0 items-baseline gap-2.5">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={activeImage.id}
                      initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                      transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
                      className="text-foreground truncate text-sm font-medium">
                      {activeImage.name}
                    </motion.span>
                  </AnimatePresence>
                  <span className="text-muted-foreground shrink-0 text-xs tabular-nums">
                    {(lightboxIndex ?? 0) + 1} / {images.length}
                  </span>
                </div>

                <div className="flex items-center gap-0.5">
                  {images.length > 1 ? (
                    <>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        aria-label="Previous image"
                        onClick={() => stepLightbox(-1)}
                        className="text-muted-foreground hover:text-foreground size-7 rounded-full shadow-none transition-[color,background-color,transform] duration-150 active:scale-95">
                        <ChevronLeft className="size-4" strokeWidth={1.75} aria-hidden="true" />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        aria-label="Next image"
                        onClick={() => stepLightbox(1)}
                        className="text-muted-foreground hover:text-foreground size-7 rounded-full shadow-none transition-[color,background-color,transform] duration-150 active:scale-95">
                        <ChevronRight className="size-4" strokeWidth={1.75} aria-hidden="true" />
                      </Button>
                    </>
                  ) : null}

                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label={`Remove ${activeImage.name}`}
                    onClick={() => {
                      setLightboxDirection(1);
                      removeImage(activeImage.id);
                    }}
                    className="text-muted-foreground hover:text-destructive size-7 rounded-full shadow-none transition-[color,background-color,transform] duration-150 active:scale-95">
                    <Trash2 className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
                  </Button>

                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label="Close preview"
                    onClick={() => setLightboxIndex(null)}
                    className="text-muted-foreground hover:text-foreground size-7 rounded-full shadow-none transition-[color,background-color,transform] duration-150 active:scale-95">
                    <X className="size-4" strokeWidth={1.75} aria-hidden="true" />
                  </Button>
                </div>
              </motion.div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>

      {/* Grid Dialog */}
      <Dialog open={isGridOpen} onOpenChange={setIsGridOpen}>
        <DialogContent
          showCloseButton={false}
          className="bg-card/92 max-w-2xl gap-5 rounded-3xl border-0 p-6 shadow-xs backdrop-blur-2xl">
          <DialogHeader className="flex-row items-center justify-between gap-4 space-y-0 text-left">
            <div className="flex items-baseline gap-2.5">
              <DialogTitle className="text-foreground text-base font-medium">{name}</DialogTitle>
              <DialogDescription className="text-muted-foreground text-xs tabular-nums">
                {images.length} / {maxImages}
              </DialogDescription>
            </div>

            <div className="flex items-center gap-2">
              {!isAtLimit ? (
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={handleOpenPicker}
                  className="h-8 rounded-full px-3 text-xs font-medium shadow-none active:scale-95">
                  <Plus className="mr-1 size-3.5" strokeWidth={1.75} aria-hidden="true" />
                  Add
                </Button>
              ) : null}
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label="Close folder grid"
                onClick={() => setIsGridOpen(false)}
                className="size-8 rounded-full shadow-none active:scale-95">
                <X className="size-4" strokeWidth={1.75} aria-hidden="true" />
              </Button>
            </div>
          </DialogHeader>

          {images.length === 0 ? (
            <div className="bg-muted/40 flex h-48 items-center justify-center rounded-2xl">
              <Button
                type="button"
                variant="ghost"
                onClick={handleOpenPicker}
                className="text-muted-foreground hover:text-foreground h-auto flex-col gap-2 font-normal hover:bg-transparent">
                <ImagePlus className="size-5" strokeWidth={1.5} aria-hidden="true" />
                <span className="text-xs">Add images</span>
              </Button>
            </div>
          ) : (
            <div className="grid max-h-[60vh] grid-cols-2 gap-3 overflow-y-auto pr-1 sm:grid-cols-3">
              <AnimatePresence initial={false}>
                {images.map((image, index) => (
                  <motion.div
                    key={image.id}
                    layout={!shouldReduceMotion}
                    initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
                    transition={FAST_SPRING}
                    className="group/tile bg-muted ring-foreground/[0.06] relative aspect-[4/3] overflow-hidden rounded-2xl ring-1">
                    <Button
                      type="button"
                      variant="ghost"
                      aria-label={`Preview ${image.name}`}
                      onClick={() => {
                        setIsGridOpen(false);
                        openLightbox(index);
                      }}
                      className="h-full w-full rounded-2xl p-0 hover:bg-transparent">
                      <img
                        src={image.src}
                        alt={image.name}
                        className="h-full w-full object-cover transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover/tile:scale-[1.03]"
                      />
                    </Button>

                    <Button
                      type="button"
                      variant="secondary"
                      size="icon"
                      aria-label={`Remove ${image.name}`}
                      onClick={() => removeImage(image.id)}
                      className="bg-background/75 text-foreground hover:bg-background absolute top-2 right-2 size-6 rounded-full opacity-0 shadow-none backdrop-blur-md transition-[opacity,transform,background-color] duration-150 group-hover/tile:opacity-100 focus-visible:opacity-100 active:scale-95">
                      <Trash2 className="size-3" strokeWidth={1.75} aria-hidden="true" />
                    </Button>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default ImageFolder;
