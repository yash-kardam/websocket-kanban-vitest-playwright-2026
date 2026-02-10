"use client"

import useSWR from "swr"
import type { Task, Column, Priority, Category } from "@/lib/task-store"

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export function useTasks() {
  const { data, error, isLoading, mutate } = useSWR<Task[]>(
    "/api/tasks",
    fetcher,
    { refreshInterval: 3000 }
  )

  const createTask = async (taskData: {
    title: string
    description: string
    priority: Priority
    category: Category
    column: Column
  }) => {
    const res = await fetch("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(taskData),
    })
    const newTask = await res.json()
    mutate()
    return newTask
  }

  const updateTask = async (
    id: string,
    updates: Partial<Pick<Task, "title" | "description" | "priority" | "category" | "column" | "attachments">>
  ) => {
    // Optimistic update
    const optimisticData = data?.map((t) =>
      t.id === id ? { ...t, ...updates, updatedAt: new Date().toISOString() } : t
    )
    mutate(optimisticData, false)

    const res = await fetch(`/api/tasks/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updates),
    })
    const updated = await res.json()
    mutate()
    return updated
  }

  const moveTask = async (id: string, column: Column) => {
    // Optimistic update
    const optimisticData = data?.map((t) =>
      t.id === id ? { ...t, column, updatedAt: new Date().toISOString() } : t
    )
    mutate(optimisticData, false)

    await fetch(`/api/tasks/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ column }),
    })
    mutate()
  }

  const deleteTask = async (id: string) => {
    // Optimistic update
    const optimisticData = data?.filter((t) => t.id !== id)
    mutate(optimisticData, false)

    await fetch(`/api/tasks/${id}`, { method: "DELETE" })
    mutate()
  }

  return {
    tasks: data || [],
    isLoading,
    error,
    createTask,
    updateTask,
    moveTask,
    deleteTask,
    refresh: mutate,
  }
}
