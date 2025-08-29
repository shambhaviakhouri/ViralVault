"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { RadialBar, RadialBarChart, ResponsiveContainer, PolarAngleAxis } from "recharts"
import { Skeleton } from "@/components/ui/skeleton"

export function AIResult({
  score,
  good,
  improve,
  loading,
}: {
  score: number | null
  good: string[]
  improve: string[]
  loading?: boolean
}) {
  const data = [{ name: "Score", value: Math.max(0, score ?? 0), fill: "hsl(217.2 91.2% 59.8%)" }]

  return (
    <Card className="rounded-xl border bg-background/60 shadow-sm backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <CardHeader>
        <CardTitle>AI Score & Insights</CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="flex flex-col items-center justify-center">
          {loading ? (
            <Skeleton className="h-48 w-48 rounded-full" />
          ) : (
            <div className="w-full max-w-xs">
              <ResponsiveContainer width="100%" height={200}>
                <RadialBarChart data={data} innerRadius="60%" outerRadius="100%" startAngle={90} endAngle={-270}>
                  <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
                  <RadialBar dataKey="value" cornerRadius={8} />
                </RadialBarChart>
              </ResponsiveContainer>
              <div className="mt-2 text-center text-sm text-muted-foreground">
                {score !== null ? `${score}/100` : "Awaiting analysis"}
              </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4">
          <InsightBlock title="Good Points" items={good} loading={loading} />
          <InsightBlock title="Improvements" items={improve} loading={loading} />
        </div>
      </CardContent>
    </Card>
  )
}

function InsightBlock({ title, items, loading }: { title: string; items: string[]; loading?: boolean }) {
  return (
    <div className="rounded-lg border p-3">
      <h4 className="text-sm font-semibold">{title}</h4>
      <ul className="mt-2 space-y-1">
        {loading ? (
          <>
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-2/3" />
          </>
        ) : items.length ? (
          items.map((t, i) => (
            <li key={i} className="text-sm text-muted-foreground">
              • {t}
            </li>
          ))
        ) : (
          <li className="text-sm text-muted-foreground">No insights yet.</li>
        )}
      </ul>
    </div>
  )
}
