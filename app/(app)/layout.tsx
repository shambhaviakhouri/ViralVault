"use client"

import type React from "react"

import { Sidebar } from "@/components/sidebar"
import { TopNav } from "@/components/top-nav"
import { useState } from "react"
import { cn } from "@/lib/utils"
import { AuthGate } from "@/components/auth-gate"

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(true)
  return (
    <AuthGate>
      <div className="min-h-dvh bg-background font-sans">
        <div className="flex">
          <Sidebar open={open} onToggle={() => setOpen((v) => !v)} />
          <div className={cn("flex min-h-dvh flex-1 flex-col", open ? "md:ml-64" : "md:ml-20")}>
            <TopNav onToggleSidebar={() => setOpen((v) => !v)} />
            <main className="p-4 md:p-6">{children}</main>
          </div>
        </div>
      </div>
    </AuthGate>
  )
}
