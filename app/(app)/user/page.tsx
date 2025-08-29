"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import { clearSession, getSession } from "@/lib/auth-client"

export default function UserDashboard() {
  const router = useRouter()
  const session = getSession()

  return (
    <main className="p-4 md:p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-pretty">Your Dashboard</h1>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => router.push("/upload")}>
            Upload Content
          </Button>
          <Button onClick={() => router.push("/calendar")}>View Calendar</Button>
          <Button
            variant="destructive"
            onClick={() => {
              clearSession()
              router.replace("/signin")
            }}
          >
            Log out
          </Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader>
            <CardTitle>Scheduled</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">8</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Drafts</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">5</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Published</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">21</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Avg. Score</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">79</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Quick Start</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            <Button onClick={() => router.push("/upload")}>Analyze & Improve</Button>
            <Button variant="outline" onClick={() => router.push("/scheduler")}>
              Schedule a Post
            </Button>
            <Button variant="outline" onClick={() => router.push("/analytics")}>
              See Performance
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Account</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            {session ? <p>Signed in as {session.email} (user)</p> : <p>Not signed in</p>}
            <div className="mt-3 flex gap-2">
              <Button size="sm" variant="outline" onClick={() => router.push("/settings")}>
                Settings
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
