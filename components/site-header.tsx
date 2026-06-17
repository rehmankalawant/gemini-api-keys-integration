import dynamic from "next/dynamic"
import Link from "next/link"

import { MAIN_NAV } from "@/app/configs/site"
import { Separator } from "@/components/ui/separator"
import { RehmanLogo } from "@/components/rehman-logo"
import { NavDesktop } from "@/components/nav-desktop"
import { SiteTopNav } from "./site-top-nav"
import { ThemeToggle } from "@/components/theme-toggle"

export function SiteHeader() {
  // Minimize data serialized to client component - only send necessary fields

  return (
    <header className="sticky top-0 z-50 max-w-screen overflow-x-clip bg-background px-2 pt-(--header-pt) [--header-h:calc(var(--header-height)-var(--header-pt))] [--header-pt:--spacing(2)]">
      <div className="screen-line-top screen-line-bottom mx-auto flex h-(--header-h) items-center justify-between gap-2 border-x border-line px-2 group-has-data-[slot=layout-wide]/layout:container after:z-1 after:transition-[background-color] sm:gap-4 md:max-w-3xl">
        <div>
          <Link href="/" aria-label="Home">
            <RehmanLogo className="h-6 shrink-0" />
          </Link>
        </div>

        <div className="flex-1" />

        <NavDesktop items={MAIN_NAV} />

        <div className="flex items-center *:first:mr-2 max-sm:*:data-[slot=command-menu-trigger]:hidden">
          <Separator
            orientation="vertical"
            className="mx-2 data-vertical:h-4 data-vertical:self-center"
          />
          <div className="hidden md:block">
            <ThemeToggle />
          </div>
          <SiteTopNav />
        </div>

        {/* <div className="absolute top-[-3.5px] left-[-4.5px] z-2 flex size-2 border border-line bg-background" /> */}
        {/* <div className="absolute top-[-3.5px] right-[-4.5px] z-2 flex size-2 border border-line bg-background" /> */}
      </div>
    </header>
  )
}
