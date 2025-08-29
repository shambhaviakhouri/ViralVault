"use client"

import { Button } from "@/components/ui/button"
import { Bell, Menu } from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { ThemeToggle } from "@/components/theme-toggle"
import { toast } from "@/hooks/use-toast"

export function TopNav({ onToggleSidebar }: { onToggleSidebar: () => void }) {
  return (
    <header className="sticky top-0 z-20 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex items-center justify-between px-4 py-2">
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={onToggleSidebar}
            aria-label="Toggle sidebar"
          >
            <Menu className="h-5 w-5" />
          </Button>
          <span className="hidden text-sm font-semibold md:inline">PostPilot AI</span>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            aria-label="Notifications"
            onClick={() => toast({ title: "No new notifications" })}
          >
            <Bell className="h-5 w-5" />
          </Button>
          <ThemeToggle />
          <Avatar className="h-8 w-8">
            <AvatarFallback className="text-xs">PP</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  )
}
