"use client"

import useSWR from "swr"

export type ScheduledPost = {
  id: string
  content: string
  platform: "twitter" | "instagram" | "linkedin"
  datetimeISO: string
  score?: number
  status: "scheduled" | "draft" | "posted"
}

const STORAGE_KEY = "scheduled-posts"

const load = async (): Promise<ScheduledPost[]> => {
  if (typeof window === "undefined") return []
  const raw = localStorage.getItem(STORAGE_KEY)
  try {
    return raw ? (JSON.parse(raw) as ScheduledPost[]) : []
  } catch {
    return []
  }
}

export function useScheduledPosts() {
  const { data = [], mutate, isLoading } = useSWR<ScheduledPost[]>(STORAGE_KEY, load)

  const save = async (next: ScheduledPost[]) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    await mutate(next, false)
  }

  const add = async (post: ScheduledPost) => {
    await save([post, ...data])
  }

  const update = async (id: string, patch: Partial<ScheduledPost>) => {
    const next = data.map((p) => (p.id === id ? { ...p, ...patch } : p))
    await save(next)
  }

  const remove = async (id: string) => {
    await save(data.filter((p) => p.id !== id))
  }

  return { posts: data, isLoading, add, update, remove }
}
