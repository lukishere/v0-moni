import React from 'react'
import { motion } from 'framer-motion'
import { WorkflowNode } from '../types/workflow'
import {
  Cpu, Globe, Mail, Database, Webhook, Code2,
  GitBranch, Clock, Zap, Filter, Send,
} from 'lucide-react'

const NODE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  webhook: Webhook,
  http: Globe,
  email: Mail,
  database: Database,
  code: Code2,
  function: Code2,
  if: GitBranch,
  switch: GitBranch,
  schedule: Clock,
  filter: Filter,
  send: Send,
  trigger: Zap,
  default: Cpu,
}

const NODE_COLORS: Record<string, string> = {
  webhook: '#00d4ff',
  trigger: '#00d4ff',
  http: '#7c3aed',
  email: '#10b981',
  database: '#f59e0b',
  code: '#f97316',
  function: '#f97316',
  if: '#ec4899',
  switch: '#ec4899',
  schedule: '#8b5cf6',
  filter: '#14b8a6',
  default: '#00d4ff',
}

const STATUS_COLORS = {
  success: '#10b981',
  error: '#ef4444',
  running: '#f59e0b',
  idle: '#374151',
}

interface NodeCardProps {
  node: WorkflowNode
  status?: 'success' | 'error' | 'running' | 'idle'
  selected?: boolean
  onClick?: () => void
}

const NodeCard: React.FC<NodeCardProps> = ({ node, status = 'idle', selected = false, onClick }) => {
  const typeKey = node.type?.toLowerCase() ?? 'default'
  const Icon = NODE_ICONS[typeKey] ?? NODE_ICONS.default
  const color = NODE_COLORS[typeKey] ?? NODE_COLORS.default
  const statusColor = STATUS_COLORS[status]

  return (
    <motion.div
      whileHover={{ scale: 1.04, y: -2 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className="relative cursor-pointer rounded-xl p-3 border transition-all duration-300"
      style={{
        background: selected ? `${color}0d` : '#0f0f1a',
        borderColor: selected ? color : '#1a1a2e',
        boxShadow: selected ? `0 0 20px ${color}33, 0 0 40px ${color}1a` : 'none',
        minWidth: '140px',
        maxWidth: '165px',
      }}
    >
      {/* Status dot */}
      <span
        className="absolute top-2 right-2 w-2 h-2 rounded-full"
        style={{ backgroundColor: statusColor, boxShadow: `0 0 6px ${statusColor}` }}
      />

      {/* Icon */}
      <div
        className="w-8 h-8 rounded-lg flex items-center justify-center mb-2"
        style={{ background: `${color}1a`, border: `1px solid ${color}33` }}
      >
        <Icon className="w-4 h-4" style={{ color } as React.CSSProperties} />
      </div>

      {/* Labels */}
      <p className="text-xs font-mono text-white truncate leading-tight" title={node.name}>
        {node.name}
      </p>
      <p className="text-xs text-gray-500 mt-0.5 capitalize">{node.type}</p>

      {/* Bottom accent line */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px rounded-b-xl"
        style={{ background: `linear-gradient(to right, transparent, ${color}44, transparent)` }}
      />
    </motion.div>
  )
}

export default NodeCard
