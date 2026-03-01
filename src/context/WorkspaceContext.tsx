import React, { createContext, useContext, useState } from 'react'
import { Workspace, ApiCredentials } from '../types/workflow'
import { mockWorkspaces } from '../data/mockData'

interface WorkspaceContextValue {
  workspaces: Workspace[]
  activeWorkspace: Workspace
  setActiveWorkspace: (ws: Workspace) => void
  credentials: ApiCredentials
  setCredentials: (creds: ApiCredentials) => void
}

const WorkspaceContext = createContext<WorkspaceContextValue | null>(null)

export function WorkspaceProvider({ children }: { children: React.ReactNode }) {
  const [workspaces] = useState<Workspace[]>(mockWorkspaces)
  const [activeWorkspace, setActiveWorkspace] = useState<Workspace>(mockWorkspaces[0])
  const [credentials, setCredentials] = useState<ApiCredentials>({
    apiUrl: import.meta.env.VITE_N8N_URL || '',
    apiKey: import.meta.env.VITE_N8N_API_KEY || '',
  })

  return (
    <WorkspaceContext.Provider
      value={{ workspaces, activeWorkspace, setActiveWorkspace, credentials, setCredentials }}
    >
      {children}
    </WorkspaceContext.Provider>
  )
}

export function useWorkspace() {
  const ctx = useContext(WorkspaceContext)
  if (!ctx) throw new Error('useWorkspace must be used inside WorkspaceProvider')
  return ctx
}
