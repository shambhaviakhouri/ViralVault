"use client"

import type React from "react"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useSession } from "@/hooks/use-session"

export function AuthGate({ children }: { children: React.ReactNode }) {
  const { session } = useSession()
  const router = useRouter()
  const [ready, setReady] = useState(false)

  useEffect(() => setReady(true), [])

  useEffect(() => {
    if (!ready) return
    if (!session) router.replace("/signin")
  }, [ready, session, router])

  if (!ready) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center text-sm text-muted-foreground">
        Checking session…
      </div>
    )
  }

  if (!session) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center text-sm text-muted-foreground">
        Redirecting to sign in…
      </div>
    )
  }

  return <>{children}</>
}
