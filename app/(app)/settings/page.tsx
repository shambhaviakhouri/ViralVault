"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ThemeToggle } from "@/components/theme-toggle"

export default function SettingsPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Card className="rounded-xl">
        <CardHeader>
          <CardTitle>Appearance</CardTitle>
        </CardHeader>
        <CardContent className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Toggle light/dark mode</span>
          <ThemeToggle />
        </CardContent>
      </Card>
    </div>
  )
}
