"use client";

import * as React from "react";
import { ArrowDown, ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type MessageScrollerPosition = "last-anchor" | "start" | "end";

interface RegisteredItem {
  element: HTMLElement;
  isAnchor: boolean;
  order: number;
}

interface MessageScrollerContextValue {
  viewportRef: React.RefObject<HTMLDivElement | null>;
  contentRef: React.RefObject<HTMLDivElement | null>;
  registerItem: (id: string, element: HTMLElement, isAnchor: boolean) => () => void;
  scrollToMessage: (
    messageId: string,
    options?: { behavior?: ScrollBehavior; block?: ScrollLogicalPosition },
  ) => boolean;
  scrollToEnd: (options?: { behavior?: ScrollBehavior }) => void;
  scrollToStart: (options?: { behavior?: ScrollBehavior }) => void;
  isAtBottom: boolean;
  isAtTop: boolean;
  isAutoScrolling: boolean;
  currentAnchorId: string | null;
  visibleMessageIds: string[];
  subscribeVisibility: () => () => void;
  isPendingScroll: boolean;
  canScrollStart: boolean;
  canScrollEnd: boolean;
  autoScroll: boolean;
  scrollPreviousItemPeek: number;
}

const MessageScrollerContext = React.createContext<MessageScrollerContextValue | null>(null);

export function useMessageScroller(): {
  scrollToMessage: (
    messageId: string,
    options?: { behavior?: ScrollBehavior; block?: ScrollLogicalPosition },
  ) => boolean;
  scrollToEnd: (options?: { behavior?: ScrollBehavior }) => void;
  scrollToStart: (options?: { behavior?: ScrollBehavior }) => void;
  isAtBottom: boolean;
  isAtTop: boolean;
  isAutoScrolling: boolean;
} {
  const context = React.useContext(MessageScrollerContext);
  if (!context) {
    throw new Error("useMessageScroller must be used within a <MessageScrollerProvider>");
  }
  return {
    scrollToMessage: context.scrollToMessage,
    scrollToEnd: context.scrollToEnd,
    scrollToStart: context.scrollToStart,
    isAtBottom: context.isAtBottom,
    isAtTop: context.isAtTop,
    isAutoScrolling: context.isAutoScrolling,
  };
}

export function useMessageScrollerVisibility(): {
  currentAnchorId: string | null;
  visibleMessageIds: string[];
} {
  const context = React.useContext(MessageScrollerContext);
  if (!context) {
    throw new Error("useMessageScrollerVisibility must be used within a <MessageScrollerProvider>");
  }

  React.useEffect(() => {
    return context.subscribeVisibility();
  }, [context]);

  return {
    currentAnchorId: context.currentAnchorId,
    visibleMessageIds: context.visibleMessageIds,
  };
}

export function useMessageScrollerScrollable(): {
  start: boolean;
  end: boolean;
} {
  const context = React.useContext(MessageScrollerContext);
  if (!context) {
    throw new Error("useMessageScrollerScrollable must be used within a <MessageScrollerProvider>");
  }
  return {
    start: context.canScrollStart,
    end: context.canScrollEnd,
  };
}

export interface MessageScrollerProviderProps {
  children: React.ReactNode;
  defaultScrollPosition?: MessageScrollerPosition;
  autoScroll?: boolean;
  scrollPreviousItemPeek?: number;
  preserveScrollOnPrepend?: boolean;
  className?: string;
}

export function MessageScrollerProvider({
  children,
  defaultScrollPosition = "last-anchor",
  autoScroll = false,
  scrollPreviousItemPeek = 64,
  preserveScrollOnPrepend = true,
  className,
}: MessageScrollerProviderProps) {
  const viewportRef = React.useRef<HTMLDivElement | null>(null);
  const contentRef = React.useRef<HTMLDivElement | null>(null);

  const itemsMapRef = React.useRef<Map<string, RegisteredItem>>(new Map());
  const itemCounterRef = React.useRef(0);
  const queuedScrollMessageIdRef = React.useRef<string | null>(null);

  const [isPendingScroll, setIsPendingScroll] = React.useState(defaultScrollPosition !== "start");
  const [canScrollStart, setCanScrollStart] = React.useState(false);
  const [canScrollEnd, setCanScrollEnd] = React.useState(false);
  const [isAutoScrolling, setIsAutoScrolling] = React.useState(false);

  const [currentAnchorId, setCurrentAnchorId] = React.useState<string | null>(null);
  const [visibleMessageIds, setVisibleMessageIds] = React.useState<string[]>([]);
  const visibilitySubscribersCountRef = React.useRef(0);

  // Reader's follow state: true when at the live edge, false when scrolled away
  const isFollowingLiveEdgeRef = React.useRef(true);
  const prevContentHeightRef = React.useRef<number>(0);
  const isInitializedRef = React.useRef(false);

  // Prepend preservation references
  const _firstVisibleItemIdRef = React.useRef<string | null>(null);
  const _firstVisibleOffsetTopRef = React.useRef<number>(0);

  const subscribeVisibility = React.useCallback(() => {
    visibilitySubscribersCountRef.current += 1;
    return () => {
      visibilitySubscribersCountRef.current = Math.max(
        0,
        visibilitySubscribersCountRef.current - 1,
      );
    };
  }, []);

  // Update start / end scrollability flags
  const updateScrollability = React.useCallback(() => {
    const el = viewportRef.current;
    if (!el) return;

    const threshold = 12;
    const scrollTop = el.scrollTop;
    const maxScroll = el.scrollHeight - el.clientHeight;

    const atTop = scrollTop <= threshold;
    const atBottom = maxScroll - scrollTop <= threshold;

    setCanScrollStart(!atTop && maxScroll > threshold);
    setCanScrollEnd(!atBottom && maxScroll > threshold);

    // If user arrived at bottom, re-engage live edge following
    if (atBottom) {
      isFollowingLiveEdgeRef.current = true;
    }
  }, []);

  // Update visibility tracking (only active if subscribed)
  const updateVisibility = React.useCallback(() => {
    if (visibilitySubscribersCountRef.current <= 0) return;
    const viewport = viewportRef.current;
    if (!viewport) return;

    const vTop = viewport.scrollTop;
    const vBottom = vTop + viewport.clientHeight;

    const visibleIds: string[] = [];
    let lastPastAnchorId: string | null = null;

    const entries = Array.from(itemsMapRef.current.entries()).sort(
      (a, b) => a[1].order - b[1].order,
    );

    for (const [id, item] of entries) {
      const top = item.element.offsetTop;
      const bottom = top + item.element.offsetHeight;

      if (item.isAnchor && top <= vTop + scrollPreviousItemPeek + 10) {
        lastPastAnchorId = id;
      }

      const isIntersecting = top < vBottom && bottom > vTop;
      if (isIntersecting) {
        visibleIds.push(id);
      }
    }

    setVisibleMessageIds(visibleIds);
    if (lastPastAnchorId) {
      setCurrentAnchorId(lastPastAnchorId);
    }
  }, [scrollPreviousItemPeek]);

  // Programmatic scroll to end (strictly scoped to viewport, NEVER scrolls window)
  const scrollToEnd = React.useCallback(
    (options?: { behavior?: ScrollBehavior }) => {
      const viewport = viewportRef.current;
      if (!viewport) return;

      isFollowingLiveEdgeRef.current = true;
      const targetTop = viewport.scrollHeight - viewport.clientHeight;

      if (options?.behavior === "smooth") {
        setIsAutoScrolling(true);
        viewport.scrollTo({ top: targetTop, behavior: "smooth" });
        const timer = setTimeout(() => {
          setIsAutoScrolling(false);
          updateScrollability();
        }, 450);
        return () => clearTimeout(timer);
      } else {
        viewport.scrollTop = targetTop;
        updateScrollability();
      }
    },
    [updateScrollability],
  );

  // Programmatic scroll to start
  const scrollToStart = React.useCallback(
    (options?: { behavior?: ScrollBehavior }) => {
      const viewport = viewportRef.current;
      if (!viewport) return;

      isFollowingLiveEdgeRef.current = false;

      if (options?.behavior === "smooth") {
        setIsAutoScrolling(true);
        viewport.scrollTo({ top: 0, behavior: "smooth" });
        const timer = setTimeout(() => {
          setIsAutoScrolling(false);
          updateScrollability();
        }, 450);
        return () => clearTimeout(timer);
      } else {
        viewport.scrollTop = 0;
        updateScrollability();
      }
    },
    [updateScrollability],
  );

  // Programmatic scroll to a specific message item
  const scrollToMessage = React.useCallback(
    (
      messageId: string,
      options?: { behavior?: ScrollBehavior; block?: ScrollLogicalPosition },
    ): boolean => {
      const viewport = viewportRef.current;
      if (!viewport) {
        queuedScrollMessageIdRef.current = messageId;
        return true;
      }

      const item = itemsMapRef.current.get(messageId);
      if (!item) {
        // If not yet mounted, queue target
        queuedScrollMessageIdRef.current = messageId;
        return true;
      }

      // Explicit jump releases live edge following
      isFollowingLiveEdgeRef.current = false;

      let targetTop = item.element.offsetTop;
      if (item.isAnchor) {
        targetTop = Math.max(0, targetTop - scrollPreviousItemPeek);
      }

      if (options?.behavior === "smooth") {
        setIsAutoScrolling(true);
        viewport.scrollTo({ top: targetTop, behavior: "smooth" });
        setTimeout(() => {
          setIsAutoScrolling(false);
          updateScrollability();
          updateVisibility();
        }, 400);
      } else {
        viewport.scrollTop = targetTop;
        updateScrollability();
        updateVisibility();
      }

      return true;
    },
    [scrollPreviousItemPeek, updateScrollability, updateVisibility],
  );

  // Register item from <MessageScrollerItem>
  const registerItem = React.useCallback(
    (id: string, element: HTMLElement, isAnchor: boolean) => {
      itemCounterRef.current += 1;
      itemsMapRef.current.set(id, {
        element,
        isAnchor,
        order: itemCounterRef.current,
      });

      // Handle queued scroll request
      if (queuedScrollMessageIdRef.current === id) {
        queuedScrollMessageIdRef.current = null;
        requestAnimationFrame(() => {
          scrollToMessage(id, { behavior: "smooth" });
        });
      }

      return () => {
        itemsMapRef.current.delete(id);
      };
    },
    [scrollToMessage],
  );

  // Apply default initial scroll position without window displacement or visual jump
  const applyInitialScroll = React.useCallback(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    if (defaultScrollPosition === "start") {
      viewport.scrollTop = 0;
      setIsPendingScroll(false);
      isInitializedRef.current = true;
      updateScrollability();
      return;
    }

    if (defaultScrollPosition === "end") {
      viewport.scrollTop = viewport.scrollHeight - viewport.clientHeight;
      setIsPendingScroll(false);
      isInitializedRef.current = true;
      updateScrollability();
      return;
    }

    if (defaultScrollPosition === "last-anchor") {
      // Find the last registered anchor
      let lastAnchorItem: RegisteredItem | null = null;
      let lastAnchorId: string | null = null;

      for (const [id, item] of itemsMapRef.current.entries()) {
        if (item.isAnchor) {
          if (!lastAnchorItem || item.order > lastAnchorItem.order) {
            lastAnchorItem = item;
            lastAnchorId = id;
          }
        }
      }

      if (lastAnchorItem && lastAnchorId) {
        const targetTop = Math.max(0, lastAnchorItem.element.offsetTop - scrollPreviousItemPeek);
        viewport.scrollTop = targetTop;
        setCurrentAnchorId(lastAnchorId);
      } else {
        // Fallback to end if no anchor exists
        viewport.scrollTop = viewport.scrollHeight - viewport.clientHeight;
      }

      setIsPendingScroll(false);
      isInitializedRef.current = true;
      updateScrollability();
      updateVisibility();
    }
  }, [defaultScrollPosition, scrollPreviousItemPeek, updateScrollability, updateVisibility]);

  // Set up resize and mutation observer for live edge following and prepend preservation
  React.useEffect(() => {
    const viewport = viewportRef.current;
    const content = contentRef.current;
    if (!viewport || !content) return;

    // Apply initial scroll on layout mount
    if (!isInitializedRef.current) {
      applyInitialScroll();
    }

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(() => {
        const currentHeight = content.scrollHeight;
        const prevHeight = prevContentHeightRef.current;

        // Follow output only while the reader is at the live edge and autoScroll is enabled
        if (isInitializedRef.current && autoScroll && isFollowingLiveEdgeRef.current) {
          viewport.scrollTop = viewport.scrollHeight - viewport.clientHeight;
        }

        // History prepend preservation
        if (
          preserveScrollOnPrepend &&
          prevHeight > 0 &&
          currentHeight > prevHeight &&
          !isFollowingLiveEdgeRef.current
        ) {
          const heightDelta = currentHeight - prevHeight;
          if (viewport.scrollTop < 100) {
            viewport.scrollTop += heightDelta;
          }
        }

        prevContentHeightRef.current = currentHeight;
        updateScrollability();
        updateVisibility();
      });

      resizeObserver.observe(content);
    }

    return () => {
      resizeObserver?.disconnect();
    };
  }, [
    applyInitialScroll,
    autoScroll,
    preserveScrollOnPrepend,
    updateScrollability,
    updateVisibility,
  ]);

  // User input / intent detection: Any direct user scrolling releases live edge following
  React.useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const handleUserIntent = () => {
      // Disengage automatic following when the reader interacts
      const maxScroll = viewport.scrollHeight - viewport.clientHeight;
      const isAtBottom = maxScroll - viewport.scrollTop <= 20;

      if (!isAtBottom) {
        isFollowingLiveEdgeRef.current = false;
      }
    };

    const handleWheel = () => {
      handleUserIntent();
      updateScrollability();
    };

    const handleTouch = () => {
      handleUserIntent();
      updateScrollability();
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(e.key)) {
        handleUserIntent();
      }
    };

    viewport.addEventListener("wheel", handleWheel, { passive: true });
    viewport.addEventListener("touchstart", handleTouch, { passive: true });
    viewport.addEventListener("touchmove", handleTouch, { passive: true });
    viewport.addEventListener("keydown", handleKeyDown);

    return () => {
      viewport.removeEventListener("wheel", handleWheel);
      viewport.removeEventListener("touchstart", handleTouch);
      viewport.removeEventListener("touchmove", handleTouch);
      viewport.removeEventListener("keydown", handleKeyDown);
    };
  }, [updateScrollability]);

  const contextValue = React.useMemo<MessageScrollerContextValue>(
    () => ({
      viewportRef,
      contentRef,
      registerItem,
      scrollToMessage,
      scrollToEnd,
      scrollToStart,
      isAtBottom: !canScrollEnd,
      isAtTop: !canScrollStart,
      isAutoScrolling,
      currentAnchorId,
      visibleMessageIds,
      subscribeVisibility,
      isPendingScroll,
      canScrollStart,
      canScrollEnd,
      autoScroll,
      scrollPreviousItemPeek,
    }),
    [
      registerItem,
      scrollToMessage,
      scrollToEnd,
      scrollToStart,
      canScrollEnd,
      canScrollStart,
      isAutoScrolling,
      currentAnchorId,
      visibleMessageIds,
      subscribeVisibility,
      isPendingScroll,
      autoScroll,
      scrollPreviousItemPeek,
    ],
  );

  return (
    <MessageScrollerContext.Provider value={contextValue}>
      <div className={cn("relative flex h-full min-h-0 w-full flex-col", className)}>
        {children}
      </div>
    </MessageScrollerContext.Provider>
  );
}

