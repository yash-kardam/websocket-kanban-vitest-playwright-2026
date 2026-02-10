export type Priority = "low" | "medium" | "high"
export type Category = "bug" | "feature" | "improvement" | "documentation" | "other"
export type Column = "todo" | "in-progress" | "done"

export interface Attachment {
  id: string
  name: string
  size: number
  type: string
  url: string
}

export interface Task {
  id: string
  title: string
  description: string
  priority: Priority
  category: Category
  column: Column
  attachments: Attachment[]
  createdAt: string
  updatedAt: string
}

// In-memory task store (persists across requests in the same server instance)
const tasks: Map<string, Task> = new Map()

// Seed some initial tasks
const seedTasks: Task[] = [
  {
    id: "task-1",
    title: "Design system setup",
    description: "Set up the design system with color tokens, typography, and component library.",
    priority: "high",
    category: "feature",
    column: "done",
    attachments: [],
    createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
    updatedAt: new Date(Date.now() - 86400000 * 2).toISOString(),
  },
  {
    id: "task-2",
    title: "User authentication flow",
    description: "Implement login, signup, and password reset pages with form validation.",
    priority: "high",
    category: "feature",
    column: "in-progress",
    attachments: [],
    createdAt: new Date(Date.now() - 86400000 * 4).toISOString(),
    updatedAt: new Date(Date.now() - 86400000 * 1).toISOString(),
  },
  {
    id: "task-3",
    title: "Fix navbar z-index issue",
    description: "The navigation bar is being hidden behind the modal overlay on mobile devices.",
    priority: "medium",
    category: "bug",
    column: "todo",
    attachments: [],
    createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
    updatedAt: new Date(Date.now() - 86400000 * 3).toISOString(),
  },
  {
    id: "task-4",
    title: "API documentation",
    description: "Write comprehensive API documentation for all REST endpoints using OpenAPI spec.",
    priority: "low",
    category: "documentation",
    column: "todo",
    attachments: [],
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    updatedAt: new Date(Date.now() - 86400000 * 2).toISOString(),
  },
  {
    id: "task-5",
    title: "Performance optimization",
    description: "Optimize bundle size and implement code splitting for better load times.",
    priority: "medium",
    category: "improvement",
    column: "in-progress",
    attachments: [],
    createdAt: new Date(Date.now() - 86400000 * 1).toISOString(),
    updatedAt: new Date(Date.now() - 86400000 * 1).toISOString(),
  },
  {
    id: "task-6",
    title: "Database migration script",
    description: "Create migration script for the new user preferences table.",
    priority: "high",
    category: "feature",
    column: "done",
    attachments: [],
    createdAt: new Date(Date.now() - 86400000 * 6).toISOString(),
    updatedAt: new Date(Date.now() - 86400000 * 3).toISOString(),
  },
]

// Initialize seed data
seedTasks.forEach((task) => tasks.set(task.id, task))

function generateId(): string {
  return `task-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`
}

export function getAllTasks(): Task[] {
  return Array.from(tasks.values()).sort(
    (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
  )
}

export function getTaskById(id: string): Task | undefined {
  return tasks.get(id)
}

export function createTask(data: {
  title: string
  description: string
  priority: Priority
  category: Category
  column: Column
}): Task {
  const now = new Date().toISOString()
  const task: Task = {
    id: generateId(),
    title: data.title,
    description: data.description,
    priority: data.priority,
    category: data.category,
    column: data.column,
    attachments: [],
    createdAt: now,
    updatedAt: now,
  }
  tasks.set(task.id, task)
  return task
}

export function updateTask(
  id: string,
  data: Partial<Omit<Task, "id" | "createdAt">>
): Task | null {
  const task = tasks.get(id)
  if (!task) return null

  const updated: Task = {
    ...task,
    ...data,
    updatedAt: new Date().toISOString(),
  }
  tasks.set(id, updated)
  return updated
}

export function moveTask(id: string, column: Column): Task | null {
  return updateTask(id, { column })
}

export function deleteTask(id: string): boolean {
  return tasks.delete(id)
}

export function addAttachment(
  taskId: string,
  attachment: Omit<Attachment, "id">
): Task | null {
  const task = tasks.get(taskId)
  if (!task) return null

  const newAttachment: Attachment = {
    ...attachment,
    id: `att-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
  }
  task.attachments.push(newAttachment)
  task.updatedAt = new Date().toISOString()
  tasks.set(taskId, task)
  return task
}

export function removeAttachment(
  taskId: string,
  attachmentId: string
): Task | null {
  const task = tasks.get(taskId)
  if (!task) return null

  task.attachments = task.attachments.filter((a) => a.id !== attachmentId)
  task.updatedAt = new Date().toISOString()
  tasks.set(taskId, task)
  return task
}
