"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PostForm } from "@/components/post-form"

export default function SchedulerPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Card className="rounded-xl border bg-background/60 shadow-sm backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <CardHeader>
          <CardTitle>Schedule a Post</CardTitle>
        </CardHeader>
        <CardContent>
          <PostForm />
        </CardContent>
      </Card>
    </div>
  )
}
