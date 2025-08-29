import type React from "react"
export default function CalendarLayout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      {/* Calendar-specific layout code here */}
      {children}
    </div>
  )
}
