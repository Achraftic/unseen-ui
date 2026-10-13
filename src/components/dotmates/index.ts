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
import type { AvatarProps } from "./types";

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
export { AvatarBase } from "./AvatarBase";
export type { AvatarProps, AvatarFace, EyeKind, MouthKind } from "./types";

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
};
