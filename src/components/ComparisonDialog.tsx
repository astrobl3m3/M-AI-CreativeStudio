import { useState } from 'react'
import { GenerationParameters, AISettings, ImageEngine } from '@/lib/types'
import { generateImage, getEngineDisplayName } from '@/lib/ai-service'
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
import { Sparkle, Image as ImageIcon, CheckCircle, XCircle, Clock, Download } from '@phosphor-icons/react'
import { toast } from 'sonner'

interface ComparisonDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  settings: AISettings
  onSaveResults?: (results: Map<ImageEngine, string>) => void
}

export function ComparisonDialog({ open, onOpenChange, settings }: ComparisonDialogProps) {
  const [prompt, setPrompt] = useState('')
  const [selectedEngines, setSelectedEngines] = useState<ImageEngine[]>(['pollinations-flux', 'pollinations-flux-realism'])
  const [isGenerating, setIsGenerating] = useState(false)
  const [results, setResults] = useState<Map<ImageEngine, { status: 'pending' | 'generating' | 'success' | 'error', result?: string, error?: string }>>(new Map())

  const availableEngines: ImageEngine[] = [
    'pollinations-flux',
    'pollinations-turbo',
    'pollinations-flux-realism',
    'pollinations-flux-anime',
    'pollinations-flux-3d',
    'pollinations-flux-pro',
    'replicate-flux-schnell',
    'fal-flux-dev',
    'together-flux-schnell',
    'huggingface-sdxl',
    'stability-sd3',
  ]

  const toggleEngine = (engine: ImageEngine) => {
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
    const newResults = new Map<ImageEngine, { status: 'pending' | 'generating' | 'success' | 'error', result?: string, error?: string }>()
    
    selectedEngines.forEach(engine => {
      newResults.set(engine, { status: 'generating' })
    })
    setResults(newResults)

    const parameters: GenerationParameters = {
      seed: Math.floor(Math.random() * 1000000),
      steps: 30,
      guidanceScale: 7.5
    }

    try {
      const imageResults = await generateImage(prompt, parameters, {
        ...settings,
        activeEngines: selectedEngines
      })

      const finalResults = new Map(newResults)
      
      imageResults.forEach(({ url, engine }) => {
        finalResults.set(engine, { status: 'success', result: url })
      })

      selectedEngines.forEach(engine => {
        if (!finalResults.has(engine) || finalResults.get(engine)?.status === 'generating') {
          finalResults.set(engine, { 
            status: 'error', 
            error: 'Generation timed out or failed' 
          })
        }
      })

      setResults(finalResults)
      toast.success(`Generated ${imageResults.length} of ${selectedEngines.length} images`)
    } catch (error) {
      console.error('Comparison generation error:', error)
      toast.error('Generation failed for all engines')
      
      const errorResults = new Map(newResults)
      selectedEngines.forEach(engine => {
        errorResults.set(engine, { 
          status: 'error', 
          error: 'Generation failed' 
        })
      })
      setResults(errorResults)
    } finally {
      setIsGenerating(false)
    }
  }

  const handleDownloadAll = () => {
    results.forEach((result, engine) => {
      if (result.status === 'success' && result.result) {
        const link = document.createElement('a')
        link.href = result.result
        link.download = `${engine}-${Date.now()}.png`
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
      }
    })
    toast.success('Downloading all successful results')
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
                        : 'hover:bg-muted/50'
                    }`}
                    onClick={() => toggleEngine(engine)}
                  >
                    <div className="flex items-start gap-3">
                      <Checkbox
                        checked={selectedEngines.includes(engine)}
                        disabled={isGenerating}
                        onCheckedChange={() => toggleEngine(engine)}
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium text-sm">{getEngineDisplayName(engine, settings.customConnectors)}</span>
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
                <div className="flex items-center justify-between">
                  <Label>Comparison Results</Label>
                  {Array.from(results.values()).some(r => r.status === 'success') && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleDownloadAll}
                      className="gap-2"
                    >
                      <Download size={16} weight="bold" />
                      Download All
                    </Button>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {Array.from(results.entries()).map(([engine, result]) => (
                    <Card key={engine} className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-sm">{getEngineDisplayName(engine, settings.customConnectors)}</span>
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
                            alt={`Generated by ${getEngineDisplayName(engine, settings.customConnectors)}`}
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
