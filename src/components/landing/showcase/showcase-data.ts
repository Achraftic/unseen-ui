export interface ComponentGroupItem {
  id: string;
  title: string;
  type: "Component" | "Block" | "Template";
  count: string;
  href: string;
}

export const COMPONENTS_DATA: ComponentGroupItem[] = [
  {
    id: "button",
    title: "Button",
    type: "Component",
    count: "7 Variants",
    href: "/docs/button",
  },
  {
    id: "card",
    title: "Card",
    type: "Component",
    count: "3 Variants",
    href: "/docs/card",
  },
  {
    id: "input",
    title: "Input",
    type: "Component",
    count: "Form Control",
    href: "/docs/input",
  },
  {
    id: "checkbox",
    title: "Checkbox",
    type: "Component",
    count: "Form Control",
    href: "/docs/checkbox",
  },
  {
    id: "popover",
    title: "Popover",
    type: "Component",
    count: "Overlay",
    href: "/docs/components",
  },
  {
    id: "scroll-area",
    title: "Scroll Area",
    type: "Component",
    count: "Layout",
    href: "/docs/components",
  },
  {
    id: "collapsible",
    title: "Collapsible",
    type: "Component",
    count: "Interactive",
    href: "/docs/components",
  },
  {
    id: "background-glow",
    title: "Background Glow",
    type: "Component",
    count: "Visual Effect",
    href: "/docs/components",
  },
];

export const BLOCKS_DATA: ComponentGroupItem[] = [
  {
    id: "header-01",
    title: "Header 01",
    type: "Block",
    count: "Navigation",
    href: "/docs/header",
  },
  {
    id: "header-02",
    title: "Header 02",
    type: "Block",
    count: "Navigation",
    href: "/docs/header",
  },
  {
    id: "faqs",
    title: "FAQ Accordion",
    type: "Block",
    count: "Accordion",
    href: "/docs/faqs",
  },
  {
    id: "login-email",
    title: "Login Form",
    type: "Template",
    count: "Authentication",
    href: "/docs/login",
  },
  {
    id: "login-gradient",
    title: "Gradient Login",
    type: "Template",
    count: "Authentication",
    href: "/docs/login",
  },
  {
    id: "chat",
    title: "AI Chat Interface",
    type: "Template",
    count: "AI Element",
    href: "/docs/ai-elements",
  },
  {
    id: "chat01",
    title: "AI Stream Chat",
    type: "Template",
    count: "AI Element",
    href: "/docs/ai-elements",
  },
  {
    id: "showcase-block",
    title: "Showcase Hero",
    type: "Block",
    count: "Landing Block",
    href: "/docs/quick-start",
  },
];
