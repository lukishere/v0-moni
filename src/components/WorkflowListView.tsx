import React from 'react'
import { Workflow, Folder } from '../types/workflow'
import { Eye, CheckCircle, AlertCircle, PauseCircle, Clock } from 'lucide-react'
import { formatRelativeTime, formatDuration } from '../lib/utils'
import { motion } from 'framer-motion'

interface WorkflowListViewProps {
  workflows: Workflow[]
  folders: Folder[]
  onViewDetails: (id: string) => void
}

const STATUS_ICONS = {
  active: CheckCircle,
  error: AlertCircle,
  inactive: PauseCircle,
}
const STATUS_COLORS = {
  active: '#00d4ff',
  error: '#ef4444',
  inactive: '#4b5563',
}

const WorkflowListView: React.FC<WorkflowListViewProps> = ({ workflows, folders, onViewDetails }) => {
  if (workflows.length === 0) {
    return (
      <div className="flex items-center justify-center py-16 border border-dashed border-cyber-border rounded-xl">
        <p className="text-muted-foreground font-mono text-sm">No workflows found</p>
      </div>
    )
  }

  return (
    <div className="rounded-xl border border-cyber-border overflow-hidden">
      {/* Table header */}
      <div className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr_auto] gap-4 px-4 py-2 bg-cyber-dark border-b border-cyber-border">
        {['WORKFLOW', 'STATUS', 'RUNS', 'SUCCESS', 'LAST RUN', ''].map((h) => (
          <p key={h} className="text-xs font-mono text-muted-foreground uppercase tracking-wider">
            {h}
          </p>
        ))}
      </div>

      {/* Rows */}
      {workflows.map((wf, i) => {
        const Icon = STATUS_ICONS[wf.status] ?? PauseCircle
        const color = STATUS_COLORS[wf.status] ?? '#4b5563'
        const folder = folders.find((f) => f.id === wf.folder)
        const successRate =
          wf.executionCount > 0
            ? (((wf.executionCount - (wf.errorCount ?? 0)) / wf.executionCount) * 100).toFixed(0)
            : '—'

        return (
          <motion.div
            key={wf.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: i * 0.04 }}
            className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr_auto] gap-4 px-4 py-3 border-b border-cyber-border last:border-b-0 hover:bg-cyber-glow transition-colors duration-150 group"
          >
            {/* Name + folder */}
            <div className="min-w-0">
              <p className="text-sm font-medium text-foreground truncate">{wf.name}</p>
              {folder && folder.id !== 'all' && (
                <p className="text-xs text-muted-foreground font-mono truncate">{folder.name}</p>
              )}
            </div>

            {/* Status */}
            <div className="flex items-center gap-1.5">
              {wf.status === 'active' ? (
                <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: color }} />
              ) : (
                <Icon className="w-3.5 h-3.5" style={{ color } as React.CSSProperties} />
              )}
              <span className="text-xs font-mono capitalize" style={{ color }}>
                {wf.status}
              </span>
            </div>

            {/* Runs */}
            <p className="text-sm font-mono text-foreground">{wf.executionCount.toLocaleString()}</p>

            {/* Success rate */}
            <p
              className="text-sm font-mono"
              style={{
                color:
                  typeof successRate === 'string' && parseInt(successRate) >= 95
                    ? '#10b981'
                    : '#f59e0b',
              }}
            >
              {successRate !== '—' ? `${successRate}%` : '—'}
            </p>

            {/* Last run */}
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="w-3 h-3 flex-shrink-0" />
              <span className="truncate">{formatRelativeTime(wf.lastRun)}</span>
            </div>

            {/* Action */}
            <button
              onClick={() => onViewDetails(wf.id)}
              className="opacity-0 group-hover:opacity-100 transition-opacity p-1.5 rounded-lg hover:bg-cyber-glow"
              title="View details"
            >
              <Eye className="w-3.5 h-3.5 text-cyber-primary" />
            </button>
          </motion.div>
        )
      })}
    </div>
  )
}

export default WorkflowListView
