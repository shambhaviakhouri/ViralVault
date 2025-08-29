"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  Upload,
  CalendarDays,
  BarChart3,
  Settings,
  PanelLeftClose,
  PanelLeftOpen,
  Clock,
} from "lucide-react"

const nav = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Upload", href: "/upload", icon: Upload },
  { label: "Scheduler", href: "/scheduler", icon: Clock },
  { label: "Calendar", href: "/calendar", icon: CalendarDays },
  { label: "Analytics", href: "/analytics", icon: BarChart3 },
  { label: "Settings", href: "/settings", icon: Settings },
]

export function Sidebar({ open, onToggle }: { open: boolean; onToggle: () => void }) {
  const pathname = usePathname()
  return (
    <aside
      className={cn(
        "fixed inset-y-0 z-30 hidden border-r bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60 md:flex",
        open ? "w-64" : "w-20",
      )}
      aria-label="Sidebar"
    >
      <div className="flex w-full flex-col gap-4 p-4">
        <button
          onClick={onToggle}
          className="inline-flex items-center gap-2 rounded-lg border px-2 py-1 text-sm hover:bg-accent"
          aria-label={open ? "Collapse sidebar" : "Expand sidebar"}
        >
          {open ? <PanelLeftClose className="h-4 w-4" /> : <PanelLeftOpen className="h-4 w-4" />}
          {open ? <span>Collapse</span> : null}
        </button>
        <nav className="space-y-1">
          {nav.map((item) => {
            const active = pathname.startsWith(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "group flex items-center gap-3 rounded-lg px-3 py-2 text-sm",
                  active
                    ? "bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300"
                    : "text-muted-foreground hover:bg-muted",
                )}
              >
                <item.icon
                  className={cn("h-5 w-5", active ? "text-blue-600" : "text-foreground/70")}
                  aria-hidden="true"
                />
                {open ? <span>{item.label}</span> : null}
              </Link>
            )
          })}
        </nav>
        <div className="mt-auto text-xs text-muted-foreground">&copy; {new Date().getFullYear()} PostPilot AI</div>
      </div>
    </aside>
  )
}
