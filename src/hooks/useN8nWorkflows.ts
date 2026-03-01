import { useState, useEffect, useCallback } from 'react'
import { Workflow } from '../types/workflow'
import { mockWorkflows } from '../data/mockData'

interface UseN8nWorkflowsOptions {
  apiUrl?: string
  apiKey?: string
}

interface UseN8nWorkflowsReturn {
  workflows: Workflow[]
  loading: boolean
  error: string | null
  refetch: () => void
  usingMockData: boolean
}

function mapN8nWorkflow(raw: Record<string, unknown>): Workflow {
  return {
    id: String(raw.id),
    name: String(raw.name),
    status: raw.active ? 'active' : 'inactive',
    description: (raw.settings as Record<string, unknown>)?.description as string | undefined,
    lastRun: String((raw.updatedAt as string) ?? new Date().toISOString()),
    executionCount: 0,
    tags: (raw.tags as Array<{ name: string }> | undefined)?.map((t) => t.name) ?? [],
    nodes: ((raw.nodes as Array<Record<string, unknown>>) ?? []).map((n, i) => ({
      id: String(n.id ?? `node-${i}`),
      name: String(n.name ?? 'Node'),
      type: String((n.type as string)?.split('.')?.pop() ?? 'default'),
      position: (n.position as { x: number; y: number }) ?? { x: i * 200, y: 150 },
      parameters: n.parameters as Record<string, unknown>,
    })),
    connections: [],
  }
}

export function useN8nWorkflows({ apiUrl, apiKey }: UseN8nWorkflowsOptions): UseN8nWorkflowsReturn {
  const [workflows, setWorkflows] = useState<Workflow[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [usingMockData, setUsingMockData] = useState(false)

  const fetchWorkflows = useCallback(async () => {
    setLoading(true)
    setError(null)

    if (!apiUrl || !apiKey) {
      setWorkflows(mockWorkflows)
      setUsingMockData(true)
      setLoading(false)
      return
    }

    try {
      const res = await fetch(`${apiUrl}/api/v1/workflows`, {
        headers: {
          'X-N8N-API-KEY': apiKey,
          'Content-Type': 'application/json',
        },
      })

      if (!res.ok) throw new Error(`n8n API error: ${res.status} ${res.statusText}`)

      const json = await res.json() as { data?: Array<Record<string, unknown>>; [k: string]: unknown }
      const rawList = json.data ?? (Array.isArray(json) ? json as Array<Record<string, unknown>> : [])
      setWorkflows(rawList.map(mapN8nWorkflow))
      setUsingMockData(false)
    } catch (err) {
      console.warn('[VANGUARD] Could not reach n8n API – falling back to mock data:', err)
      setWorkflows(mockWorkflows)
      setUsingMockData(true)
      setError(err instanceof Error ? err.message : 'Unknown error')
    } finally {
      setLoading(false)
    }
  }, [apiUrl, apiKey])

  useEffect(() => {
    fetchWorkflows()
  }, [fetchWorkflows])

  return { workflows, loading, error, refetch: fetchWorkflows, usingMockData }
}
