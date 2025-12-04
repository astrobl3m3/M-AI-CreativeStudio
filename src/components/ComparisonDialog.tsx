import { useState } from 'react'
import { AIEngine, GenerationParameters, AISettings } from '@/lib/types'
import { generateWithMultipleEngines, getEngineDisplayName } from '@/lib/ai-service'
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
  onSaveResults?: (results: Map<AIEngine, string>) => void
}

export function ComparisonDialog({ open, onOpenChange, settings, onSaveResults }: ComparisonDialogProps) {
  const [prompt, setPrompt] = useState('')
  const [selectedEngines, setSelectedEngines] = useState<AIEngine[]>(['pollinations', 'prodia', 'deepai'])
  const [isGenerating, setIsGenerating] = useState(false)
  const [results, setResults] = useState<Map<AIEngine, { status: 'pending' | 'generating' | 'success' | 'error', result?: string, error?: string }>>(new Map())

  const availableEngines: AIEngine[] = ['pollinations', 'prodia', 'deepai', 'artbit', 'craiyon', 'pixart', 'imagine', 'lexica', 'together', 'fal', 'openai', 'replicate', 'huggingface', 'segmind']

  const canUseEngine = (engine: AIEngine): boolean => {
    const freeEngines: AIEngine[] = ['pollinations', 'prodia', 'deepai', 'artbit', 'craiyon', 'pixart', 'imagine', 'lexica']
    if (freeEngines.includes(engine)) return true
    if (engine === 'together' && settings.togetherApiKey) return true
    if (engine === 'fal' && settings.falApiKey) return true
    if (engine === 'openai' && settings.openaiApiKey) return true
    if (engine === 'replicate' && settings.replicateApiKey) return true
    if (engine === 'huggingface' && settings.huggingfaceApiKey) return true
    if (engine === 'segmind' && settings.segmindApiKey) return true
    return false
  }

  const toggleEngine = (engine: AIEngine) => {
    if (!canUseEngine(engine)) {
      toast.error(`${getEngineDisplayName(engine)} requires an API key`)
      return
    }
    
    setSelectedEngines(prev => 
      prev.includes(engine)
        ? prev.filter(e => e !== engine)
        : [...prev, engine]
    )
  }

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      toast.error('Please enter a prompt')
      return
    }

    if (selectedEngines.length === 0) {
      toast.error('Please select at least one engine')
      return
    }

    setIsGenerating(true)
    
    const initialResults = new Map<AIEngine, { status: 'pending' | 'generating' | 'success' | 'error', result?: string, error?: string }>()
    selectedEngines.forEach(engine => {
      initialResults.set(engine, { status: 'generating' })
    })
    setResults(initialResults)

    try {
      const parameters: GenerationParameters = {
        steps: 4,
        guidanceScale: 0,
      }

      const generationResults = await generateWithMultipleEngines(prompt, parameters, settings, selectedEngines)
      
      const finalResults = new Map<AIEngine, { status: 'pending' | 'generating' | 'success' | 'error', result?: string, error?: string }>()
      generationResults.forEach((result, engine) => {
        if (result.status === 'success') {
          finalResults.set(engine, { status: 'success', result: result.result })
        } else {
          finalResults.set(engine, { status: 'error', error: result.error })
        }
      })
      
      setResults(finalResults)
      
      const successCount = Array.from(finalResults.values()).filter(r => r.status === 'success').length
      toast.success(`Generated ${successCount} of ${selectedEngines.length} images successfully`)
    } catch (error) {
      toast.error('Comparison generation failed')
      console.error('Comparison error:', error)
    } finally {
      setIsGenerating(false)
    }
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
              <Label>Select Engines to Compare</Label>
              <div className="grid grid-cols-2 gap-3">
                {availableEngines.map(engine => (
                  <Card 
                    key={engine} 
                    className={`p-3 cursor-pointer transition-colors ${
                      selectedEngines.includes(engine) 
                        ? 'border-accent bg-accent/5' 
                        : canUseEngine(engine) 
                          ? 'hover:bg-muted/50' 
                          : 'opacity-50 cursor-not-allowed'
                    }`}
                    onClick={() => toggleEngine(engine)}
                  >
                    <div className="flex items-start gap-3">
                      <Checkbox
                        checked={selectedEngines.includes(engine)}
                        disabled={!canUseEngine(engine) || isGenerating}
                        onCheckedChange={() => toggleEngine(engine)}
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium">{getEngineDisplayName(engine)}</span>
                          {['pollinations', 'prodia', 'deepai', 'artbit', 'craiyon', 'pixart', 'imagine', 'lexica'].includes(engine) && (
                            <Badge variant="secondary" className="bg-accent/20 text-accent">Free</Badge>
                          )}
                          {!canUseEngine(engine) && !['pollinations', 'prodia', 'deepai', 'artbit', 'craiyon', 'pixart', 'imagine', 'lexica'].includes(engine) && (
                            <Badge variant="outline" className="text-xs">API Key Required</Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
              <p className="text-xs text-muted-foreground">
                Selected: {selectedEngines.length} engine{selectedEngines.length !== 1 ? 's' : ''}
              </p>
            </div>

            {results.size > 0 && (
              <div className="space-y-3">
                <Label>Comparison Results</Label>
                <div className="grid grid-cols-2 gap-4">
                  {Array.from(results.entries()).map(([engine, result]) => (
                    <Card key={engine} className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{getEngineDisplayName(engine)}</span>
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
                            alt={`Generated by ${getEngineDisplayName(engine)}`}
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
            disabled={isGenerating || selectedEngines.length === 0 || !prompt.trim()}
            className="gap-2"
          >
            <Sparkle size={18} weight="fill" />
            {isGenerating ? 'Generating...' : `Generate with ${selectedEngines.length} Engine${selectedEngines.length !== 1 ? 's' : ''}`}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
