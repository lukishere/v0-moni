import React from 'react'
import { Workflow, Folder } from '../types/workflow'
import WorkflowCard from './WorkflowCard'
import { motion } from 'framer-motion'
import { SearchX } from 'lucide-react'

interface WorkflowListProps {
  workflows: Workflow[]
  folders: Folder[]
  onViewDetails: (id: string) => void
}

const WorkflowList: React.FC<WorkflowListProps> = ({ workflows, folders, onViewDetails }) => {
  if (workflows.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 border border-dashed border-cyber-border rounded-xl">
        <SearchX className="w-10 h-10 text-muted-foreground mb-3 opacity-40" />
        <p className="text-muted-foreground font-mono text-sm">No workflows found</p>
        <p className="text-muted-foreground text-xs mt-1 opacity-60">Try a different folder or search term</p>
      </div>
    )
  }

  return (
    <motion.div
      layout
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
    >
      {workflows.map((wf, i) => (
        <motion.div
          key={wf.id}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.06, duration: 0.3 }}
        >
          <WorkflowCard workflow={wf} folders={folders} onViewDetails={onViewDetails} />
        </motion.div>
      ))}
    </motion.div>
  )
}

export default WorkflowList
