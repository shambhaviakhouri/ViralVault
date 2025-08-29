import type React from "react"
export default function SchedulerLayout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      {/* Ensure there is a default export */}
      {children}
    </div>
  )
}
