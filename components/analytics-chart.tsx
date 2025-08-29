"use client"

import { Line, LineChart, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts"

const data = [
  { day: "Mon", likes: 120, comments: 40, shares: 12 },
  { day: "Tue", likes: 160, comments: 55, shares: 18 },
  { day: "Wed", likes: 140, comments: 42, shares: 15 },
  { day: "Thu", likes: 200, comments: 70, shares: 22 },
  { day: "Fri", likes: 180, comments: 60, shares: 20 },
  { day: "Sat", likes: 220, comments: 75, shares: 28 },
  { day: "Sun", likes: 150, comments: 50, shares: 16 },
]

export function AnalyticsChart() {
  return (
    <div className="h-[320px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
          <XAxis dataKey="day" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="likes" stroke="hsl(217.2 91.2% 59.8%)" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="comments" stroke="hsl(174.6 69.8% 41.4%)" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="shares" stroke="hsl(0 72.2% 50.6%)" strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
