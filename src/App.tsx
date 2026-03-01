import React, { useState, useMemo } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Zap, Settings, RefreshCw, LayoutGrid, List,
  Search, AlertTriangle, Wifi, WifiOff,
} from 'lucide-react'
import { WorkspaceProvider, useWorkspace } from './context/WorkspaceContext'
import { useN8nWorkflows } from './hooks/useN8nWorkflows'
import { mockFolders } from './data/mockData'
import WorkflowList from './components/WorkflowList'
import WorkflowListView from './components/WorkflowListView'
import WorkflowDetails from './components/WorkflowDetails'
import FolderList from './components/FolderList'
import ApiCredentialsDialog from './components/ApiCredentialsDialog'
import WorkspaceSelector from './components/WorkspaceSelector'
import { cn } from './lib/utils'

/* ── Inner App (inside WorkspaceProvider) ──────────── */
function Dashboard() {
  const { credentials, setCredentials } = useWorkspace()

  const { workflows, loading, error, refetch, usingMockData } = useN8nWorkflows({
    apiUrl: credentials.apiUrl,
    apiKey: credentials.apiKey,
  })

  const [selectedWorkflowId, setSelectedWorkflowId] = useState<string | null>(null)
  const [selectedFolder, setSelectedFolder] = useState('all')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [searchQuery, setSearchQuery] = useState('')
  const [credDialogOpen, setCredDialogOpen] = useState(false)

  const selectedWorkflow = useMemo(
    () => workflows.find((w) => w.id === selectedWorkflowId) ?? null,
    [workflows, selectedWorkflowId]
  )

  const filteredWorkflows = useMemo(() => {
    let result = workflows
    if (selectedFolder !== 'all') {
      result = result.filter((w) => w.folder === selectedFolder)
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      result = result.filter(
        (w) =>
          w.name.toLowerCase().includes(q) ||
          w.description?.toLowerCase().includes(q) ||
          w.tags?.some((t) => t.toLowerCase().includes(q))
      )
    }
    return result
  }, [workflows, selectedFolder, searchQuery])

  const stats = useMemo(() => ({
    total: workflows.length,
    active: workflows.filter((w) => w.status === 'active').length,
    error: workflows.filter((w) => w.status === 'error').length,
    totalRuns: workflows.reduce((s, w) => s + w.executionCount, 0),
  }), [workflows])

  return (
    <div className="min-h-screen bg-cyber-bg grid-overlay flex flex-col">
      {/* ── Top Header ────────────────────────────────── */}
      <header className="flex-shrink-0 border-b border-cyber-border bg-cyber-bg/80 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-screen-2xl mx-auto px-6 py-3 flex items-center gap-4">
          {/* VANGUARD Logo */}
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 bg-gradient-to-r from-cyber-primary to-cyber-secondary rounded-2xl flex items-center justify-center shadow-2xl shadow-cyber-glow animate-pulse-glow flex-shrink-0">
              <Zap className="w-5 h-5 text-white drop-shadow-lg" />
            </div>
            <div>
              <h1 className="text-xl font-black bg-gradient-to-r from-cyber-primary via-white to-cyber-secondary bg-clip-text text-transparent leading-none tracking-wider">
                VANGUARD
              </h1>
              <p className="text-cyber-primary text-xs font-mono opacity-70 leading-none mt-0.5">
                AI Workflow Monitoring
              </p>
            </div>
          </div>

          <div className="flex-1" />

          {/* Workspace selector */}
          <WorkspaceSelector />

          {/* Connection status */}
          <div className="flex items-center gap-1.5 text-xs font-mono">
            {usingMockData ? (
              <span className="flex items-center gap-1 text-amber-400">
                <WifiOff className="w-3 h-3" />
                Demo
              </span>
            ) : (
              <span className="flex items-center gap-1 text-cyber-primary">
                <Wifi className="w-3 h-3" />
                Live
              </span>
            )}
          </div>

          {/* Actions */}
          <button
            onClick={refetch}
            className="p-2 rounded-lg border border-cyber-border hover:border-cyber-primary/40 hover:bg-cyber-glow transition-all duration-200 text-muted-foreground hover:text-cyber-primary"
            title="Refresh"
          >
            <RefreshCw className={cn('w-4 h-4', loading && 'animate-spin')} />
          </button>

          <button
            onClick={() => setCredDialogOpen(true)}
            className="p-2 rounded-lg border border-cyber-border hover:border-cyber-primary/40 hover:bg-cyber-glow transition-all duration-200 text-muted-foreground hover:text-cyber-primary"
            title="n8n Settings"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* ── Body ──────────────────────────────────────── */}
      <div className="flex flex-1 max-w-screen-2xl mx-auto w-full px-6 py-6 gap-6">
        {/* ── Sidebar ──────────────────── */}
        {!selectedWorkflow && (
          <aside className="w-56 flex-shrink-0 flex flex-col gap-6">
            {/* Navigation */}
            <div>
              <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-2 px-1">
                Folders
              </p>
              <FolderList
                folders={mockFolders}
                selectedFolder={selectedFolder}
                onSelectFolder={(id) => {
                  setSelectedFolder(id)
                  setSelectedWorkflowId(null)
                }}
              />
            </div>

            {/* Stats sidebar */}
            <div className="cyber-divider" />
            <div className="space-y-2">
              <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-2 px-1">
                Overview
              </p>
              {[
                { label: 'Total', value: stats.total, color: '#4b5563' },
                { label: 'Active', value: stats.active, color: '#00d4ff' },
                { label: 'Error', value: stats.error, color: '#ef4444' },
                { label: 'Total Runs', value: stats.totalRuns.toLocaleString(), color: '#7c3aed' },
              ].map((s) => (
                <div
                  key={s.label}
                  className="flex items-center justify-between px-3 py-2 rounded-lg bg-cyber-dark border border-cyber-border"
                >
                  <span className="text-xs text-muted-foreground">{s.label}</span>
                  <span className="text-xs font-mono font-bold" style={{ color: s.color }}>
                    {s.value}
                  </span>
                </div>
              ))}
            </div>
          </aside>
        )}

        {/* ── Main Content ──────────────── */}
        <main className="flex-1 min-w-0 flex flex-col">
          <AnimatePresence mode="wait">
            {selectedWorkflow ? (
              /* Detail View */
              <WorkflowDetails
                key="detail"
                workflow={selectedWorkflow}
                onBack={() => setSelectedWorkflowId(null)}
              />
            ) : (
              /* List View */
              <motion.div
                key="list"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col gap-4"
              >
                {/* Page header */}
                <div className="flex items-center gap-4 flex-wrap">
                  <div>
                    <h2 className="text-xl font-bold text-foreground">
                      {selectedFolder === 'all'
                        ? 'All Workflows'
                        : mockFolders.find((f) => f.id === selectedFolder)?.name ?? 'Workflows'}
                    </h2>
                    <p className="text-xs text-muted-foreground font-mono mt-0.5">
                      {filteredWorkflows.length} workflow{filteredWorkflows.length !== 1 ? 's' : ''}
                      {usingMockData && (
                        <span className="ml-2 text-amber-400">· demo data</span>
                      )}
                    </p>
                  </div>

                  <div className="flex-1" />

                  {/* Search */}
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="Search workflows…"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-9 pr-4 h-9 w-56 rounded-lg border border-cyber-border bg-transparent text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-cyber-primary focus:border-cyber-primary transition-colors"
                    />
                  </div>

                  {/* View toggle */}
                  <div className="flex items-center border border-cyber-border rounded-lg overflow-hidden">
                    <button
                      onClick={() => setViewMode('grid')}
                      className={cn(
                        'p-2 transition-colors',
                        viewMode === 'grid'
                          ? 'bg-cyber-glow text-cyber-primary'
                          : 'text-muted-foreground hover:text-foreground'
                      )}
                      title="Grid view"
                    >
                      <LayoutGrid className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setViewMode('list')}
                      className={cn(
                        'p-2 transition-colors border-l border-cyber-border',
                        viewMode === 'list'
                          ? 'bg-cyber-glow text-cyber-primary'
                          : 'text-muted-foreground hover:text-foreground'
                      )}
                      title="List view"
                    >
                      <List className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Error banner */}
                {error && (
                  <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono">
                    <AlertTriangle className="w-3.5 h-3.5 flex-shrink-0" />
                    <span>n8n API unavailable — showing demo data. ({error})</span>
                  </div>
                )}

                {/* Loading skeleton */}
                {loading && (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {Array.from({ length: 6 }).map((_, i) => (
                      <div
                        key={i}
                        className="h-48 rounded-xl border border-cyber-border bg-cyber-card animate-pulse"
                      />
                    ))}
                  </div>
                )}

                {/* Workflow grid / list */}
                {!loading && (
                  viewMode === 'grid' ? (
                    <WorkflowList
                      workflows={filteredWorkflows}
                      folders={mockFolders}
                      onViewDetails={setSelectedWorkflowId}
                    />
                  ) : (
                    <WorkflowListView
                      workflows={filteredWorkflows}
                      folders={mockFolders}
                      onViewDetails={setSelectedWorkflowId}
                    />
                  )
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>

      {/* ── Footer ────────────────────────────────────── */}
      <footer className="flex-shrink-0 border-t border-cyber-border py-3 px-6">
        <div className="max-w-screen-2xl mx-auto flex items-center justify-between text-xs font-mono text-muted-foreground">
          <span>
            VANGUARD MONITORING <span className="text-cyber-primary">v1.0.0</span>
          </span>
          <span>
            Powered by{' '}
            <a
              href="https://n8n.io"
              target="_blank"
              rel="noreferrer"
              className="text-cyber-secondary hover:text-cyber-primary transition-colors"
            >
              n8n
            </a>
          </span>
        </div>
      </footer>

      {/* ── Credentials Dialog ─────────────────────── */}
      <ApiCredentialsDialog
        open={credDialogOpen}
        onClose={() => setCredDialogOpen(false)}
        credentials={credentials}
        onSave={setCredentials}
      />
    </div>
  )
}

/* ── Root with Provider ────────────────────────────── */
export default function App() {
  return (
    <WorkspaceProvider>
      <Dashboard />
    </WorkspaceProvider>
  )
}
