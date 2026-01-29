import { useState, useEffect } from 'react'
import { useKV } from '@github/spark/hooks'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Key, X, Sparkle, Lightning, Info } from '@phosphor-icons/react'

interface ApiKeyOnboardingProps {
  onOpenSettings: () => void
  hasConfiguredKeys: boolean
}

export function ApiKeyOnboarding({ onOpenSettings, hasConfiguredKeys }: ApiKeyOnboardingProps) {
  const [dismissed, setDismissed] = useKV<boolean>('api-onboarding-dismissed', false)

  if (dismissed || hasConfiguredKeys) {
    return null
  }

  return (
    <Card className="p-4 bg-gradient-to-br from-primary/10 via-accent/10 to-primary/10 border-primary/20 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(120,119,198,0.1),rgba(255,255,255,0))]" />
      
      <Button
        variant="ghost"
        size="sm"
        className="absolute top-2 right-2 h-6 w-6 p-0"
        onClick={() => setDismissed(() => true)}
      >
        <X size={14} />
      </Button>

      <div className="relative z-10">
        <div className="flex items-start gap-3 mb-3">
          <div className="p-2 rounded-lg bg-primary/20">
            <Sparkle size={20} className="text-primary" weight="fill" />
          </div>
          <div>
            <h3 className="font-semibold mb-1">Unlock Premium AI Engines</h3>
            <p className="text-sm text-muted-foreground">
              Add your API keys to access DALL-E 3, Midjourney, Leonardo AI, and more premium engines.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 mb-4">
          <div className="flex-1 p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
            <div className="flex items-center gap-2 mb-1">
              <Lightning size={16} className="text-green-600" weight="fill" />
              <span className="text-xs font-medium text-green-700 dark:text-green-400">Active Now</span>
            </div>
            <p className="text-xs text-muted-foreground">Pollinations AI (Free)</p>
          </div>
          <div className="flex-1 p-3 bg-muted/50 border border-border rounded-lg opacity-60">
            <div className="flex items-center gap-2 mb-1">
              <Key size={16} className="text-muted-foreground" weight="fill" />
              <span className="text-xs font-medium text-muted-foreground">Needs API Key</span>
            </div>
            <p className="text-xs text-muted-foreground">10+ Premium Engines</p>
          </div>
        </div>

        <div className="flex gap-2">
          <Button
            size="sm"
            className="flex-1 gap-2"
            onClick={onOpenSettings}
          >
            <Key size={16} weight="fill" />
            Configure API Keys
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => setDismissed(() => true)}
          >
            Later
          </Button>
        </div>

        <div className="mt-3 p-2 bg-accent/10 border border-accent/20 rounded-lg">
          <div className="flex items-start gap-2">
            <Info size={14} className="text-accent flex-shrink-0 mt-0.5" weight="fill" />
            <p className="text-xs text-muted-foreground">
              <strong className="text-foreground">Quick tip:</strong> Start with free engines like Replicate and Hugging Face before trying premium options.
            </p>
          </div>
        </div>
      </div>
    </Card>
  )
}
