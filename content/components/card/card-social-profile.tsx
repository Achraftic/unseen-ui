/**
 * @title "Social Profile Card"
 * @description "Instagram-inspired user profile card featuring cover banner, verified badge, stats counter, follow toggle, story highlights, and interactive media grid."
 */
"use client";

import * as React from "react";
import Image from "next/image";
import {
  Check,
  Grid3X3,
  Bookmark,
  Heart,
  MessageCircle,
  Link2,
  MoreHorizontal,
  Share2,
  Film,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface MediaPost {
  id: string;
  image: string;
  likes: number;
  comments: number;
  isLiked?: boolean;
}

const _HIGHLIGHTS = [
  {
    id: "1",
    title: "Designs",
    image:
      "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=300&auto=format&fit=crop&q=80",
  },
  {
    id: "2",
    title: "Workflows",
    image:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=300&auto=format&fit=crop&q=80",
  },
  {
    id: "3",
    title: "Setup",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=300&auto=format&fit=crop&q=80",
  },
  {
    id: "4",
    title: "Travel",
    image:
      "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=300&auto=format&fit=crop&q=80",
  },
];

const INITIAL_POSTS: MediaPost[] = [
  {
    id: "p1",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&auto=format&fit=crop&q=80",
    likes: 1420,
    comments: 84,
  },
  {
    id: "p2",
    image:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80",
    likes: 2180,
    comments: 132,
  },
  {
    id: "p3",
    image:
      "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600&auto=format&fit=crop&q=80",
    likes: 954,
    comments: 49,
  },
  {
    id: "p4",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&auto=format&fit=crop&q=80",
    likes: 3120,
    comments: 204,
  },
  {
    id: "p5",
    image:
      "https://images.unsplash.com/photo-1542744094-3a31f272c490?w=600&auto=format&fit=crop&q=80",
    likes: 1840,
    comments: 97,
  },
  {
    id: "p6",
    image:
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=600&auto=format&fit=crop&q=80",
    likes: 2640,
    comments: 178,
  },
];

export default function CardSocialProfile() {
  const [isFollowing, setIsFollowing] = React.useState(false);
  const [followerCount, setFollowerCount] = React.useState(38420);
  const [activeTab, setActiveTab] = React.useState<"posts" | "reels" | "saved">("posts");
  const [posts, setPosts] = React.useState<MediaPost[]>(INITIAL_POSTS);

  const toggleFollow = () => {
    setIsFollowing((prev) => {
      const next = !prev;
      setFollowerCount((count) => (next ? count + 1 : count - 1));
      return next;
    });
  };

  const toggleLike = (postId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id === postId) {
          const nextLiked = !post.isLiked;
          return {
            ...post,
            isLiked: nextLiked,
            likes: nextLiked ? post.likes + 1 : post.likes - 1,
          };
        }
        return post;
      }),
    );
  };

  const formatNumber = (num: number) => {
    if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}K`;
    }
    return num.toLocaleString();
  };

  return (
    <div className="flex w-full items-center justify-center p-2 sm:p-8">
      <div className="bg-card text-card-foreground w-full max-w-md overflow-hidden rounded-4xl shadow-none">
        {/* Cover Banner */}
        <div className="relative h-32 w-full overflow-hidden sm:h-36">
          <Image
            src="https://images.unsplash.com/photo-1587279535322-b20697908487?w=600&auto=format&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
            alt="Profile cover banner"
            fill
            sizes="(max-width: 768px) 100vw, 448px"
            className="rounded-3xl object-cover p-3"
          />
          {/* <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" /> */}

          {/* Top Bar Actions */}
          <div className="absolute inset-x-0 top-0 flex w-full items-center justify-end p-5 text-white">
            <div>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="size-8 rounded-full bg-black/30 text-white backdrop-blur-md hover:bg-black/50 hover:text-white"
                aria-label="Profile actions">
                <MoreHorizontal className="size-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Profile Info Header */}
        <div className="relative px-4 pt-0 pb-6 sm:px-8">
          {/* Avatar with Story Ring */}
          <div className="-mt-12 flex flex-wrap items-end justify-between gap-3 sm:-mt-14 sm:flex-nowrap">
            <div className="group relative">
              <div className="bg-muted ring-card relative size-20 overflow-hidden rounded-full ring-4 sm:size-24">
                <Image
                  src="https://images.unsplash.com/photo-1740252117012-bb53ad05e370?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D0"
                  alt="Elena Rostova"
                  fill
                  sizes="96px"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="bg-foreground text-background absolute right-1 bottom-1 flex size-5 items-center justify-center rounded-full shadow-xs">
                <Check className="size-3 stroke-[3]" />
              </div>
            </div>

            {/* Quick Actions */}
            <div className="mb-1 flex flex-wrap items-center gap-1.5 sm:gap-2">
              <Button
                type="button"
                variant={isFollowing ? "secondary" : "default"}
                onClick={toggleFollow}
                className="h-8 px-3.5 text-xs font-medium shadow-none transition-all active:scale-95 sm:h-9 sm:px-5">
                {isFollowing ? (
                  <>
                    <Check className="mr-1.5 size-3.5" />
                    Following
                  </>
                ) : (
                  "Follow"
                )}
              </Button>

              <Button
                type="button"
                variant="secondary"
                className="h-8 px-3 text-xs font-medium shadow-none active:scale-95 sm:h-9 sm:px-4">
                Message
              </Button>

              <Button
                type="button"
                variant="secondary"
                size="icon"
                className="size-8 shadow-none active:scale-95 sm:size-9"
                aria-label="Share profile">
                <Share2 className="size-4" />
              </Button>
            </div>
          </div>

          {/* User Details */}
          <div className="mt-4 space-y-1.5 text-left">
            <div className="flex items-center gap-2">
              <h3 className="text-foreground text-lg font-medium tracking-tight sm:text-xl">
                Elena Rostova
              </h3>
              <Badge
                variant="secondary"
                className="rounded-md px-1.5 py-0.5 text-[11px] font-normal">
                Designer
              </Badge>
            </div>
            <p className="text-muted-foreground text-xs leading-relaxed sm:text-sm">
              Product Designer & Spatial Interface Architect. Crafting clean monochrome UI systems
              and mobile experiences.
            </p>
            <div className="text-foreground flex items-center gap-1.5 pt-1 text-xs font-medium">
              <Link2 className="text-muted-foreground size-3.5" />
              <a href="#profile" className="underline-offset-4 hover:underline">
                elenarostova.design
              </a>
            </div>
          </div>

          {/* Metrics Stats Bar */}
          <div className="bg-muted/40 mt-6 grid grid-cols-3 rounded-2xl p-3 text-center">
            <div className="space-y-0.5">
              <p className="text-foreground text-sm font-medium tabular-nums sm:text-base">142</p>
              <p className="text-muted-foreground text-[11px]">Posts</p>
            </div>
            <div className="space-y-0.5">
              <p className="text-foreground text-sm font-medium tabular-nums sm:text-base">
                {formatNumber(followerCount)}
              </p>
              <p className="text-muted-foreground text-[11px]">Followers</p>
            </div>
            <div className="space-y-0.5">
              <p className="text-foreground text-sm font-medium tabular-nums sm:text-base">486</p>
              <p className="text-muted-foreground text-[11px]">Following</p>
            </div>
          </div>

          {/* Tabs Navigation */}
          <div className="border-border/40 mt-6 flex items-center justify-around gap-1 border-t pt-3">
            <Button
              type="button"
              variant="ghost"
              onClick={() => setActiveTab("posts")}
              className={`min-w-0 flex-1 gap-1.5 rounded-xl px-2 py-2 text-xs font-medium shadow-none ${
                activeTab === "posts"
                  ? "bg-muted text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}>
              <Grid3X3 className="size-4 shrink-0" />
              <span className="truncate">Posts</span>
            </Button>
            <Button
              type="button"
              variant="ghost"
              onClick={() => setActiveTab("reels")}
              className={`min-w-0 flex-1 gap-1.5 rounded-xl px-2 py-2 text-xs font-medium shadow-none ${
                activeTab === "reels"
                  ? "bg-muted text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}>
              <Film className="size-4 shrink-0" />
              <span className="truncate">Reels</span>
            </Button>
            <Button
              type="button"
              variant="ghost"
              onClick={() => setActiveTab("saved")}
              className={`min-w-0 flex-1 gap-1.5 rounded-xl px-2 py-2 text-xs font-medium shadow-none ${
                activeTab === "saved"
                  ? "bg-muted text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}>
              <Bookmark className="size-4 shrink-0" />
              <span className="truncate">Saved</span>
            </Button>
          </div>

          {/* Media Feed Grid */}
          <div className="mt-3 grid grid-cols-3 gap-1.5 overflow-hidden rounded-2xl">
            {posts.map((post) => (
              <div
                key={post.id}
                onClick={(e) => toggleLike(post.id, e)}
                className="group bg-muted relative aspect-square cursor-pointer overflow-hidden">
                <Image
                  src={post.image}
                  alt={`Post by Elena Rostova`}
                  fill
                  sizes="140px"
                  className="object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                />

                {/* Hover Like Overlay */}
                <div className="absolute inset-0 flex items-center justify-center gap-3 bg-black/50 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  <div className="flex items-center gap-1 text-xs font-medium">
                    <Heart
                      className={`size-3.5 ${
                        post.isLiked ? "fill-white text-white" : "text-white"
                      }`}
                    />
                    <span>{post.likes}</span>
                  </div>
                  <div className="flex items-center gap-1 text-xs font-medium">
                    <MessageCircle className="size-3.5 fill-white text-white" />
                    <span>{post.comments}</span>
                  </div>
                </div>

                {/* Liked Badge Indicator */}
                {post.isLiked && (
                  <div className="absolute top-1.5 right-1.5 rounded-full bg-black/60 p-1 text-white">
                    <Heart className="size-2.5 fill-white text-white" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
