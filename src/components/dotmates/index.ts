import type { ComponentType } from "react";
import { Pip } from "./Pip";
import { Moss } from "./Moss";
import { Juno } from "./Juno";
import { Otto } from "./Otto";
import { Bea } from "./Bea";
import { Kai } from "./Kai";
import { Nova } from "./Nova";
import { Rex } from "./Rex";
import { Lio } from "./Lio";
import { Zuri } from "./Zuri";
import { Nimbus } from "./Nimbus";
import { Bo } from "./Bo";
import { Dew } from "./Dew";
import { Aegis } from "./Aegis";
import { Stella } from "./Stella";
import { Octo } from "./Octo";
import { Mochi } from "./Mochi";
import type { AvatarProps } from "./types";

// Component exports
export { Pip } from "./Pip";
export { Moss } from "./Moss";
export { Juno } from "./Juno";
export { Otto } from "./Otto";
export { Bea } from "./Bea";
export { Kai } from "./Kai";
export { Nova } from "./Nova";
export { Rex } from "./Rex";
export { Lio } from "./Lio";
export { Zuri } from "./Zuri";
export { Nimbus } from "./Nimbus";
export { Bo } from "./Bo";
export { Dew } from "./Dew";
export { Aegis } from "./Aegis";
export { Stella } from "./Stella";
export { Octo } from "./Octo";
export { Mochi } from "./Mochi";

export { AvatarBase } from "./AvatarBase";
export {
  Avatar,
  SHAPE_NAMES,
  AVATAR_REGISTRY,
  avatarFromSeed,
  serializeAvatar,
  parseAvatar,
} from "./Avatar";
export type {
  RegisteredShape,
  ShapeName,
  GenericAvatarProps,
  AvatarSeedConfig,
  AvatarSerializableConfig,
} from "./Avatar";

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

export { AnimatedFace } from "./AnimatedFace";
export type { AnimatedFaceProps } from "./AnimatedFace";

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
