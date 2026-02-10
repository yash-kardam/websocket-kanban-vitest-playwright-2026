import { NextResponse } from "next/server"
import { getTaskById, updateTask, deleteTask, moveTask } from "@/lib/task-store"
import type { Priority, Category, Column } from "@/lib/task-store"

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const task = getTaskById(id)
  if (!task) {
    return NextResponse.json({ error: "Task not found" }, { status: 404 })
  }
  return NextResponse.json(task)
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params

  try {
    const body = await request.json()

    // Handle move operation
    if (body.column && Object.keys(body).length === 1) {
      const task = moveTask(id, body.column as Column)
      if (!task) {
        return NextResponse.json({ error: "Task not found" }, { status: 404 })
      }
      return NextResponse.json(task)
    }

    // Handle full update
    const updateData: Record<string, unknown> = {}
    if (body.title !== undefined) updateData.title = body.title.trim()
    if (body.description !== undefined) updateData.description = body.description.trim()
    if (body.priority !== undefined) updateData.priority = body.priority as Priority
    if (body.category !== undefined) updateData.category = body.category as Category
    if (body.column !== undefined) updateData.column = body.column as Column
    if (body.attachments !== undefined) updateData.attachments = body.attachments

    const task = updateTask(id, updateData)
    if (!task) {
      return NextResponse.json({ error: "Task not found" }, { status: 404 })
    }
    return NextResponse.json(task)
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 })
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const success = deleteTask(id)
  if (!success) {
    return NextResponse.json({ error: "Task not found" }, { status: 404 })
  }
  return NextResponse.json({ success: true })
}
