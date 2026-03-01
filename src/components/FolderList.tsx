import React from 'react'
import { Folder as FolderType } from '../types/workflow'
import { Folder, FolderOpen, LayoutGrid } from 'lucide-react'
import { cn } from '../lib/utils'

interface FolderListProps {
  folders: FolderType[]
  selectedFolder: string
  onSelectFolder: (id: string) => void
}

const FolderList: React.FC<FolderListProps> = ({ folders, selectedFolder, onSelectFolder }) => {
  return (
    <nav className="space-y-1">
      {folders.map((folder) => {
        const isSelected = folder.id === selectedFolder
        const color = folder.color ?? '#4b5563'
        const Icon = folder.id === 'all' ? LayoutGrid : isSelected ? FolderOpen : Folder

        return (
          <button
            key={folder.id}
            onClick={() => onSelectFolder(folder.id)}
            className={cn(
              'w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all duration-200 text-left group',
              isSelected
                ? 'bg-cyber-glow border border-cyber-primary/20 text-cyber-primary'
                : 'text-muted-foreground hover:text-foreground hover:bg-white/5'
            )}
          >
            <Icon
              className="w-4 h-4 flex-shrink-0"
              style={{ color: isSelected ? '#00d4ff' : color } as React.CSSProperties}
            />
            <span className="flex-1 truncate font-medium">{folder.name}</span>
            <span
              className={cn(
                'text-xs font-mono px-1.5 py-0.5 rounded-full',
                isSelected
                  ? 'bg-cyber-primary/10 text-cyber-primary'
                  : 'bg-cyber-border text-muted-foreground'
              )}
            >
              {folder.workflowCount}
            </span>
          </button>
        )
      })}
    </nav>
  )
}

export default FolderList
