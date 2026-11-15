import type { ComponentType } from "react";
import { Pip } from "./pip";
import { Moss } from "./moss";
import { Juno } from "./juno";
import { Otto } from "./otto";
import { Bea } from "./bea";
import { Kai } from "./kai";
import { Nova } from "./nova";
import { Rex } from "./rex";
import { Lio } from "./lio";
import { Zuri } from "./zuri";
import { Nimbus } from "./nimbus";
import { Bo } from "./bo";
import { Dew } from "./dew";
import { Aegis } from "./aegis";
import { Stella } from "./stella";
import { Octo } from "./octo";
import { Mochi } from "./mochi";
import type { AvatarProps } from "./types";

// Component exports
export { Pip } from "./pip";
export { Moss } from "./moss";
export { Juno } from "./juno";
export { Otto } from "./otto";
export { Bea } from "./bea";
export { Kai } from "./kai";
export { Nova } from "./nova";
export { Rex } from "./rex";
export { Lio } from "./lio";
export { Zuri } from "./zuri";
export { Nimbus } from "./nimbus";
export { Bo } from "./bo";
export { Dew } from "./dew";
export { Aegis } from "./aegis";
export { Stella } from "./stella";
export { Octo } from "./octo";
export { Mochi } from "./mochi";

export { AvatarBase } from "./avatar-base";
export {
  Avatar,
  SHAPE_NAMES,
  AVATAR_REGISTRY,
  avatarFromSeed,
  serializeAvatar,
  parseAvatar,
} from "./avatar";
export type {
  RegisteredShape,
  ShapeName,
  GenericAvatarProps,
  AvatarSeedConfig,
  AvatarSerializableConfig,
} from "./avatar";

export type {
  AvatarProps,
  AvatarFace,
  AvatarAnchors,
  EyeKind,
  MouthKind,
  ExpressionKind,
  GlossKind,
  AccessoryKind,
  PatternKind,
} from "./types";

export { AnimatedFace } from "./animated-face";
export type { AnimatedFaceProps } from "./animated-face";

export {
  AnimatedDotmate,
  DOTMATES_ANIMATION_STATES,
  getDotmatePersonalityTiming,
} from "./motion";
export type {
  DotmateAnimationState,
  AnimationStateDefinition,
  AnimatedDotmateProps,
} from "./motion";

export interface DotMateInfo {
  id: string;
  name: string;
  component: ComponentType<AvatarProps>;
  defaultColor: string;
  shapeName: string;
  personality: string;
  defaultEyes: string;
  defaultMouth: string;
}

export const DOTMATES_METADATA: readonly DotMateInfo[] = [
  {
    id: "pip",
    name: "Pip",
    component: Pip,
    defaultColor: "#FF7F6B",
    shapeName: "Round Ball",
    personality: "Playful Explorer",
    defaultEyes: "dot",
    defaultMouth: "smile",
  },
  {
    id: "bea",
    name: "Bea",
    component: Bea,
    defaultColor: "#B488F5",
    shapeName: "Rounded Diamond",
    personality: "Radiant Dreamer",
    defaultEyes: "happy",
    defaultMouth: "grin",
  },
  {
    id: "juno",
    name: "Juno",
    component: Juno,
    defaultColor: "#6AA6FF",
    shapeName: "Tall Bean",
    personality: "Curious Observer",
    defaultEyes: "wide",
    defaultMouth: "smile",
  },
  {
    id: "kai",
    name: "Kai",
    component: Kai,
    defaultColor: "#3FC1C9",
    shapeName: "Teardrop",
    personality: "Calm Sage",
    defaultEyes: "sleepy",
    defaultMouth: "flat",
  },
  {
    id: "lio",
    name: "Lio",
    component: Lio,
    defaultColor: "#8C9EFF",
    shapeName: "Squircle",
    personality: "Steady Guardian",
    defaultEyes: "dot",
    defaultMouth: "flat",
  },
  {
    id: "moss",
    name: "Moss",
    component: Moss,
    defaultColor: "#6FCB8A",
    shapeName: "Soft Blob",
    personality: "Friendly Sprout",
    defaultEyes: "happy",
    defaultMouth: "smile",
  },
  {
    id: "nova",
    name: "Nova",
    component: Nova,
    defaultColor: "#FF8FC2",
    shapeName: "Starburst",
    personality: "Cosmic Spark",
    defaultEyes: "wink",
    defaultMouth: "smile",
  },
  {
    id: "otto",
    name: "Otto",
    component: Otto,
    defaultColor: "#FFC93C",
    shapeName: "Capsule",
    personality: "Warm Optimist",
    defaultEyes: "wide",
    defaultMouth: "o",
  },
  {
    id: "rex",
    name: "Rex",
    component: Rex,
    defaultColor: "#FF9F43",
    shapeName: "Rounded Hexagon",
    personality: "Bold Builder",
    defaultEyes: "dot",
    defaultMouth: "smirk",
  },
  {
    id: "zuri",
    name: "Zuri",
    component: Zuri,
    defaultColor: "#B7D94C",
    shapeName: "Scalloped Flower",
    personality: "Gentle Blossom",
    defaultEyes: "happy",
    defaultMouth: "smile",
  },
  {
    id: "nimbus",
    name: "Nimbus",
    component: Nimbus,
    defaultColor: "#7DD3FC",
    shapeName: "Cloud",
    personality: "Calm Thinker",
    defaultEyes: "sleepy",
    defaultMouth: "smile",
  },
  {
    id: "bo",
    name: "Bo",
    component: Bo,
    defaultColor: "#84CC16",
    shapeName: "Kidney Bean",
    personality: "Quirky Wanderer",
    defaultEyes: "wink",
    defaultMouth: "smirk",
  },
  {
    id: "dew",
    name: "Dew",
    component: Dew,
    defaultColor: "#06B6D4",
    shapeName: "Water Droplet",
    personality: "Swift Messenger",
    defaultEyes: "wide",
    defaultMouth: "smile",
  },
  {
    id: "aegis",
    name: "Aegis",
    component: Aegis,
    defaultColor: "#4F46E5",
    shapeName: "Shield",
    personality: "Vigilant Sentinel",
    defaultEyes: "dot",
    defaultMouth: "flat",
  },
  {
    id: "stella",
    name: "Stella",
    component: Stella,
    defaultColor: "#FACC15",
    shapeName: "Star",
    personality: "Radiant Star",
    defaultEyes: "happy",
    defaultMouth: "grin",
  },
  {
    id: "octo",
    name: "Octo",
    component: Octo,
    defaultColor: "#8B5CF6",
    shapeName: "Octagon",
    personality: "Clever Strategist",
    defaultEyes: "wide",
    defaultMouth: "o",
  },
  {
    id: "mochi",
    name: "Mochi",
    component: Mochi,
    defaultColor: "#FB923C",
    shapeName: "Eared Mochi",
    personality: "Cozy Companion",
    defaultEyes: "dot",
    defaultMouth: "o",
  },
];

export const AVATAR_MAP: Record<string, ComponentType<AvatarProps>> = {
  pip: Pip,
  bea: Bea,
  juno: Juno,
  kai: Kai,
  lio: Lio,
  moss: Moss,
  nova: Nova,
  otto: Otto,
  rex: Rex,
  zuri: Zuri,
  nimbus: Nimbus,
  bo: Bo,
  dew: Dew,
  aegis: Aegis,
  stella: Stella,
  octo: Octo,
  mochi: Mochi,
};