export interface MessageScrollerProps extends React.HTMLAttributes<HTMLDivElement> {}

export function MessageScroller({ className, children, ...props }: MessageScrollerProps) {
  const context = React.useContext(MessageScrollerContext);

  const scrollableAttr =
    context?.canScrollStart && context?.canScrollEnd
      ? "both"
      : context?.canScrollStart
        ? "start"
        : context?.canScrollEnd
          ? "end"
          : "none";

  return (
    <div
      data-scrollable={scrollableAttr}
      data-autoscrolling={context?.isAutoScrolling ? "true" : undefined}
      className={cn("relative flex h-full min-h-0 w-full flex-col overflow-hidden", className)}
      {...props}>
      {children}
    </div>
  );
}

export interface MessageScrollerViewportProps extends React.HTMLAttributes<HTMLDivElement> {
  suppressHydrationWarning?: boolean;
}

export function MessageScrollerViewport({
  className,
  children,
  onScroll,
  ...props
}: MessageScrollerViewportProps) {
  const context = React.useContext(MessageScrollerContext);
  if (!context) {
    throw new Error("MessageScrollerViewport must be used within a MessageScrollerProvider");
  }

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    onScroll?.(e);
    // Update live indicators on scroll
    const el = e.currentTarget;
    const maxScroll = el.scrollHeight - el.clientHeight;
    const threshold = 16;
    if (maxScroll - el.scrollTop <= threshold) {
      // Reader has arrived back at live edge
      // eslint-disable-next-line react-hooks/exhaustive-deps
      context.scrollToEnd({ behavior: "auto" });
    }
  };

  return (
    <div
      ref={context.viewportRef}
      role="region"
      aria-label="Messages"
      onScroll={handleScroll}
      data-pending-scroll={context.isPendingScroll ? "" : undefined}
      data-autoscrolling={context.isAutoScrolling ? "true" : undefined}
      className={cn(
        "min-h-0 w-full flex-1 overflow-y-auto outline-none data-[pending-scroll]:invisible",
        className,
      )}
      {...props}>
      {children}
    </div>
  );
}

