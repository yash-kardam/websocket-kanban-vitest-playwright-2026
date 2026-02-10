"use client"

import { useMemo } from "react"
import { Bar, BarChart, XAxis, YAxis, Cell } from "recharts"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import type { Task } from "@/lib/task-store"

interface ProgressChartProps {
  tasks: Task[]
}

const COLUMN_COLORS = {
  "To Do": "#3b82f6",
  "In Progress": "#f59e0b",
  Done: "#10b981",
}

export function ProgressChart({ tasks }: ProgressChartProps) {
  const chartData = useMemo(() => {
    const todo = tasks.filter((t) => t.column === "todo").length
    const inProgress = tasks.filter((t) => t.column === "in-progress").length
    const done = tasks.filter((t) => t.column === "done").length

    return [
      { name: "To Do", count: todo, fill: COLUMN_COLORS["To Do"] },
      {
        name: "In Progress",
        count: inProgress,
        fill: COLUMN_COLORS["In Progress"],
      },
      { name: "Done", count: done, fill: COLUMN_COLORS["Done"] },
    ]
  }, [tasks])

  if (tasks.length === 0) return null

  return (
    <ChartContainer
      config={{
        count: {
          label: "Tasks",
          color: "hsl(var(--chart-1))",
        },
      }}
      className="h-[120px] w-full"
    >
      <BarChart
        data={chartData}
        layout="vertical"
        margin={{ top: 0, right: 16, left: 0, bottom: 0 }}
        barSize={20}
      >
        <XAxis type="number" hide allowDecimals={false} />
        <YAxis
          type="category"
          dataKey="name"
          width={80}
          tick={{ fontSize: 12, fill: "hsl(215, 10%, 45%)" }}
          axisLine={false}
          tickLine={false}
        />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Bar dataKey="count" radius={[0, 6, 6, 0]}>
          {chartData.map((entry) => (
            <Cell key={`cell-${entry.name}`} fill={entry.fill} />
          ))}
        </Bar>
      </BarChart>
    </ChartContainer>
  )
}
