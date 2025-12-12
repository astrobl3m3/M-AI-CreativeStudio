import { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Plus, X, Sparkle } from '@phosphor-icons/react'
import { BatchPrompt } from '@/lib/types'

interface BatchGenerationDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onGenerate: (prompts: string[]) => void
  isGenerating: boolean
}

export function BatchGenerationDialog({
  open,
  onOpenChange,
  onGenerate,
  isGenerating
}: BatchGenerationDialogProps) {
  const [batchPrompts, setBatchPrompts] = useState<BatchPrompt[]>([
    { id: '1', prompt: '', enabled: true },
    { id: '2', prompt: '', enabled: true },
    { id: '3', prompt: '', enabled: true }
  ])
  const [bulkText, setBulkText] = useState('')

  const addPrompt = () => {
    const newId = Date.now().toString()
    setBatchPrompts([...batchPrompts, { id: newId, prompt: '', enabled: true }])
  }

  const removePrompt = (id: string) => {
    setBatchPrompts(batchPrompts.filter(p => p.id !== id))
  }

  const updatePrompt = (id: string, prompt: string) => {
    setBatchPrompts(batchPrompts.map(p => p.id === id ? { ...p, prompt } : p))
  }

  const togglePrompt = (id: string) => {
    setBatchPrompts(batchPrompts.map(p => p.id === id ? { ...p, enabled: !p.enabled } : p))
  }

  const parseBulkText = () => {
    const lines = bulkText.split('\n').filter(line => line.trim() !== '')
    const newPrompts: BatchPrompt[] = lines.map((line, index) => ({
      id: `${Date.now()}-${index}`,
      prompt: line.trim(),
      enabled: true
    }))
    setBatchPrompts(newPrompts)
    setBulkText('')
  }

  const handleGenerate = () => {
    const activePrompts = batchPrompts
      .filter(p => p.enabled && p.prompt.trim() !== '')
      .map(p => p.prompt)
    
    if (activePrompts.length === 0) return
    
    onGenerate(activePrompts)
  }

  const enabledCount = batchPrompts.filter(p => p.enabled && p.prompt.trim() !== '').length

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[85vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Sparkle size={24} weight="fill" className="text-primary" />
            Batch Generation
          </DialogTitle>
          <DialogDescription>
            Generate multiple images at once using different prompts. Each prompt will be generated with all selected engines.
          </DialogDescription>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto space-y-4 py-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label>Bulk Paste Prompts</Label>
              <Button
                size="sm"
                variant="outline"
                onClick={parseBulkText}
                disabled={!bulkText.trim()}
              >
                Parse Lines
              </Button>
            </div>
            <Textarea
              placeholder="Paste multiple prompts here, one per line&#10;&#10;Example:&#10;a cat sitting on a windowsill&#10;a dog playing in the park&#10;a bird flying in the sky"
              value={bulkText}
              onChange={(e) => setBulkText(e.target.value)}
              className="h-24 resize-none"
            />
          </div>

          <div className="border-t pt-4">
            <div className="flex items-center justify-between mb-3">
              <Label>Individual Prompts</Label>
              <Button
                size="sm"
                variant="outline"
                onClick={addPrompt}
                className="gap-2"
              >
                <Plus size={16} />
                Add Prompt
              </Button>
            </div>

            <div className="space-y-2 max-h-[300px] overflow-y-auto">
              {batchPrompts.map((promptItem, index) => (
                <div
                  key={promptItem.id}
                  className={`flex items-start gap-2 p-2 rounded-lg border ${
                    promptItem.enabled ? 'bg-card border-border' : 'bg-muted/30 border-muted'
                  }`}
                >
                  <div className="flex items-center justify-center w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-medium mt-1 flex-shrink-0">
                    {index + 1}
                  </div>
                  
                  <Textarea
                    placeholder={`Enter prompt ${index + 1}...`}
                    value={promptItem.prompt}
                    onChange={(e) => updatePrompt(promptItem.id, e.target.value)}
                    disabled={!promptItem.enabled}
                    className="flex-1 min-h-[60px] resize-none"
                  />

                  <div className="flex flex-col gap-1 flex-shrink-0">
                    <Button
                      size="sm"
                      variant={promptItem.enabled ? 'outline' : 'ghost'}
                      onClick={() => togglePrompt(promptItem.id)}
                      className="h-7 px-2"
                    >
                      {promptItem.enabled ? 'On' : 'Off'}
                    </Button>
                    
                    {batchPrompts.length > 1 && (
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => removePrompt(promptItem.id)}
                        className="h-7 px-2 hover:bg-destructive/10 hover:text-destructive"
                      >
                        <X size={16} />
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t">
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="text-sm">
              {enabledCount} prompt{enabledCount !== 1 ? 's' : ''} enabled
            </Badge>
            {enabledCount > 0 && (
              <span className="text-xs text-muted-foreground">
                Will generate with all selected engines
              </span>
            )}
          </div>
          
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isGenerating}
            >
              Cancel
            </Button>
            <Button
              onClick={handleGenerate}
              disabled={enabledCount === 0 || isGenerating}
              className="gap-2"
            >
              <Sparkle size={18} weight="fill" />
              Generate {enabledCount > 0 && `(${enabledCount})`}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
