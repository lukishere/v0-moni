import React from 'react'
import { motion } from 'framer-motion'
import { Eye, Play, Clock, AlertCircle, CheckCircle, PauseCircle, Zap } from 'lucide-react'
import { Workflow, Folder } from '../types/workflow'
import { formatRelativeTime, formatDuration } from '../lib/utils'

interface WorkflowCardProps {
  workflow: Workflow
  folders: Folder[]
  onViewDetails: (id: string) => void
}

const STATUS_CONFIG = {
  active: {
    color: '#00d4ff',
    bg: '#00d4ff1a',
    border: '#00d4ff33',
    icon: CheckCircle,
    label: 'Active',
  },
  error: {
    color: '#ef4444',
    bg: '#ef44441a',
    border: '#ef444433',
    icon: AlertCircle,
    label: 'Error',
  },
  inactive: {
    color: '#4b5563',
    bg: '#4b55631a',
    border: '#4b556333',
    icon: PauseCircle,
    label: 'Inactive',
  },
}

const WorkflowCard: React.FC<WorkflowCardProps> = ({ workflow, folders, onViewDetails }) => {
  const folder = folders.find((f) => f.id === workflow.folder)
  const cfg = STATUS_CONFIG[workflow.status] ?? STATUS_CONFIG.inactive
  const StatusIcon = cfg.icon

  const successRate =
    workflow.executionCount > 0
      ? (((workflow.executionCount - (workflow.errorCount ?? 0)) / workflow.executionCount) * 100).toFixed(0)
      : null

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2 }}
      className="relative rounded-xl border border-cyber-border bg-cyber-card overflow-hidden cursor-pointer group"
      style={{ transition: 'border-color 0.3s, box-shadow 0.3s' }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = cfg.color + '44'
        e.currentTarget.style.boxShadow = `0 0 20px ${cfg.color}1a`
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = '#1a1a2e'
        e.currentTarget.style.boxShadow = 'none'
      }}
    >
      {/* Top accent bar */}
      <div className="h-0.5 w-full" style={{ background: `linear-gradient(to right, transparent, ${cfg.color}, transparent)` }} />

      <div className="p-4">
        {/* Header */}
        <div className="flex items-start justify-between gap-2 mb-3">
          <h3 className="font-semibold text-sm leading-snug text-foreground line-clamp-2 flex-1">
            {workflow.name}
          </h3>
          <div
            className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs flex-shrink-0"
            style={{ background: cfg.bg, border: `1px solid ${cfg.border}`, color: cfg.color }}
          >
            {workflow.status === 'active' && (
              <span
                className="w-1.5 h-1.5 rounded-full animate-pulse"
                style={{ backgroundColor: cfg.color }}
              />
            )}
            {workflow.status !== 'active' && <StatusIcon className="w-3 h-3" />}
            <span className="font-mono">{cfg.label}</span>
          </div>
        </div>

        {/* Folder tag */}
        {folder && folder.id !== 'all' && (
          <div className="mb-2">
            <span
              className="text-xs font-mono px-2 py-0.5 rounded-full"
              style={{
                background: `${folder.color ?? '#4b5563'}1a`,
                border: `1px solid ${folder.color ?? '#4b5563'}33`,
                color: folder.color ?? '#4b5563',
              }}
            >
              {folder.name}
            </span>
          </div>
        )}

        {/* Description */}
        <p className="text-xs text-muted-foreground line-clamp-2 mb-4 min-h-[2.5rem]">
          {workflow.description ?? 'No description provided'}
        </p>

        {/* Metrics row */}
        <div className="grid grid-cols-3 gap-2 mb-4">
          <div className="text-center">
            <p className="text-sm font-bold font-mono text-white">
              {workflow.executionCount.toLocaleString()}
            </p>
            <p className="text-xs text-muted-foreground">runs</p>
          </div>
          <div className="text-center">
            <p
              className="text-sm font-bold font-mono"
              style={{ color: successRate && parseInt(successRate) >= 95 ? '#10b981' : '#f59e0b' }}
            >
              {successRate ? `${successRate}%` : '—'}
            </p>
            <p className="text-xs text-muted-foreground">success</p>
          </div>
          <div className="text-center">
            <p className="text-sm font-bold font-mono text-white">
              {workflow.averageExecutionTime ? formatDuration(workflow.averageExecutionTime) : '—'}
            </p>
            <p className="text-xs text-muted-foreground">avg</p>
          </div>
        </div>

        {/* Last run */}
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-4">
          <Clock className="w-3 h-3" />
          <span>Last run: {formatRelativeTime(workflow.lastRun)}</span>
        </div>

        {/* CTA */}
        <button
          onClick={() => onViewDetails(workflow.id)}
          className="w-full flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-mono transition-all duration-200"
          style={{
            background: `${cfg.color}0d`,
            border: `1px solid ${cfg.color}33`,
            color: cfg.color,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = `${cfg.color}1a`
            e.currentTarget.style.boxShadow = `0 0 12px ${cfg.color}33`
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = `${cfg.color}0d`
            e.currentTarget.style.boxShadow = 'none'
          }}
        >
          <Eye className="w-3.5 h-3.5" />
          View Details
        </button>
      </div>

      {/* Nodes count badge */}
      {workflow.nodes && workflow.nodes.length > 0 && (
        <div className="absolute top-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <span
            className="text-[9px] font-mono px-1.5 py-0.5 rounded-full flex items-center gap-1"
            style={{ background: '#00d4ff1a', border: '1px solid #00d4ff22', color: '#00d4ff' }}
          >
            <Zap className="w-2 h-2" />
            {workflow.nodes.length} nodes
          </span>
        </div>
      )}
    </motion.div>
  )
}

export default WorkflowCard
