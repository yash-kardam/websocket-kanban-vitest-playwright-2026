"use client"

import { useMemo } from "react"
import type { Task } from "@/lib/task-store"
import { Card, CardContent } from "@/components/ui/card"
import { ProgressChart } from "./progress-chart"
import { CheckCircle2, Clock, ListTodo, LayoutDashboard } from "lucide-react"

interface DashboardHeaderProps {
  tasks: Task[]
}

export function DashboardHeader({ tasks }: DashboardHeaderProps) {
  const stats = useMemo(() => {
    const total = tasks.length
    const todo = tasks.filter((t) => t.column === "todo").length
    const inProgress = tasks.filter((t) => t.column === "in-progress").length
    const done = tasks.filter((t) => t.column === "done").length
    const completionRate = total > 0 ? Math.round((done / total) * 100) : 0

    return { total, todo, inProgress, done, completionRate }
  }, [tasks])

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-primary text-primary-foreground">
          <LayoutDashboard className="h-5 w-5" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-foreground tracking-tight text-balance">
            Kanban Board
          </h1>
          <p className="text-sm text-muted-foreground">
            Track and manage your project tasks
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        <Card className="col-span-2">
          <CardContent className="p-4">
            <p className="text-xs font-medium text-muted-foreground mb-2">
              Task Distribution
            </p>
            <ProgressChart tasks={tasks} />
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="flex items-center justify-center h-9 w-9 rounded-lg bg-blue-100 text-blue-600 shrink-0">
              <ListTodo className="h-4 w-4" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground leading-none">{stats.todo}</p>
              <p className="text-xs text-muted-foreground mt-0.5">To Do</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="flex items-center justify-center h-9 w-9 rounded-lg bg-amber-100 text-amber-600 shrink-0">
              <Clock className="h-4 w-4" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground leading-none">{stats.inProgress}</p>
              <p className="text-xs text-muted-foreground mt-0.5">In Progress</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="flex items-center justify-center h-9 w-9 rounded-lg bg-emerald-100 text-emerald-600 shrink-0">
              <CheckCircle2 className="h-4 w-4" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground leading-none">{stats.done}</p>
              <p className="text-xs text-muted-foreground mt-0.5">
                {"Done (" + stats.completionRate + "%)"}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