export interface MessageScrollerContentProps extends React.HTMLAttributes<HTMLDivElement> {
  ariaBusy?: boolean;
}

export function MessageScrollerContent({
  className,
  children,
  ariaBusy,
  ...props
}: MessageScrollerContentProps) {
  const context = React.useContext(MessageScrollerContext);
  if (!context) {
    throw new Error("MessageScrollerContent must be used within a MessageScrollerProvider");
  }

  return (
    <div
      ref={context.contentRef}
      role="log"
      aria-relevant="additions"
      aria-busy={ariaBusy}
      className={cn("flex min-h-full flex-col", className)}
      {...props}>
      {children}
    </div>
  );
}

export interface MessageScrollerItemProps extends React.HTMLAttributes<HTMLDivElement> {
  messageId?: string;
  scrollAnchor?: boolean;
}

export function MessageScrollerItem({
  messageId,
  scrollAnchor = false,
  className,
  children,
  style,
  ...props
}: MessageScrollerItemProps) {
  const context = React.useContext(MessageScrollerContext);
  const elementRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    if (!context || !elementRef.current || !messageId) return;
    return context.registerItem(messageId, elementRef.current, scrollAnchor);
  }, [context, messageId, scrollAnchor]);

  return (
    <div
      ref={elementRef}
      data-message-id={messageId}
      data-anchor={scrollAnchor ? "true" : undefined}
      style={{
        contentVisibility: "auto",
        containIntrinsicSize: "1px 86px",
        ...style,
      }}
      className={cn("relative w-full", className)}
      {...props}>
      {children}
    </div>
  );
}

