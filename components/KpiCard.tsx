"use client"

import type React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

type KpiCardProps = {
  label: string
  value: number | string
  suffix?: string
  icon?: React.ReactNode
}

export default function KpiCard({ label, value, suffix, icon }: KpiCardProps) {
  return (
    <Card className="rounded-xl border bg-background/60 shadow-sm backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-sm text-muted-foreground">
          {icon ? <span aria-hidden="true">{icon}</span> : null}
          <span className="text-pretty">{label}</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-bold text-foreground">{value}</span>
          {suffix ? <span className="text-sm text-muted-foreground">{suffix}</span> : null}
        </div>
      </CardContent>
    </Card>
  )
}
