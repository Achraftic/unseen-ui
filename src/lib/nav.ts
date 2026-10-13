export interface NavItem {
  readonly name: string;
  readonly href: string;
  readonly status?: "new" | "soon" | "pro";
  readonly external?: boolean;
}

export const navItems: readonly NavItem[] = [
   {
    name: "Docs",
    href: "/docs",
  },
  
  {
    name: "DotMates",
    href: "/dotmates",
    status: "new",
  },
  {
    name: "Templates",
    href: "/templates",
    status: "soon",
  },
  // {
  //   name: "Changelog",
  //   href: "/changelog",
  // },
 
];

/**
 * Checks if a given pathname or route is configured as "soon" in navigation.
 */
export function isRouteSoon(href: string): boolean {
  const item = navItems.find(
    (nav) => nav.href === href || (nav.href !== "/" && href.startsWith(nav.href)),
  );
  return item?.status === "soon";
}

/**
 * Retrieves the status ("new" | "soon" | "pro") for a given pathname.
 */
export function getRouteStatus(href: string): NavItem["status"] {
  const item = navItems.find(
    (nav) => nav.href === href || (nav.href !== "/" && href.startsWith(nav.href)),
  );
  return item?.status;
}
