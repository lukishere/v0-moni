import React from 'react'
import { ChevronDown, Building2, Check, Plus } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu'
import { useWorkspace } from '../context/WorkspaceContext'
import { Workspace } from '../types/workflow'

const PLAN_BADGE: Record<Workspace['plan'], { label: string; color: string }> = {
  free: { label: 'FREE', color: '#4b5563' },
  pro: { label: 'PRO', color: '#7c3aed' },
  enterprise: { label: 'ENT', color: '#00d4ff' },
}

export default function WorkspaceSelector() {
  const { workspaces, activeWorkspace, setActiveWorkspace } = useWorkspace()
  const badge = PLAN_BADGE[activeWorkspace.plan]

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-cyber-border bg-cyber-dark hover:border-cyber-primary/40 hover:bg-cyber-glow transition-all duration-200 group"
          aria-label="Switch workspace"
        >
          {/* Workspace avatar */}
          <div
            className="w-5 h-5 rounded-md flex items-center justify-center text-xs font-bold flex-shrink-0"
            style={{ background: `${activeWorkspace.color ?? '#00d4ff'}22`, color: activeWorkspace.color ?? '#00d4ff' }}
          >
            {activeWorkspace.name.charAt(0).toUpperCase()}
          </div>

          <span className="text-sm text-foreground font-medium max-w-[120px] truncate">
            {activeWorkspace.name}
          </span>

          <span
            className="text-[9px] font-mono px-1.5 py-0.5 rounded-full leading-none"
            style={{ background: `${badge.color}22`, color: badge.color }}
          >
            {badge.label}
          </span>

          <ChevronDown className="w-3 h-3 text-muted-foreground group-hover:text-cyber-primary transition-colors" />
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="start" className="w-56">
        <DropdownMenuLabel>Workspaces</DropdownMenuLabel>
        <DropdownMenuSeparator />

        {workspaces.map((ws) => {
          const wsBadge = PLAN_BADGE[ws.plan]
          const isActive = ws.id === activeWorkspace.id

          return (
            <DropdownMenuItem
              key={ws.id}
              onClick={() => setActiveWorkspace(ws)}
              className="flex items-center gap-2.5 cursor-pointer"
            >
              <div
                className="w-6 h-6 rounded-md flex items-center justify-center text-xs font-bold flex-shrink-0"
                style={{ background: `${ws.color ?? '#00d4ff'}22`, color: ws.color ?? '#00d4ff' }}
              >
                {ws.name.charAt(0).toUpperCase()}
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-sm truncate">{ws.name}</p>
                <p className="text-[10px] text-muted-foreground font-mono truncate">
                  {ws.n8nUrl ?? 'No instance linked'}
                </p>
              </div>

              <div className="flex items-center gap-1.5 flex-shrink-0">
                <span
                  className="text-[9px] font-mono px-1.5 py-0.5 rounded-full leading-none"
                  style={{ background: `${wsBadge.color}22`, color: wsBadge.color }}
                >
                  {wsBadge.label}
                </span>
                {isActive && <Check className="w-3 h-3 text-cyber-primary" />}
              </div>
            </DropdownMenuItem>
          )
        })}

        <DropdownMenuSeparator />
        <DropdownMenuItem className="flex items-center gap-2 cursor-pointer text-muted-foreground hover:text-cyber-primary">
          <Plus className="w-3.5 h-3.5" />
          <span className="text-xs">New Workspace</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
