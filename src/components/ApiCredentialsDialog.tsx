import React, { useState } from 'react'
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter,
} from './ui/dialog'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { ApiCredentials } from '../types/workflow'
import { Key, Globe, Eye, EyeOff, Zap } from 'lucide-react'

interface ApiCredentialsDialogProps {
  open: boolean
  onClose: () => void
  credentials: ApiCredentials
  onSave: (creds: ApiCredentials) => void
}

const ApiCredentialsDialog: React.FC<ApiCredentialsDialogProps> = ({
  open,
  onClose,
  credentials,
  onSave,
}) => {
  const [apiUrl, setApiUrl] = useState(credentials.apiUrl)
  const [apiKey, setApiKey] = useState(credentials.apiKey)
  const [showKey, setShowKey] = useState(false)

  const handleSave = () => {
    onSave({ apiUrl: apiUrl.trim(), apiKey: apiKey.trim() })
    onClose()
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <div className="flex items-center gap-3 mb-1">
            <div className="w-9 h-9 rounded-xl bg-cyber-glow border border-cyber-border flex items-center justify-center">
              <Zap className="w-4 h-4 text-cyber-primary" />
            </div>
            <DialogTitle>n8n Connection</DialogTitle>
          </div>
          <DialogDescription>
            Enter your n8n instance URL and API key to connect live workflows.
            Leave blank to use demo data.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-2">
          {/* URL field */}
          <div className="space-y-1.5">
            <label className="text-xs font-mono text-muted-foreground uppercase tracking-wider flex items-center gap-1.5">
              <Globe className="w-3 h-3 text-cyber-primary" />
              n8n Instance URL
            </label>
            <Input
              type="url"
              placeholder="https://your-n8n.domain.com"
              value={apiUrl}
              onChange={(e) => setApiUrl(e.target.value)}
            />
          </div>

          {/* API key field */}
          <div className="space-y-1.5">
            <label className="text-xs font-mono text-muted-foreground uppercase tracking-wider flex items-center gap-1.5">
              <Key className="w-3 h-3 text-cyber-primary" />
              API Key
            </label>
            <div className="relative">
              <Input
                type={showKey ? 'text' : 'password'}
                placeholder="sk-xxxxxxxxxxxxxxxxxxxxxxxx"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                className="pr-10"
              />
              <button
                type="button"
                onClick={() => setShowKey(!showKey)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-cyber-primary transition-colors"
                aria-label={showKey ? 'Hide API key' : 'Show API key'}
              >
                {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Info box */}
          <div className="rounded-lg border border-cyber-border bg-cyber-dark p-3">
            <p className="text-xs text-muted-foreground font-mono leading-relaxed">
              Find your API key in n8n under{' '}
              <span className="text-cyber-primary">Settings → API → Create new API key</span>.
              The URL should not include trailing slashes.
            </p>
          </div>
        </div>

        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSave} className="gap-2">
            <Zap className="w-3.5 h-3.5" />
            Connect
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export default ApiCredentialsDialog
