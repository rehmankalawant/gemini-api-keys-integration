import type { Route } from "next"
import type { NavItem } from "@/types/nav"

export const META_THEME_COLORS = {
  light: "#ffffff",
  dark: "#09090b",
}

export const MAIN_NAV: NavItem<Route>[] = [
  {
    title: "HOME",
    href: "/",
  },
  {
    title: "NEW CHAT",
    href: "/new-chat",
  },
  {
    title: "HISTORY",
    href: "/history",
  },
  {
    title: "GITHUB",
    href: "https://github.com/rehmankalawant/gemini-api-keys-integration.git",
  },
]

export const MOBILE_NAV: NavItem<Route>[] = [
  {
    title: "Home",
    href: "/",
  },
  ...MAIN_NAV,
]
