"use client"

import { useMemo, useState } from "react"
import { useScheduledPosts } from "@/lib/use-scheduled-posts"
import { Card } from "@/components/ui/card"
import { toast } from "@/hooks/use-toast"
import { cn } from "@/lib/utils"

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]

export function CalendarView() {
  const { posts, movePost } = useScheduledPosts()
  const startOfWeek = useMemo(() => {
    const d = new Date()
    const day = d.getDay()
    const diff = d.getDate() - day
    const s = new Date(d)
    s.setDate(diff)
    s.setHours(0, 0, 0, 0)
    return s
  }, [])

  const slots = useMemo(() => Array.from({ length: 12 }, (_, i) => 8 + i), [])
  const [dragId, setDragId] = useState<string | null>(null)

  const postsByDayHour = useMemo(() => {
    const map = new Map<string, typeof posts>()
    posts.forEach((p) => {
      const dt = new Date(p.datetime)
      const key = `${dt.getFullYear()}-${dt.getMonth()}-${dt.getDate()}-${dt.getHours()}`
      const arr = map.get(key) ?? []
      arr.push(p)
      map.set(key, arr)
    })
    return map
  }, [posts])

  return (
    <div className="overflow-x-auto">
      <div className="min-w-[900px]">
        <div className="grid grid-cols-[80px_repeat(7,1fr)]">
          <div />
          {DAYS.map((d, i) => (
            <div key={i} className="px-2 py-2 text-center text-sm font-medium">
              {d}
            </div>
          ))}
          {slots.map((hour) => (
            <HourRow
              key={hour}
              hour={hour}
              startOfWeek={startOfWeek}
              postsByDayHour={postsByDayHour}
              onDrag={(id) => setDragId(id)}
              onDrop={(dayIndex) => {
                if (!dragId) return
                const target = new Date(startOfWeek)
                target.setDate(startOfWeek.getDate() + dayIndex)
                target.setHours(hour, 0, 0, 0)
                movePost(dragId, target.toISOString())
                toast({ title: "Post rescheduled", description: target.toLocaleString() })
                setDragId(null)
              }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

function HourRow({
  hour,
  startOfWeek,
  postsByDayHour,
  onDrag,
  onDrop,
}: {
  hour: number
  startOfWeek: Date
  postsByDayHour: Map<string, any[]>
  onDrag: (id: string) => void
  onDrop: (dayIndex: number) => void
}) {
  return (
    <>
      <div className="border-b px-2 py-2 text-right text-xs text-muted-foreground">{hour}:00</div>
      {DAYS.map((_, dayIndex) => {
        const key = (() => {
          const d = new Date(startOfWeek)
          d.setDate(d.getDate() + dayIndex)
          d.setHours(hour, 0, 0, 0)
          return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}-${hour}`
        })()
        const items = postsByDayHour.get(key) ?? []
        return (
          <div
            key={dayIndex}
            className={cn("min-h-20 border-b border-l p-1", "bg-background/30 hover:bg-accent/40")}
            onDragOver={(e) => e.preventDefault()}
            onDrop={() => onDrop(dayIndex)}
          >
            <div className="flex flex-col gap-1">
              {items.map((p) => (
                <Card
                  key={p.id}
                  draggable
                  onDragStart={() => onDrag(p.id)}
                  className="cursor-move rounded-md border-blue-200 bg-blue-50/70 px-2 py-1 text-xs text-blue-800 dark:border-blue-900 dark:bg-blue-950/50 dark:text-blue-200"
                  title={p.caption}
                >
                  <div className="line-clamp-2">{p.caption}</div>
                </Card>
              ))}
            </div>
          </div>
        )
      })}
    </>
  )
}
