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
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Sparkle, 
  Image as ImageIcon, 
  CheckCircle, 
  XCircle, 
  Clock, 
  Download,
  Lightning,
  CurrencyDollar,
  Globe,
  List
} from '@phosphor-icons/react'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'

interface EngineTesterDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  settings: AISettings
  onSaveResults?: (images: Array<{ url: string; engine: ImageEngine; prompt: string }>) => void
}

type EngineCategory = 'free' | 'premium' | 'fast' | 'quality'

interface EngineInfo {
  engine: ImageEngine
  category: EngineCategory
  requiresApiKey: boolean
  description: string
}

const ENGINE_CATALOG: EngineInfo[] = [
  { engine: 'pollinations-flux', category: 'free', requiresApiKey: false, description: 'High quality Flux model - free' },
  { engine: 'pollinations-turbo', category: 'fast', requiresApiKey: false, description: 'Ultra-fast turbo model' },
  { engine: 'pollinations-flux-realism', category: 'quality', requiresApiKey: false, description: 'Photorealistic Flux variant' },
  { engine: 'pollinations-flux-anime', category: 'quality', requiresApiKey: false, description: 'Anime style Flux variant' },
  { engine: 'pollinations-flux-3d', category: 'quality', requiresApiKey: false, description: '3D render style Flux' },
  { engine: 'pollinations-flux-pro', category: 'quality', requiresApiKey: false, description: 'Professional Flux model' },
  { engine: 'imagine-ai', category: 'free', requiresApiKey: false, description: 'Imagine.art free API' },
  { engine: 'dezgo-sdxl', category: 'free', requiresApiKey: false, description: 'Dezgo SDXL free tier' },
  { engine: 'dezgo-anime', category: 'free', requiresApiKey: false, description: 'Dezgo anime model' },
  { engine: 'craiyon', category: 'free', requiresApiKey: false, description: 'DALL-E mini successor' },
  { engine: 'replicate-flux-schnell', category: 'fast', requiresApiKey: true, description: 'Fast Flux on Replicate' },
  { engine: 'replicate-flux-pro', category: 'premium', requiresApiKey: true, description: 'Flux Pro via Replicate' },
  { engine: 'fal-flux-dev', category: 'fast', requiresApiKey: true, description: 'Flux Dev on Fal' },
  { engine: 'fal-flux-pro', category: 'premium', requiresApiKey: true, description: 'Flux Pro on Fal' },
  { engine: 'together-flux-schnell', category: 'fast', requiresApiKey: true, description: 'Flux Schnell via Together' },
  { engine: 'huggingface-sdxl', category: 'free', requiresApiKey: true, description: 'SDXL via HuggingFace' },
  { engine: 'stability-sd3', category: 'premium', requiresApiKey: true, description: 'Stable Diffusion 3' },
  { engine: 'stability-ultra', category: 'premium', requiresApiKey: true, description: 'Stability Ultra' },
  { engine: 'dalle-3', category: 'premium', requiresApiKey: true, description: 'OpenAI DALL-E 3' },
  { engine: 'midjourney', category: 'premium', requiresApiKey: true, description: 'Midjourney via API' },
  { engine: 'leonardo-ai', category: 'premium', requiresApiKey: true, description: 'Leonardo AI Studio' },
  { engine: 'google-imagen-3', category: 'premium', requiresApiKey: true, description: 'Google Imagen 3' },
  { engine: 'google-gemini-imagen', category: 'premium', requiresApiKey: true, description: 'Gemini Imagen' },
  { engine: 'meta-emu', category: 'premium', requiresApiKey: true, description: 'Meta Emu model' },
  { engine: 'grok-imagen', category: 'premium', requiresApiKey: true, description: 'xAI Grok Imagen' },
]

