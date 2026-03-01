import React from 'react'
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts'
import { TrendingUp, TrendingDown, CheckCircle, XCircle, Clock, Zap } from 'lucide-react'
import { Workflow } from '../types/workflow'
import { mockExecutionHistory } from '../data/mockData'
import { formatDuration } from '../lib/utils'

/* ── Custom Tooltip ─────────────────────────────────── */
function CyberTooltip({ active, payload, label }: {
  active?: boolean
  payload?: Array<{ name: string; value: number; color: string }>
  label?: string
}) {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-cyber-card border border-cyber-border rounded-lg px-3 py-2 shadow-xl">
      <p className="text-xs text-muted-foreground font-mono mb-1">{label}</p>
      {payload.map((p) => (
        <p key={p.name} className="text-xs font-mono" style={{ color: p.color }}>
          {p.name}: <span className="font-bold">{p.value}</span>
        </p>
      ))}
    </div>
  )
}

/* ── Stat Card ──────────────────────────────────────── */
function StatCard({
  label, value, sub, icon: Icon, trend, color,
}: {
  label: string
  value: string | number
  sub?: string
  icon: React.ComponentType<{ className?: string }>
  trend?: 'up' | 'down' | 'neutral'
  color?: string
}) {
  const TrendIcon = trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : null
  const trendColor = trend === 'up' ? '#10b981' : trend === 'down' ? '#ef4444' : '#4b5563'

  return (
    <div className="bg-cyber-dark border border-cyber-border rounded-xl p-3">
      <div className="flex items-start justify-between mb-2">
        <div
          className="w-7 h-7 rounded-lg flex items-center justify-center"
          style={{ background: `${color ?? '#00d4ff'}1a`, border: `1px solid ${color ?? '#00d4ff'}33` }}
        >
          <Icon className="w-3.5 h-3.5" style={{ color: color ?? '#00d4ff' } as React.CSSProperties} />
        </div>
        {TrendIcon && (
          <TrendIcon className="w-3.5 h-3.5" style={{ color: trendColor } as React.CSSProperties} />
        )}
      </div>
      <p className="text-lg font-bold font-mono text-white leading-none">{value}</p>
      <p className="text-xs text-muted-foreground mt-0.5">{label}</p>
      {sub && <p className="text-xs font-mono mt-1" style={{ color: color ?? '#00d4ff' }}>{sub}</p>}
    </div>
  )
}

/* ── AnalyticsPanel ─────────────────────────────────── */
interface AnalyticsPanelProps {
  workflow: Workflow
}

const AnalyticsPanel: React.FC<AnalyticsPanelProps> = ({ workflow }) => {
  const history = mockExecutionHistory[workflow.id] ?? []

  const totalSuccess = history.reduce((s, d) => s + d.success, 0)
  const totalFailed = history.reduce((s, d) => s + d.failed, 0)
  const totalRuns = totalSuccess + totalFailed
  const successRate = totalRuns > 0 ? ((totalSuccess / totalRuns) * 100).toFixed(1) : '0'

  const chartData = history.map((d) => ({
    date: d.date.slice(5),     // "MM-DD"
    Success: d.success,
    Failed: d.failed,
  }))

  return (
    <div className="flex flex-col h-full gap-4 overflow-y-auto p-1">
      {/* Stats grid */}
      <div className="grid grid-cols-2 gap-2">
        <StatCard
          label="Total Runs"
          value={workflow.executionCount.toLocaleString()}
          icon={Zap}
          color="#00d4ff"
          trend="up"
        />
        <StatCard
          label="Success Rate"
          value={`${successRate}%`}
          icon={CheckCircle}
          color="#10b981"
          trend={parseFloat(successRate) >= 95 ? 'up' : 'down'}
        />
        <StatCard
          label="Avg Duration"
          value={workflow.averageExecutionTime ? formatDuration(workflow.averageExecutionTime) : 'N/A'}
          icon={Clock}
          color="#7c3aed"
        />
        <StatCard
          label="Error Rate"
          value={`${workflow.errorRate?.toFixed(2) ?? '0'}%`}
          icon={XCircle}
          color="#ef4444"
          trend={workflow.errorRate && workflow.errorRate > 5 ? 'down' : 'neutral'}
        />
      </div>

      {/* Area chart – executions over time */}
      <div className="bg-cyber-dark border border-cyber-border rounded-xl p-3">
        <p className="text-xs font-mono text-muted-foreground mb-3 uppercase tracking-wider">
          Executions — 7 days
        </p>
        <ResponsiveContainer width="100%" height={120}>
          <AreaChart data={chartData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorSuccess" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00d4ff" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#00d4ff" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorFailed" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ef4444" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1a1a2e" />
            <XAxis dataKey="date" tick={{ fontSize: 9, fill: '#4b5563', fontFamily: 'Space Mono' }} />
            <YAxis tick={{ fontSize: 9, fill: '#4b5563' }} />
            <Tooltip content={<CyberTooltip />} />
            <Area type="monotone" dataKey="Success" stroke="#00d4ff" strokeWidth={1.5} fill="url(#colorSuccess)" />
            <Area type="monotone" dataKey="Failed" stroke="#ef4444" strokeWidth={1.5} fill="url(#colorFailed)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Bar chart – daily breakdown */}
      <div className="bg-cyber-dark border border-cyber-border rounded-xl p-3">
        <p className="text-xs font-mono text-muted-foreground mb-3 uppercase tracking-wider">
          Daily Breakdown
        </p>
        <ResponsiveContainer width="100%" height={110}>
          <BarChart data={chartData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1a1a2e" />
            <XAxis dataKey="date" tick={{ fontSize: 9, fill: '#4b5563', fontFamily: 'Space Mono' }} />
            <YAxis tick={{ fontSize: 9, fill: '#4b5563' }} />
            <Tooltip content={<CyberTooltip />} />
            <Legend
              wrapperStyle={{ fontSize: 10, fontFamily: 'Space Mono', color: '#4b5563', paddingTop: 4 }}
            />
            <Bar dataKey="Success" fill="#00d4ff" fillOpacity={0.7} radius={[2, 2, 0, 0]} />
            <Bar dataKey="Failed" fill="#ef4444" fillOpacity={0.7} radius={[2, 2, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Tags */}
      {workflow.tags && workflow.tags.length > 0 && (
        <div className="bg-cyber-dark border border-cyber-border rounded-xl p-3">
          <p className="text-xs font-mono text-muted-foreground mb-2 uppercase tracking-wider">Tags</p>
          <div className="flex flex-wrap gap-1.5">
            {workflow.tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 rounded-full text-xs font-mono"
                style={{ background: '#00d4ff0d', border: '1px solid #00d4ff22', color: '#00d4ff' }}
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default AnalyticsPanel
