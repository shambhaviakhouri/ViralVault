"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { getSession } from "@/lib/auth-client"

export default function DashboardRoleRouter() {
  const router = useRouter()

  useEffect(() => {
    const s = getSession()
    if (!s) {
      router.replace("/signin")
      return
    }
    router.replace(s.role === "admin" ? "/admin" : "/user")
  }, [router])

  return null
}
