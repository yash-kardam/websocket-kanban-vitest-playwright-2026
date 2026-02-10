"use client"

import React from "react"

import { useCallback, useState, useRef } from "react"
import type { Task, Column } from "@/lib/task-store"
import { TaskCard } from "./task-card"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { cn } from "@/lib/utils"

const columnConfig: Record<Column, { title: string; colorClass: string; bgClass: string; countClass: string }> = {
  todo: {
    title: "To Do",
    colorClass: "bg-blue-500",
    bgClass: "bg-blue-50",
    countClass: "bg-blue-100 text-blue-700",
  },
  "in-progress": {
    title: "In Progress",
    colorClass: "bg-amber-500",
    bgClass: "bg-amber-50",
    countClass: "bg-amber-100 text-amber-700",
  },
  done: {
    title: "Done",
    colorClass: "bg-emerald-500",
    bgClass: "bg-emerald-50",
    countClass: "bg-emerald-100 text-emerald-700",
  },
}

interface KanbanColumnProps {
  column: Column
  tasks: Task[]
  onEditTask: (task: Task) => void
  onDeleteTask: (taskId: string) => void
  onAddTask: (column: Column) => void
  onMoveTask: (taskId: string, toColumn: Column) => void
}

export function KanbanColumn({
  column,
  tasks,
  onEditTask,
  onDeleteTask,
  onAddTask,
  onMoveTask,
}: KanbanColumnProps) {
  const config = columnConfig[column]
  const [dragOverActive, setDragOverActive] = useState(false)
  const dragCounterRef = useRef(0)

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = "move"
  }, [])

  const handleDragEnter = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    dragCounterRef.current++
    setDragOverActive(true)
  }, [])

  const handleDragLeave = useCallback(() => {
    dragCounterRef.current--
    if (dragCounterRef.current === 0) {
      setDragOverActive(false)
    }
  }, [])

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      dragCounterRef.current = 0
      setDragOverActive(false)
      const taskId = e.dataTransfer.getData("text/plain")
      if (taskId) {
        onMoveTask(taskId, column)
      }
    },
    [column, onMoveTask]
  )

  return (
    <div
      className={cn(
        "flex flex-col rounded-xl border bg-muted/30 min-h-[500px] transition-all",
        dragOverActive && "ring-2 ring-primary/50 bg-primary/5"
      )}
      onDragOver={handleDragOver}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {/* Column Header */}
      <div className="flex items-center justify-between p-4 pb-2">
        <div className="flex items-center gap-2">
          <div className={cn("h-2.5 w-2.5 rounded-full", config.colorClass)} />
          <h3 className="font-semibold text-sm text-foreground">{config.title}</h3>
          <span
            className={cn(
              "text-xs font-medium rounded-full px-2 py-0.5",
              config.countClass
            )}
          >
            {tasks.length}
          </span>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7 text-muted-foreground hover:text-foreground"
          onClick={() => onAddTask(column)}
          aria-label={`Add task to ${config.title}`}
        >
          <Plus className="h-4 w-4" />
        </Button>
      </div>

      {/* Task List */}
      <div className="flex flex-col gap-2 p-3 pt-1 flex-1">
        {tasks.map((task) => (
          <DraggableTaskCard
            key={task.id}
            task={task}
            onEdit={onEditTask}
            onDelete={onDeleteTask}
          />
        ))}
        {tasks.length === 0 && (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <p className="text-xs text-muted-foreground">No tasks yet</p>
            <Button
              variant="ghost"
              size="sm"
              className="mt-2 text-xs text-muted-foreground"
              onClick={() => onAddTask(column)}
            >
              <Plus className="h-3 w-3 mr-1" />
              Add a task
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}

function DraggableTaskCard({
  task,
  onEdit,
  onDelete,
}: {
  task: Task
  onEdit: (task: Task) => void
  onDelete: (taskId: string) => void
}) {
  const [isDragging, setIsDragging] = useState(false)

  const handleDragStart = useCallback(
    (e: React.DragEvent) => {
      e.dataTransfer.setData("text/plain", task.id)
      e.dataTransfer.effectAllowed = "move"
      setIsDragging(true)
    },
    [task.id]
  )

  const handleDragEnd = useCallback(() => {
    setIsDragging(false)
  }, [])

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      className={cn("cursor-grab active:cursor-grabbing", isDragging && "opacity-50")}
    >
      <TaskCard
        task={task}
        onEdit={onEdit}
        onDelete={onDelete}
        dragging={isDragging}
      />
    </div>
  )
}
