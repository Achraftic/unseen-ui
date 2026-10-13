export interface ExampleData {
  id: string;
  title: string;
  filename: string;
  code: string;
}

export const USAGE_EXAMPLES_DATA: readonly ExampleData[] = [
  {
    id: "basic",
    title: "Basic",
    filename: "user-profile.tsx",
    code: `import { Pip } from "@/components/dotmates";

export function UserProfile() {
  return (
    <div className="flex items-center gap-3">
      <Pip size={52} title="Pip User Avatar" />
      <div>
        <h4 className="font-medium text-sm">Pip</h4>
        <p className="text-xs text-muted-foreground">Explorer</p>
      </div>
    </div>
  );
}`,
  },
  {
    id: "expressions",
    title: "Expressions",
    filename: "expressive-avatar.tsx",
    code: `import { Bea } from "@/components/dotmates";

export function ExpressiveAvatar() {
  return (
    <Bea
      size={64}
      color="#8B5CF6"
      face={{
        eyes: "wink",
        mouth: "grin",
      }}
    />
  );
}`,
  },
  {
    id: "stack",
    title: "Stack",
    filename: "avatar-stack.tsx",
    code: `import { Pip, Juno, Nova, Otto } from "@/components/dotmates";

export function AvatarStack() {
  return (
    <div className="flex items-center -space-x-3">
      <Pip size={44} className="rounded-full bg-background ring-2 ring-background" />
      <Juno size={44} className="rounded-full bg-background ring-2 ring-background" />
      <Nova size={44} className="rounded-full bg-background ring-2 ring-background" />
      <Otto size={44} className="rounded-full bg-background ring-2 ring-background" />
    </div>
  );
}`,
  },
  {
    id: "presence",
    title: "Presence",
    filename: "presence-avatar.tsx",
    code: `import { Rex } from "@/components/dotmates";

export function PresenceAvatar() {
  return (
    <div className="relative inline-flex">
      <Rex
        size={60}
        className="transition-transform duration-200 hover:scale-110 active:scale-95"
      />
      <span className="absolute bottom-0 right-0 size-3 rounded-full
       bg-emerald-500 ring-2 ring-background" />
    </div>
  );
}`,
  },
];
