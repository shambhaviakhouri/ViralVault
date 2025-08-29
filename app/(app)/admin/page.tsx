"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import { clearSession, getSession } from "@/lib/auth-client"

export default function AdminDashboard() {
  const router = useRouter()
  const session = getSession()

  return (
    <main className="p-4 md:p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-pretty">Admin Dashboard</h1>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => router.push("/analytics")}>
            View Analytics
          </Button>
          <Button onClick={() => router.push("/scheduler")}>Open Scheduler</Button>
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
            <CardTitle>Total Users</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">1,248</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Posts Scheduled</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">342</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Published</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">128</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Avg. Score</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">82</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Moderation Queue</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="text-sm text-muted-foreground space-y-2">
              <li>3 items awaiting review</li>
              <li>2 flagged comments</li>
              <li>1 brand mention alert</li>
            </ul>
            <div className="mt-4 flex gap-2">
              <Button size="sm" onClick={() => alert("Approve all (demo)")}>
                Approve all
              </Button>
              <Button size="sm" variant="outline" onClick={() => alert("Open queue (demo)")}>
                Open queue
              </Button>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Team</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            {session ? <p>Signed in as {session.email} (admin)</p> : <p>Not signed in</p>}
            <div className="mt-3 flex gap-2">
              <Button size="sm" variant="outline" onClick={() => alert("Invite sent (demo)")}>
                Invite member
              </Button>
              <Button size="sm" onClick={() => alert("Manage roles (demo)")}>
                Manage roles
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
