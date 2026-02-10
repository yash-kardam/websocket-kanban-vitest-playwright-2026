"use client"

import { useState, useMemo, useCallback } from "react"
import type { Task, Column, Priority, Category } from "@/lib/task-store"
import { useTasks } from "@/hooks/use-tasks"
import { KanbanColumn } from "./kanban-column"
import { TaskDialog } from "./task-dialog"
import { DashboardHeader } from "./dashboard-header"
import { Button } from "@/components/ui/button"
import { Plus, RefreshCw, Loader2 } from "lucide-react"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

const COLUMNS: Column[] = ["todo", "in-progress", "done"]

export function KanbanBoard() {
  const { tasks, isLoading, createTask, updateTask, moveTask, deleteTask, refresh } = useTasks()

  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingTask, setEditingTask] = useState<Task | null>(null)
  const [defaultColumn, setDefaultColumn] = useState<Column>("todo")
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null)

  const tasksByColumn = useMemo(() => {
    const grouped: Record<Column, Task[]> = {
      todo: [],
      "in-progress": [],
      done: [],
    }
    for (const task of tasks) {
      if (grouped[task.column]) {
        grouped[task.column].push(task)
      }
    }
    return grouped
  }, [tasks])

  const handleAddTask = useCallback((column: Column) => {
    setEditingTask(null)
    setDefaultColumn(column)
    setDialogOpen(true)
  }, [])

  const handleEditTask = useCallback((task: Task) => {
    setEditingTask(task)
    setDefaultColumn(task.column)
    setDialogOpen(true)
  }, [])

  const handleDeleteTask = useCallback((taskId: string) => {
    setDeleteConfirm(taskId)
  }, [])

  const confirmDelete = useCallback(async () => {
    if (deleteConfirm) {
      await deleteTask(deleteConfirm)
      setDeleteConfirm(null)
    }
  }, [deleteConfirm, deleteTask])

  const handleMoveTask = useCallback(
    async (taskId: string, toColumn: Column) => {
      await moveTask(taskId, toColumn)
    },
    [moveTask]
  )

  const handleSave = useCallback(
    async (data: {
      title: string
      description: string
      priority: Priority
      category: Category
      column: Column
      attachments?: Task["attachments"]
    }) => {
      if (editingTask) {
        await updateTask(editingTask.id, data)
      } else {
        await createTask(data)
      }
    },
    [editingTask, createTask, updateTask]
  )

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-3">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="text-sm text-muted-foreground">Loading tasks...</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      <DashboardHeader tasks={tasks} />

      {/* Actions Bar */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Button onClick={() => handleAddTask("todo")}>
            <Plus className="h-4 w-4 mr-1.5" />
            New Task
          </Button>
        </div>
        <Button variant="outline" size="sm" onClick={() => refresh()}>
          <RefreshCw className="h-3.5 w-3.5 mr-1.5" />
          Refresh
        </Button>
      </div>

      {/* Kanban Columns */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {COLUMNS.map((column) => (
          <KanbanColumn
            key={column}
            column={column}
            tasks={tasksByColumn[column]}
            onEditTask={handleEditTask}
            onDeleteTask={handleDeleteTask}
            onAddTask={handleAddTask}
            onMoveTask={handleMoveTask}
          />
        ))}
      </div>

      {/* Task Dialog */}
      <TaskDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        task={editingTask}
        defaultColumn={defaultColumn}
        onSave={handleSave}
      />

      {/* Delete Confirmation */}
      <AlertDialog
        open={!!deleteConfirm}
        onOpenChange={(open) => !open && setDeleteConfirm(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Task</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this task? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
