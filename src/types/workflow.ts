export interface WorkflowNode {
  id: string
  name: string
  type: string
  position: { x: number; y: number }
  parameters?: Record<string, unknown>
  credentials?: Record<string, string>
}

export interface WorkflowConnection {
  source: string
  target: string
  sourceHandle?: string
  targetHandle?: string
}

export interface WorkflowExecution {
  id: string
  status: 'success' | 'error' | 'running' | 'waiting'
  startedAt: string
  finishedAt?: string
  duration?: number
  error?: string
}

export interface ExecutionDay {
  date: string
  success: number
  failed: number
}

export interface Workflow {
  id: string
  name: string
  status: 'active' | 'inactive' | 'error'
  folder?: string
  description?: string
  lastRun: string
  nextRun?: string
  executionCount: number
  successCount?: number
  errorCount?: number
  averageExecutionTime?: number
  errorRate?: number
  tags?: string[]
  nodes?: WorkflowNode[]
  connections?: WorkflowConnection[]
  executionHistory?: WorkflowExecution[]
  createdAt?: string
  updatedAt?: string
}

export interface Folder {
  id: string
  name: string
  color?: string
  workflowCount: number
}

export interface ApiCredentials {
  apiUrl: string
  apiKey: string
}

export interface Workspace {
  id: string
  name: string
  slug: string
  plan: 'free' | 'pro' | 'enterprise'
  n8nUrl?: string
  n8nApiKey?: string
  color?: string
}
