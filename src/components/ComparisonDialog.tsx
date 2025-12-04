import { useState } from 'react'
import { GenerationParameters, AISettings, ImageModel } from '@/lib/types'
import { getModelDisplayName } from '@/lib/ai-service'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Sparkle, Image as ImageIcon, CheckCircle, XCircle, Clock } from '@phosphor-icons/react'
import { toast } from 'sonner'

interface ComparisonDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  settings: AISettings
  onSaveResults?: (results: Map<ImageModel, string>) => void
}

export function ComparisonDialog({ open, onOpenChange }: ComparisonDialogProps) {
  const [prompt, setPrompt] = useState('')
  const [selectedModels, setSelectedModels] = useState<ImageModel[]>(['imagen-3', 'flux-1.1-pro'])
  const [isGenerating, setIsGenerating] = useState(false)
  const [results, setResults] = useState<Map<ImageModel, { status: 'pending' | 'generating' | 'success' | 'error', result?: string, error?: string }>>(new Map())

  const availableModels: ImageModel[] = ['imagen-3', 'imagen-4', 'gemini-2.5-flash', 'flux-1.1-pro', 'flux-schnell', 'stable-diffusion-3']

  const toggleModel = (model: ImageModel) => {
    setSelectedModels(prev => 
      prev.includes(model)
        ? prev.filter(m => m !== model)
        : [...prev, model]
    )
  }

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      toast.error('Please enter a prompt')
      return
    }

    if (selectedModels.length === 0) {
      toast.error('Please select at least one model')
      return
    }

    toast.info('Model comparison feature coming soon!')
    setIsGenerating(false)
  }

  const getStatusIcon = (status: 'pending' | 'generating' | 'success' | 'error') => {
    switch (status) {
      case 'generating':
        return <Clock size={20} weight="fill" className="text-yellow-500 animate-spin" />
      case 'success':
        return <CheckCircle size={20} weight="fill" className="text-green-500" />
      case 'error':
        return <XCircle size={20} weight="fill" className="text-destructive" />
      default:
        return <ImageIcon size={20} weight="fill" className="text-muted-foreground" />
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-6xl max-h-[90vh]">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <Sparkle size={24} className="text-accent" weight="fill" />
            <DialogTitle>Engine Comparison</DialogTitle>
          </div>
          <DialogDescription>
            Generate the same prompt with multiple engines simultaneously and compare results
          </DialogDescription>
        </DialogHeader>

        <ScrollArea className="h-[calc(90vh-150px)]">
          <div className="space-y-6 py-4 pr-4">
            <div className="space-y-2">
              <Label htmlFor="comparison-prompt">Prompt</Label>
              <Textarea
                id="comparison-prompt"
                placeholder="Enter your prompt here..."
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                rows={3}
                disabled={isGenerating}
              />
            </div>

            <div className="space-y-3">
              <Label>Select Models to Compare</Label>
              <div className="grid grid-cols-2 gap-3">
                {availableModels.map(model => (
                  <Card 
                    key={model} 
                    className={`p-3 cursor-pointer transition-colors ${
                      selectedModels.includes(model) 
                        ? 'border-accent bg-accent/5' 
                        : 'hover:bg-muted/50'
                    }`}
                    onClick={() => toggleModel(model)}
                  >
                    <div className="flex items-start gap-3">
                      <Checkbox
                        checked={selectedModels.includes(model)}
                        disabled={isGenerating}
                        onCheckedChange={() => toggleModel(model)}
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium">{getModelDisplayName(model)}</span>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
              <p className="text-xs text-muted-foreground">
                Selected: {selectedModels.length} model{selectedModels.length !== 1 ? 's' : ''}
              </p>
            </div>

            {results.size > 0 && (
              <div className="space-y-3">
                <Label>Comparison Results</Label>
                <div className="grid grid-cols-2 gap-4">
                  {Array.from(results.entries()).map(([model, result]) => (
                    <Card key={model} className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{getModelDisplayName(model)}</span>
                          {getStatusIcon(result.status)}
                        </div>
                        {result.status === 'success' && (
                          <Badge variant="outline" className="bg-green-500/10 text-green-500">Success</Badge>
                        )}
                        {result.status === 'error' && (
                          <Badge variant="outline" className="bg-destructive/10 text-destructive">Failed</Badge>
                        )}
                        {result.status === 'generating' && (
                          <Badge variant="outline" className="bg-yellow-500/10 text-yellow-500">Generating...</Badge>
                        )}
                      </div>
                      
                      {result.status === 'success' && result.result && (
                        <div className="aspect-square rounded-lg overflow-hidden bg-muted">
                          <img 
                            src={result.result} 
                            alt={`Generated by ${getModelDisplayName(model)}`}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}
                      
                      {result.status === 'generating' && (
                        <div className="aspect-square rounded-lg bg-muted flex items-center justify-center">
                          <div className="text-center">
                            <Clock size={40} weight="fill" className="text-muted-foreground animate-pulse mx-auto mb-2" />
                            <p className="text-sm text-muted-foreground">Generating...</p>
                          </div>
                        </div>
                      )}
                      
                      {result.status === 'error' && (
                        <div className="aspect-square rounded-lg bg-destructive/5 border border-destructive/20 flex items-center justify-center p-4">
                          <div className="text-center">
                            <XCircle size={40} weight="fill" className="text-destructive mx-auto mb-2" />
                            <p className="text-xs text-destructive">{result.error || 'Generation failed'}</p>
                          </div>
                        </div>
                      )}
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </div>
        </ScrollArea>

        <div className="flex justify-end gap-3 pt-4 border-t">
          <Button variant="outline" onClick={() => onOpenChange(false)} disabled={isGenerating}>
            Close
          </Button>
          <Button 
            onClick={handleGenerate} 
            disabled={isGenerating || selectedModels.length === 0 || !prompt.trim()}
            className="gap-2"
          >
            <Sparkle size={18} weight="fill" />
            {isGenerating ? 'Generating...' : `Generate with ${selectedModels.length} Model${selectedModels.length !== 1 ? 's' : ''}`}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
