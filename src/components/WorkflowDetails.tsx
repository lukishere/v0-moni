import React from 'react'
import { motion } from 'framer-motion'
import {
  ArrowLeft, Play, ExternalLink, CheckCircle, AlertCircle,
  PauseCircle, GitBranch, Calendar,
} from 'lucide-react'
import { Workflow } from '../types/workflow'
import WorkflowGraph from './WorkflowGraph'
import AnalyticsPanel from './AnalyticsPanel'
import { formatDate } from '../lib/utils'

interface WorkflowDetailsProps {
  workflow: Workflow
  onBack: () => void
}

const STATUS_CONFIG = {
  active: { color: '#00d4ff', bg: '#00d4ff1a', icon: CheckCircle, label: 'Active' },
  error: { color: '#ef4444', bg: '#ef44441a', icon: AlertCircle, label: 'Error' },
  inactive: { color: '#4b5563', bg: '#4b55631a', icon: PauseCircle, label: 'Inactive' },
}

const WorkflowDetails: React.FC<WorkflowDetailsProps> = ({ workflow, onBack }) => {
  const cfg = STATUS_CONFIG[workflow.status] ?? STATUS_CONFIG.inactive
  const StatusIcon = cfg.icon

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.25 }}
      className="flex flex-col h-full"
    >
      {/* ── Detail Header ─────────────────────────────── */}
      <div className="flex items-center gap-4 mb-4 flex-shrink-0">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 text-muted-foreground hover:text-cyber-primary transition-colors text-sm font-mono group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
          Back
        </button>

        <div className="cyber-divider flex-1" />

        <div className="flex items-center gap-3">
          {/* Status badge */}
          <div
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono"
            style={{ background: cfg.bg, border: `1px solid ${cfg.color}33`, color: cfg.color }}
          >
            {workflow.status === 'active' ? (
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: cfg.color }} />
            ) : (
              <StatusIcon className="w-3 h-3" />
            )}
            {cfg.label}
          </div>

          {/* Run button */}
          <button
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono transition-all duration-200"
            style={{
              background: '#00d4ff0d',
              border: '1px solid #00d4ff33',
              color: '#00d4ff',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#00d4ff1a'
              e.currentTarget.style.boxShadow = '0 0 12px #00d4ff33'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = '#00d4ff0d'
              e.currentTarget.style.boxShadow = 'none'
            }}
          >
            <Play className="w-3 h-3" />
            Execute
          </button>

          <a
            href="#"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono text-muted-foreground hover:text-cyber-secondary border border-cyber-border hover:border-cyber-secondary/30 transition-all duration-200"
          >
            <ExternalLink className="w-3 h-3" />
            n8n
          </a>
        </div>
      </div>

      {/* Workflow name + meta */}
      <div className="mb-4 flex-shrink-0">
        <h2 className="text-xl font-bold text-foreground mb-1">{workflow.name}</h2>
        <div className="flex items-center gap-4 text-xs text-muted-foreground font-mono">
          {workflow.nodes && (
            <span className="flex items-center gap-1">
              <GitBranch className="w-3 h-3 text-cyber-primary" />
              {workflow.nodes.length} nodes
            </span>
          )}
          {workflow.createdAt && (
            <span className="flex items-center gap-1">
              <Calendar className="w-3 h-3 text-cyber-secondary" />
              Created {formatDate(workflow.createdAt)}
            </span>
          )}
        </div>
        {workflow.description && (
          <p className="text-sm text-muted-foreground mt-2 max-w-2xl">{workflow.description}</p>
        )}
      </div>

      {/* ── Main Layout: Graph (2/3) + Analytics (1/3) ── */}
      <div className="flex gap-4 flex-1 min-h-0">
        {/* Graph panel (2/3) */}
        <div
          className="flex-1 rounded-xl border border-cyber-border overflow-hidden relative"
          style={{ minHeight: 400 }}
        >
          {/* Graph header */}
          <div className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between px-4 py-2 bg-cyber-dark/80 backdrop-blur-sm border-b border-cyber-border">
            <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider">
              Workflow Graph
            </p>
            <div className="flex items-center gap-4 text-xs font-mono text-muted-foreground">
              <span className="flex items-center gap-1">
                <span className="w-2 h-px bg-cyber-primary inline-block" />
                Edge
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-sm bg-cyber-card border border-cyber-primary/30 inline-block" />
                Node
              </span>
            </div>
          </div>

          <div className="pt-8 h-full">
            <WorkflowGraph workflow={workflow} />
          </div>
        </div>

        {/* Analytics panel (1/3) */}
        <div
          className="w-72 flex-shrink-0 rounded-xl border border-cyber-border overflow-hidden"
          style={{ minHeight: 400 }}
        >
          <div className="px-4 py-2 bg-cyber-dark border-b border-cyber-border">
            <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider">
              Analytics
            </p>
          </div>
          <div className="p-3 h-full overflow-y-auto">
            <AnalyticsPanel workflow={workflow} />
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default WorkflowDetails
