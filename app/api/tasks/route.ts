import { NextResponse } from "next/server"
import { getAllTasks, createTask } from "@/lib/task-store"
import type { Priority, Category, Column } from "@/lib/task-store"

export async function GET() {
  const tasks = getAllTasks()
  return NextResponse.json(tasks)
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { title, description, priority, category, column } = body

    if (!title || !title.trim()) {
      return NextResponse.json({ error: "Title is required" }, { status: 400 })
    }

    const task = createTask({
      title: title.trim(),
      description: description?.trim() || "",
      priority: (priority as Priority) || "medium",
      category: (category as Category) || "other",
      column: (column as Column) || "todo",
    })

    return NextResponse.json(task, { status: 201 })
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 })
  }
}
