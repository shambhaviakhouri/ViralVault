"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { toast } from "@/hooks/use-toast"
import { useScheduledPosts } from "@/lib/use-scheduled-posts"
import { cn } from "@/lib/utils"

const PLATFORMS = ["Instagram", "Twitter/X", "Facebook", "LinkedIn", "TikTok"] as const

export function PostForm() {
  const [caption, setCaption] = useState("")
  const [platforms, setPlatforms] = useState<string[]>([])
  const [datetime, setDatetime] = useState<string>("")
  const [submitting, setSubmitting] = useState(false)
  const { addPost } = useScheduledPosts()

  const togglePlatform = (p: string) => {
    setPlatforms((prev) => (prev.includes(p) ? prev.filter((x) => x !== p) : [...prev, p]))
  }

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!caption || !platforms.length || !datetime) {
      return toast({ title: "Missing fields", description: "Please complete all fields." })
    }
    setSubmitting(true)
    setTimeout(async () => {
      await addPost({
        id: crypto.randomUUID(),
        caption,
        datetime: new Date(datetime).toISOString(),
        platforms,
        image: "/scheduled-post.png",
      })
      setSubmitting(false)
      setCaption("")
      setPlatforms([])
      setDatetime("")
      toast({ title: "Post scheduled", description: "Your post has been scheduled successfully." })
    }, 800)
  }

  return (
    <form className="space-y-6" onSubmit={onSubmit}>
      <div className="space-y-2">
        <Label htmlFor="caption">Caption</Label>
        <Textarea
          id="caption"
          placeholder="Write a compelling caption with a clear CTA..."
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          className="min-h-28"
        />
      </div>

      <div className="space-y-2">
        <Label>Platform</Label>
        <div className="flex flex-wrap gap-2">
          {PLATFORMS.map((p) => {
            const active = platforms.includes(p)
            return (
              <button
                key={p}
                type="button"
                onClick={() => togglePlatform(p)}
                className={cn(
                  "rounded-full border px-3 py-1 text-sm transition-colors",
                  active
                    ? "border-blue-500 bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300"
                    : "hover:bg-muted",
                )}
                aria-pressed={active}
                aria-label={p}
              >
                {p}
              </button>
            )
          })}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="dt">Date & Time</Label>
        <Input id="dt" type="datetime-local" value={datetime} onChange={(e) => setDatetime(e.target.value)} />
      </div>

      <div className="flex items-center justify-end">
        <Button
          type="submit"
          disabled={submitting}
          className="rounded-xl bg-gradient-to-r from-blue-600 to-teal-500 text-white"
        >
          {submitting ? "Scheduling…" : "Schedule Post"}
        </Button>
      </div>
    </form>
  )
}