export interface MessageScrollerButtonProps
  extends Omit<React.ComponentProps<typeof Button>, "onClick"> {
  direction?: "start" | "end";
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

export function MessageScrollerButton({
  direction = "end",
  className,
  children,
  onClick,
  ...props
}: MessageScrollerButtonProps) {
  const context = React.useContext(MessageScrollerContext);
  if (!context) {
    throw new Error("MessageScrollerButton must be used within a MessageScrollerProvider");
  }

  const isEnd = direction === "end";
  const canScroll = isEnd ? context.canScrollEnd : context.canScrollStart;

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    onClick?.(e);
    if (isEnd) {
      context.scrollToEnd({ behavior: "smooth" });
    } else {
      context.scrollToStart({ behavior: "smooth" });
    }
  };

  const activeAttr = canScroll ? "true" : "false";

  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-x-0 z-10 flex justify-center",
        isEnd ? "bottom-3" : "top-3",
      )}>
      <Button
        type="button"
        variant="secondary"
        size="sm"
        data-active={activeAttr}
        tabIndex={canScroll ? 0 : -1}
        aria-hidden={!canScroll}
        aria-label={isEnd ? "Jump to latest" : "Jump to top"}
        onClick={handleClick}
        className={cn(
          "dark:bg-accent-strong dark:text-foreground dark:ring-foreground/15 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-accent-strong dark:[@media(hover:hover)_and_(pointer:fine)]:hover:bg-foreground/25 h-7 gap-1 rounded-full px-2.5 text-xs font-medium shadow-none transition-[color,background-color,opacity,transform,visibility] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-[opacity,visibility] dark:ring-1",
          canScroll
            ? "pointer-events-auto visible translate-y-0 opacity-100"
            : cn(
                "pointer-events-none invisible opacity-0",
                isEnd ? "translate-y-1" : "-translate-y-1",
              ),
          className,
        )}
        {...props}>
        {children ?? (
          <>
            {isEnd ? (
              <ArrowDown aria-hidden="true" className="size-3.5" />
            ) : (
              <ArrowUp aria-hidden="true" className="size-3.5" />
            )}
            <span>{isEnd ? "Latest" : "Top"}</span>
          </>
        )}
      </Button>
    </div>
  );
}
