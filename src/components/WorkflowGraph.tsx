import React, { useCallback, useMemo } from 'react'
import ReactFlow, {
  Node,
  Edge,
  Background,
  Controls,
  BackgroundVariant,
  useNodesState,
  useEdgesState,
  NodeProps,
  Handle,
  Position,
  MarkerType,
} from 'reactflow'
import 'reactflow/dist/style.css'
import { Workflow, WorkflowNode } from '../types/workflow'
import {
  Cpu, Globe, Mail, Database, Webhook, Code2,
  GitBranch, Clock, Zap,
} from 'lucide-react'

/* ── Icon map ───────────────────────────────────────── */
const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  webhook: Webhook, http: Globe, email: Mail,
  database: Database, code: Code2, function: Code2,
  if: GitBranch, switch: GitBranch, schedule: Clock,
  trigger: Zap, default: Cpu,
}
const COLORS: Record<string, string> = {
  webhook: '#00d4ff', trigger: '#00d4ff', http: '#7c3aed',
  email: '#10b981', database: '#f59e0b', code: '#f97316',
  function: '#f97316', if: '#ec4899', switch: '#ec4899',
  schedule: '#8b5cf6', default: '#00d4ff',
}

/* ── Custom Node ────────────────────────────────────── */
function CyberNode({ data }: NodeProps) {
  const { node, selected } = data as { node: WorkflowNode; selected: boolean }
  const typeKey = node.type?.toLowerCase() ?? 'default'
  const Icon = ICONS[typeKey] ?? ICONS.default
  const color = COLORS[typeKey] ?? COLORS.default

  return (
    <div
      style={{
        background: selected ? `${color}15` : '#0f0f1a',
        border: `1px solid ${selected ? color : '#1a1a2e'}`,
        borderRadius: 12,
        padding: '10px 14px',
        minWidth: 140,
        boxShadow: selected ? `0 0 20px ${color}44` : `0 2px 8px rgba(0,0,0,0.4)`,
        transition: 'all 0.2s ease',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <Handle
        type="target"
        position={Position.Left}
        style={{ background: color, border: 'none', width: 8, height: 8 }}
      />

      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <div
          style={{
            width: 28, height: 28, borderRadius: 8,
            background: `${color}1a`, border: `1px solid ${color}33`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <Icon className="w-3.5 h-3.5" style={{ color } as React.CSSProperties} />
        </div>
        <div>
          <p style={{ color: '#e2e8f0', fontSize: 11, fontFamily: 'Space Mono, monospace', lineHeight: 1.2, margin: 0 }}>
            {node.name}
          </p>
          <p style={{ color: '#4b5563', fontSize: 10, margin: 0, marginTop: 2, textTransform: 'capitalize' }}>
            {node.type}
          </p>
        </div>
      </div>

      {/* Bottom glow line */}
      <div
        style={{
          position: 'absolute', bottom: 0, left: 0, right: 0, height: 1,
          background: `linear-gradient(to right, transparent, ${color}44, transparent)`,
        }}
      />

      <Handle
        type="source"
        position={Position.Right}
        style={{ background: color, border: 'none', width: 8, height: 8 }}
      />
    </div>
  )
}

const nodeTypes = { cyberNode: CyberNode }

/* ── WorkflowGraph ──────────────────────────────────── */
interface WorkflowGraphProps {
  workflow: Workflow
}

function buildLayout(nodes: WorkflowNode[]) {
  // If positions are already set in the data, use them.
  // Ensure they're spaced reasonably for the viewport.
  return nodes.map((n) => ({
    ...n,
    position: {
      x: n.position?.x ?? 50,
      y: n.position?.y ?? 150,
    },
  }))
}

const WorkflowGraph: React.FC<WorkflowGraphProps> = ({ workflow }) => {
  const wfNodes = useMemo(() => buildLayout(workflow.nodes ?? []), [workflow.nodes])
  const wfConnections = workflow.connections ?? []

  const initialNodes: Node[] = useMemo(
    () =>
      wfNodes.map((n) => ({
        id: n.id,
        type: 'cyberNode',
        position: n.position,
        data: { node: n, selected: false },
      })),
    [wfNodes]
  )

  const initialEdges: Edge[] = useMemo(
    () =>
      wfConnections.map((c, i) => ({
        id: `e-${i}`,
        source: c.source,
        target: c.target,
        animated: true,
        style: { stroke: '#00d4ff', strokeWidth: 1.5 },
        markerEnd: { type: MarkerType.ArrowClosed, color: '#00d4ff' },
      })),
    [wfConnections]
  )

  const [nodes, , onNodesChange] = useNodesState(initialNodes)
  const [edges, , onEdgesChange] = useEdgesState(initialEdges)

  const onConnect = useCallback(() => {}, [])

  if (!workflow.nodes?.length) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center">
        <div className="w-16 h-16 rounded-2xl bg-cyber-glow border border-cyber-border flex items-center justify-center mb-4">
          <Cpu className="w-8 h-8 text-cyber-primary opacity-40" />
        </div>
        <p className="text-muted-foreground text-sm font-mono">No node graph available</p>
        <p className="text-muted-foreground text-xs mt-1 opacity-60">
          Connect to n8n API to load live workflow graph
        </p>
      </div>
    )
  }

  return (
    <ReactFlow
      nodes={nodes}
      edges={edges}
      onNodesChange={onNodesChange}
      onEdgesChange={onEdgesChange}
      onConnect={onConnect}
      nodeTypes={nodeTypes}
      fitView
      fitViewOptions={{ padding: 0.3 }}
      attributionPosition="bottom-right"
      proOptions={{ hideAttribution: true }}
    >
      <Background
        variant={BackgroundVariant.Dots}
        gap={24}
        size={1}
        color="#1a1a2e"
      />
      <Controls
        style={{
          background: '#0f0f1a',
          border: '1px solid #1a1a2e',
          borderRadius: 8,
        }}
      />
    </ReactFlow>
  )
}

export default WorkflowGraph