export function EngineTesterDialog({ open, onOpenChange, settings, onSaveResults }: EngineTesterDialogProps) {
  const [prompt, setPrompt] = useState('a beautiful landscape with mountains and a lake, cinematic lighting, highly detailed')
  const [selectedEngines, setSelectedEngines] = useState<ImageEngine[]>(['pollinations-flux', 'pollinations-flux-realism', 'pollinations-flux-anime', 'pollinations-turbo', 'imagine-ai'])
  const [isGenerating, setIsGenerating] = useState(false)
  const [results, setResults] = useState<Map<ImageEngine, { 
    status: 'pending' | 'generating' | 'success' | 'error'
    result?: string
    error?: string
    startTime?: number
    endTime?: number
  }>>(new Map())
  const [selectedTab, setSelectedTab] = useState<'all' | EngineCategory>('all')

  const toggleEngine = (engine: ImageEngine) => {
    setSelectedEngines(prev => 
      prev.includes(engine)
        ? prev.filter(e => e !== engine)
        : [...prev, engine]
    )
  }

  const selectPreset = (category: EngineCategory) => {
    const engines = ENGINE_CATALOG
      .filter(e => e.category === category && (!e.requiresApiKey || hasApiKey(e.engine)))
      .map(e => e.engine)
    setSelectedEngines(engines)
    toast.success(`Selected ${engines.length} ${category} engines`)
  }

  const selectAll = () => {
    const engines = ENGINE_CATALOG
      .filter(e => !e.requiresApiKey || hasApiKey(e.engine))
      .map(e => e.engine)
    setSelectedEngines(engines)
    toast.success(`Selected all ${engines.length} available engines`)
  }

  const selectFreeOnly = () => {
    const engines = ENGINE_CATALOG
      .filter(e => !e.requiresApiKey)
      .map(e => e.engine)
    setSelectedEngines(engines)
    toast.success(`Selected ${engines.length} free engines`)
  }

  const batchTestPreset = async (category: EngineCategory) => {
    const engines = ENGINE_CATALOG
      .filter(e => e.category === category && (!e.requiresApiKey || hasApiKey(e.engine)))
      .map(e => e.engine)
    
    if (engines.length === 0) {
      toast.error(`No ${category} engines available. Check API keys in settings.`)
      return
    }

    setSelectedEngines(engines)
    
    setTimeout(() => {
      handleGenerate()
    }, 100)
  }

  const getPresetCount = (category: EngineCategory): number => {
    return ENGINE_CATALOG.filter(e => e.category === category && (!e.requiresApiKey || hasApiKey(e.engine))).length
  }

  const getFreeCount = (): number => {
    return ENGINE_CATALOG.filter(e => !e.requiresApiKey).length
  }

  const hasApiKey = (engine: ImageEngine): boolean => {
    if (engine.startsWith('replicate-')) return !!settings.replicateApiKey
    if (engine.startsWith('fal-')) return !!settings.falApiKey
    if (engine.startsWith('together-')) return !!settings.togetherApiKey
    if (engine.startsWith('huggingface-')) return !!settings.huggingfaceApiKey
    if (engine.startsWith('stability-')) return !!settings.stabilityApiKey
    if (engine === 'dalle-3') return !!settings.openaiApiKey
    if (engine === 'midjourney') return !!settings.midjourneyApiKey
    if (engine === 'leonardo-ai') return !!settings.leonardoApiKey
    if (engine.startsWith('google-')) return !!settings.googleAiApiKey
    if (engine === 'meta-emu') return !!settings.metaAiApiKey
    if (engine === 'grok-imagen') return !!settings.grokApiKey
    return true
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
    const newResults = new Map<ImageEngine, { 
      status: 'pending' | 'generating' | 'success' | 'error'
      result?: string
      error?: string
      startTime?: number
      endTime?: number
    }>()
    
    selectedEngines.forEach(engine => {
      newResults.set(engine, { status: 'generating', startTime: Date.now() })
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
      const savedImages: Array<{ url: string; engine: ImageEngine; prompt: string }> = []
      
      imageResults.forEach(({ url, engine }) => {
        const existingResult = finalResults.get(engine)
        finalResults.set(engine, { 
          status: 'success', 
          result: url,
          startTime: existingResult?.startTime,
          endTime: Date.now()
        })
        savedImages.push({ url, engine, prompt })
      })

      selectedEngines.forEach(engine => {
        if (!imageResults.find(r => r.engine === engine)) {
          const existingResult = finalResults.get(engine)
          finalResults.set(engine, { 
            status: 'error', 
            error: 'Generation failed or timed out',
            startTime: existingResult?.startTime,
            endTime: Date.now()
          })
        }
      })

      setResults(finalResults)
      
      const successCount = imageResults.length
      const failedCount = selectedEngines.length - successCount
      toast.success(`Generated ${successCount} images from ${selectedEngines.length} engines${failedCount > 0 ? ` (${failedCount} failed)` : ''}`)
      
      if (onSaveResults && savedImages.length > 0) {
        onSaveResults(savedImages)
      }
    } catch (error) {
      console.error('Batch generation error:', error)
      toast.error('Generation failed. Check console for details.')
      
      const finalResults = new Map(newResults)
      selectedEngines.forEach(engine => {
        const existingResult = finalResults.get(engine)
        if (existingResult?.status === 'generating') {
          finalResults.set(engine, { 
            status: 'error', 
            error: 'Generation failed',
            startTime: existingResult?.startTime,
            endTime: Date.now()
          })
        }
      })
      setResults(finalResults)
    } finally {
      setIsGenerating(false)
    }
  }

  const downloadImage = async (url: string, engineName: string) => {
    try {
      const response = await fetch(url)
      const blob = await response.blob()
      const blobUrl = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = blobUrl
      a.download = `${engineName}-${Date.now()}.png`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(blobUrl)
      toast.success(`Downloaded ${engineName} result`)
    } catch (error) {
      toast.error('Download failed')
      console.error('Download error:', error)
    }
  }

  const getFilteredEngines = () => {
    if (selectedTab === 'all') return ENGINE_CATALOG
    return ENGINE_CATALOG.filter(e => e.category === selectedTab)
  }

  const successCount = Array.from(results.values()).filter(r => r.status === 'success').length
  const errorCount = Array.from(results.values()).filter(r => r.status === 'error').length
  const generatingCount = Array.from(results.values()).filter(r => r.status === 'generating').length

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-7xl max-h-[90vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Sparkle size={24} weight="fill" className="text-primary" />
            Engine Testing Lab
          </DialogTitle>
          <DialogDescription>
            Use quick presets to batch test Free, Fast, Quality, or Premium engines. Compare quality, style, and performance across multiple AI engines.
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-[350px,1fr] gap-4 flex-1 overflow-hidden">
          <div className="flex flex-col gap-4 overflow-hidden">
            <div className="space-y-2">
              <Label>Test Prompt</Label>
              <Textarea
                placeholder="Enter your prompt to test across engines..."
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="h-24 resize-none"
                disabled={isGenerating}
              />
            </div>

            <div className="space-y-2">
              <Label>Quick Batch Test</Label>
              <Card className="p-3 bg-primary/5 border-primary/20">
                <p className="text-xs text-muted-foreground">
                  Instantly test all engines in a category with one click
                </p>
              </Card>
              <div className="grid grid-cols-2 gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => batchTestPreset('free')}
                  disabled={isGenerating}
                  className="gap-2 hover:bg-green-500/10 border-green-500/30 hover:border-green-500/50 flex-col h-auto py-2"
                >
                  <div className="flex items-center gap-2">
                    <Globe size={16} weight="fill" />
                    Free
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {getFreeCount()} engines
                  </div>
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => batchTestPreset('fast')}
                  disabled={isGenerating}
                  className="gap-2 hover:bg-blue-500/10 border-blue-500/30 hover:border-blue-500/50 flex-col h-auto py-2"
                >
                  <div className="flex items-center gap-2">
                    <Lightning size={16} weight="fill" />
                    Fast
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {getPresetCount('fast')} engines
                  </div>
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => batchTestPreset('quality')}
                  disabled={isGenerating}
                  className="gap-2 hover:bg-purple-500/10 border-purple-500/30 hover:border-purple-500/50 flex-col h-auto py-2"
                >
                  <div className="flex items-center gap-2">
                    <Sparkle size={16} weight="fill" />
                    Quality
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {getPresetCount('quality')} engines
                  </div>
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => batchTestPreset('premium')}
                  disabled={isGenerating}
                  className="gap-2 hover:bg-amber-500/10 border-amber-500/30 hover:border-amber-500/50 flex-col h-auto py-2"
                >
                  <div className="flex items-center gap-2">
                    <CurrencyDollar size={16} weight="fill" />
                    Premium
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {getPresetCount('premium')} engines
                  </div>
                </Button>
              </div>
            </div>

            <div className="flex gap-2">
              <Button
                onClick={handleGenerate}
                disabled={isGenerating || selectedEngines.length === 0}
                className="flex-1 gap-2"
              >
                <Lightning size={18} weight="fill" />
                {isGenerating ? `Testing ${selectedEngines.length} Engines...` : `Test ${selectedEngines.length} Engines`}
              </Button>
            </div>

            {results.size > 0 && (
              <Card className="p-3 bg-muted/50">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <CheckCircle size={16} weight="fill" className="text-green-500" />
                    <span>{successCount} Success</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <XCircle size={16} weight="fill" className="text-red-500" />
                    <span>{errorCount} Failed</span>
                  </div>
                  {generatingCount > 0 && (
                    <div className="flex items-center gap-2">
                      <Clock size={16} weight="fill" className="text-blue-500 animate-pulse" />
                      <span>{generatingCount}</span>
                    </div>
                  )}
                </div>
              </Card>
            )}

            <div className="space-y-2">
              <Label>Selection Presets</Label>
              <div className="grid grid-cols-2 gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={selectFreeOnly}
                  disabled={isGenerating}
                  className="gap-2"
                >
                  <Globe size={16} />
                  Free
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => selectPreset('fast')}
                  disabled={isGenerating}
                  className="gap-2"
                >
                  <Lightning size={16} />
                  Fast
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => selectPreset('quality')}
                  disabled={isGenerating}
                  className="gap-2"
                >
                  <Sparkle size={16} />
                  Quality
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => selectPreset('premium')}
                  disabled={isGenerating}
                  className="gap-2"
                >
                  <CurrencyDollar size={16} />
                  Premium
                </Button>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={selectAll}
                disabled={isGenerating}
                className="w-full gap-2"
              >
                <List size={16} />
                Select All Available
              </Button>
            </div>

            <div className="flex-1 overflow-hidden flex flex-col">
              <Label className="mb-2">Select Engines ({selectedEngines.length} selected)</Label>
              <Tabs value={selectedTab} onValueChange={(v) => setSelectedTab(v as any)} className="flex-1 flex flex-col overflow-hidden">
                <TabsList className="grid grid-cols-5 w-full">
                  <TabsTrigger value="all" className="text-xs">All</TabsTrigger>
                  <TabsTrigger value="free" className="text-xs">Free</TabsTrigger>
                  <TabsTrigger value="fast" className="text-xs">Fast</TabsTrigger>
                  <TabsTrigger value="quality" className="text-xs">Quality</TabsTrigger>
                  <TabsTrigger value="premium" className="text-xs">Premium</TabsTrigger>
                </TabsList>
                
                <ScrollArea className="flex-1 mt-2">
                  <div className="space-y-1 pr-4">
                    {getFilteredEngines().map((engineInfo) => {
                      const isDisabled = engineInfo.requiresApiKey && !hasApiKey(engineInfo.engine)
                      const isSelected = selectedEngines.includes(engineInfo.engine)
                      
                      return (
                        <div
                          key={engineInfo.engine}
                          className={cn(
                            'flex items-start gap-2 p-2 rounded-lg border transition-colors cursor-pointer',
                            isDisabled && 'opacity-40 cursor-not-allowed',
                            isSelected && !isDisabled && 'bg-primary/10 border-primary/30',
                            !isSelected && !isDisabled && 'hover:bg-muted/50'
                          )}
                          onClick={() => !isDisabled && !isGenerating && toggleEngine(engineInfo.engine)}
                        >
                          <Checkbox
                            checked={isSelected}
                            disabled={isDisabled || isGenerating}
                            className="mt-1"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="font-medium text-sm flex items-center gap-2">
                              {getEngineDisplayName(engineInfo.engine)}
                              {engineInfo.requiresApiKey && (
                                <Badge variant={isDisabled ? 'outline' : 'secondary'} className="text-xs">
                                  API
                                </Badge>
                              )}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              {engineInfo.description}
                            </div>
                            {isDisabled && (
                              <div className="text-xs text-destructive mt-1">
                                API key required
                              </div>
                            )}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </ScrollArea>
              </Tabs>
            </div>
          </div>

          <div className="overflow-hidden flex flex-col">
            <Label className="mb-2">Results</Label>
            <ScrollArea className="flex-1">
              {results.size === 0 ? (
                <div className="h-full flex items-center justify-center text-muted-foreground">
                  <div className="text-center space-y-2">
                    <ImageIcon size={48} className="mx-auto opacity-20" />
                    <p>Select engines and click "Test" to see results</p>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-2 xl:grid-cols-3 gap-3 pr-4">
                  {Array.from(results.entries()).map(([engine, result]) => {
                    const responseTime = result.startTime && result.endTime 
                      ? ((result.endTime - result.startTime) / 1000).toFixed(2)
                      : null

                    return (
                      <Card key={engine} className="overflow-hidden">
                        <div className="aspect-square bg-muted/50 relative">
                          {result.status === 'generating' && (
                            <div className="absolute inset-0 flex items-center justify-center">
                              <Clock size={32} weight="fill" className="text-primary animate-pulse" />
                            </div>
                          )}
                          {result.status === 'success' && result.result && (
                            <>
                              <img
                                src={result.result}
                                alt={`${engine} result`}
                                className="w-full h-full object-cover"
                              />
                              <Button
                                size="sm"
                                variant="secondary"
                                className="absolute top-2 right-2 gap-1"
                                onClick={() => downloadImage(result.result!, getEngineDisplayName(engine))}
                              >
                                <Download size={14} />
                              </Button>
                            </>
                          )}
                          {result.status === 'error' && (
                            <div className="absolute inset-0 flex items-center justify-center p-4">
                              <div className="text-center space-y-2">
                                <XCircle size={32} weight="fill" className="text-destructive mx-auto" />
                                <p className="text-xs text-muted-foreground">{result.error}</p>
                              </div>
                            </div>
                          )}
                        </div>
                        <div className="p-3 space-y-1">
                          <div className="font-medium text-sm flex items-center justify-between">
                            <span className="truncate">{getEngineDisplayName(engine)}</span>
                            {result.status === 'success' && (
                              <CheckCircle size={16} weight="fill" className="text-green-500 flex-shrink-0" />
                            )}
                          </div>
                          {responseTime && (
                            <div className="text-xs text-muted-foreground">
                              {responseTime}s
                            </div>
                          )}
                        </div>
                      </Card>
                    )
                  })}
                </div>
              )}
            </ScrollArea>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
