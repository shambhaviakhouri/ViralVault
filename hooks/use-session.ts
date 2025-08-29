"use client"

import useSWR from "swr"
import { getSession, type Session } from "@/lib/auth-client"

const fetcher = async (): Promise<Session | null> => getSession()

export function useSession() {
  const { data, mutate } = useSWR("session", fetcher, {
    revalidateOnFocus: false,
    revalidateOnReconnect: false,
  })

  if (typeof window !== "undefined") {
    if (!(window as any).__sessionListenersAttached) {
      window.addEventListener("session-changed", () => mutate(), { passive: true })
      window.addEventListener("storage", (e) => {
        if (e.key === "session") mutate()
      })
      ;(window as any).__sessionListenersAttached = true
    }
  }

  return { session: data ?? null, setSession: mutate }
}
