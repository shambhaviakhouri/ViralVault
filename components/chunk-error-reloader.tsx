"use client"

import { useEffect } from "react"

export default function ChunkErrorReloader() {
  useEffect(() => {
    const reloadOnce = () => {
      // prevent infinite reload loops
      const already = sessionStorage.getItem("chunk-reloaded")
      if (!already) {
        sessionStorage.setItem("chunk-reloaded", "1")
        window.location.reload()
      } else {
        // reset for future navigations
        sessionStorage.removeItem("chunk-reloaded")
      }
    }

    const onWindowError = (event: ErrorEvent) => {
      const name = (event as any)?.error?.name
      const msg = event?.message || ""
      if (name === "ChunkLoadError" || msg.includes("Loading chunk")) {
        reloadOnce()
      }
    }

    const onUnhandledRejection = (event: PromiseRejectionEvent) => {
      const reason: any = event?.reason
      const name = reason?.name
      const message = reason?.message || ""
      // also handle dynamic import failures across browsers
      if (
        name === "ChunkLoadError" ||
        message.includes("Loading chunk") ||
        message.includes("Failed to fetch dynamically imported module")
      ) {
        reloadOnce()
      }
    }

    window.addEventListener("error", onWindowError)
    window.addEventListener("unhandledrejection", onUnhandledRejection)
    return () => {
      window.removeEventListener("error", onWindowError)
      window.removeEventListener("unhandledrejection", onUnhandledRejection)
    }
  }, [])

  return null
}
