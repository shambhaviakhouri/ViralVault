"use client"

import useSWR from "swr"

export type ScheduledPost = {
  id: string
  caption: string
  datetime: string // ISO string
  platforms: string[]
  image?: string
}

const STORAGE_KEY = "ppai-scheduled-posts"

const load = async (): Promise<ScheduledPost[]> => {
  if (typeof window === "undefined") return []
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as ScheduledPost[]) : []
  } catch {
    return []
  }
}

const persist = (posts: ScheduledPost[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(posts))
}

export function useScheduledPosts() {
  const { data, mutate, isLoading } = useSWR<ScheduledPost[]>(STORAGE_KEY, load, { fallbackData: [] })

  const addPost = async (post: ScheduledPost) => {
    const next = [post, ...(data ?? [])]
    persist(next)
    await mutate(next, false)
  }

  const movePost = async (id: string, newISODate: string) => {
    const next = (data ?? []).map((p) => (p.id === id ? { ...p, datetime: newISODate } : p))
    persist(next)
    await mutate(next, false)
  }

  const removePost = async (id: string) => {
    const next = (data ?? []).filter((p) => p.id !== id)
    persist(next)
    await mutate(next, false)
  }

  return { posts: data ?? [], isLoading, addPost, movePost, removePost }
}
