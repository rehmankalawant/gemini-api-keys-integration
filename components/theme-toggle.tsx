"use client"

import { useTheme } from "next-themes"
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip"
import { Button } from "./ui/button"
import { useMetaColor } from "@/hooks/use-meta-color"
import { META_THEME_COLORS } from "@/app/configs/site"
import { useHotkeys } from "react-hotkeys-hook"
import { Moon, Sun } from "lucide-react"
// import { SiteTopNav } from "./site-top-nav"

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()

  const { setMetaColor } = useMetaColor()

  const switchTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark")
    setMetaColor(
      resolvedTheme === "dark"
        ? META_THEME_COLORS.light
        : META_THEME_COLORS.dark
    )
  }

  useHotkeys("d", () => switchTheme())

  return (
    <>
      <Button
        className="relative touch-manipulation border-none"
        variant="ghost"
        size="icon-sm"
        aria-label="Toggle Mode"
        onClick={() => switchTheme()}
      >
        <span className="absolute size-12 pointer-fine:hidden" aria-hidden />
        <Moon className="hidden [html.dark_&]:block" aria-hidden />
        <Sun className="hidden [html.light_&]:block" aria-hidden />
      </Button>
      {/* <SiteTopNav /> */}
      </>
  )
}
