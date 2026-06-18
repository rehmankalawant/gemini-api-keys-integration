import dynamic from "next/dynamic"

import { MOBILE_NAV } from "@/app/configs/site"
import { cn } from "@/lib/utils"
import { Separator } from "@/components/ui/separator"
import { ThemeToggle } from "@/components/theme-toggle"

const NavMobile = dynamic(() => import("@/components/nav-mobile"))

export function SiteTopNav({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "bg-popover ring-foreground/10 dark:ring-foreground/20 flex w-fit items-center rounded-xl py-1 pr-1 pl-2.5 shadow-md ring sm:hidden",
        "*:data-[slot=command-menu-trigger]:min-w-20 *:data-[slot=command-menu-trigger]:gap-2 *:data-[slot=command-menu-trigger]:rounded-none *:data-[slot=command-menu-trigger]:border-none *:data-[slot=command-menu-trigger]:bg-transparent *:data-[slot=command-menu-trigger]:px-0 *:data-[slot=command-menu-trigger]:hover:bg-transparent *:data-[slot=command-menu-trigger]:active:scale-none",
        className
      )}
    >
      <ThemeToggle />
      <Separator
        orientation="vertical"
        className="mr-1 ml-2.5 data-vertical:h-6 data-vertical:self-center"
      />
      <NavMobile items={MOBILE_NAV} />
    </div>
  )
}
