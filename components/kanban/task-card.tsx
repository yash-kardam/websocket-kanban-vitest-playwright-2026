"use client"

import type { Task } from "@/lib/task-store"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { GripVertical, Paperclip, Pencil, Trash2 } from "lucide-react"
import { cn } from "@/lib/utils"

const priorityConfig = {
  low: { label: "Low", className: "bg-emerald-100 text-emerald-800 border-emerald-200" },
  medium: { label: "Medium", className: "bg-amber-100 text-amber-800 border-amber-200" },
  high: { label: "High", className: "bg-red-100 text-red-800 border-red-200" },
}

const categoryConfig = {
  bug: { label: "Bug", className: "bg-red-50 text-red-700 border-red-200" },
  feature: { label: "Feature", className: "bg-blue-50 text-blue-700 border-blue-200" },
  improvement: { label: "Improvement", className: "bg-cyan-50 text-cyan-700 border-cyan-200" },
  documentation: { label: "Docs", className: "bg-slate-50 text-slate-700 border-slate-200" },
  other: { label: "Other", className: "bg-gray-50 text-gray-700 border-gray-200" },
}

interface TaskCardProps {
  task: Task
  onEdit: (task: Task) => void
  onDelete: (taskId: string) => void
  dragging?: boolean
  dragHandleProps?: Record<string, unknown>
}

export function TaskCard({ task, onEdit, onDelete, dragging, dragHandleProps }: TaskCardProps) {
  const priority = priorityConfig[task.priority]
  const category = categoryConfig[task.category]

  return (
    <div
      className={cn(
        "group rounded-lg border bg-card p-3 shadow-sm transition-all hover:shadow-md",
        dragging && "rotate-2 shadow-lg opacity-90 ring-2 ring-primary"
      )}
    >
      <div className="flex items-start gap-2">
        <button
          type="button"
          className="mt-0.5 cursor-grab opacity-0 group-hover:opacity-60 transition-opacity shrink-0 text-muted-foreground hover:text-foreground"
          aria-label="Drag handle"
          {...dragHandleProps}
        >
          <GripVertical className="h-4 w-4" />
        </button>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h4 className="font-medium text-sm text-card-foreground leading-snug line-clamp-2">
              {task.title}
            </h4>
            <div className="flex items-center shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 text-muted-foreground hover:text-foreground"
                onClick={() => onEdit(task)}
                aria-label="Edit task"
              >
                <Pencil className="h-3.5 w-3.5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 text-muted-foreground hover:text-destructive"
                onClick={() => onDelete(task.id)}
                aria-label="Delete task"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
          {task.description && (
            <p className="text-xs text-muted-foreground mt-1 line-clamp-2 leading-relaxed">
              {task.description}
            </p>
          )}
          <div className="flex items-center gap-1.5 mt-2 flex-wrap">
            <Badge
              variant="outline"
              className={cn("text-[10px] px-1.5 py-0 font-medium", priority.className)}
            >
              {priority.label}
            </Badge>
            <Badge
              variant="outline"
              className={cn("text-[10px] px-1.5 py-0 font-medium", category.className)}
            >
              {category.label}
            </Badge>
            {task.attachments.length > 0 && (
              <span className="inline-flex items-center gap-0.5 text-[10px] text-muted-foreground ml-auto">
                <Paperclip className="h-3 w-3" />
                {task.attachments.length}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
