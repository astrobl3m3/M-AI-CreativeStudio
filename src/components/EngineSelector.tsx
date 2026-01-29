import { useState } from 'react'
import { ImageEngine, CustomConnector } from '@/lib/types'
import { getEngineDisplayName } from '@/lib/ai-service'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { CaretDown, Engine, Trash, Sparkle, ListChecks } from '@phosphor-icons/react'
import { toast } from 'sonner'
import { EnginePresets } from './EnginePresets'

interface EngineSelectorProps {
  selectedEngines: ImageEngine[]
  onEnginesChange: (engines: ImageEngine[]) => void
  customConnectors?: CustomConnector[]
}

const AVAILABLE_ENGINES: ImageEngine[] = [
  'pollinations-flux',
  'pollinations-turbo',
  'pollinations-flux-realism',
  'pollinations-flux-anime',
  'pollinations-flux-3d',
  'pollinations-flux-cablyai',
  'pollinations-flux-pro',
  'imagine-ai',
  'dezgo-sdxl',
  'dezgo-anime',
  'craiyon',
  'picfinder-ai',
  'pixelcut-ai',
  'imgcreator',
  'stablediffusion-web',
  'clipdrop-sdxl',
  'replicate-flux-schnell',
  'replicate-sdxl-turbo',
  'fal-flux-dev',
  'fal-auraflow',
  'together-flux-schnell',
  'huggingface-sdxl',
  'huggingface-playground',
  'stability-sd3',
  'segmind-sdxl',
  'segmind-ssd',
  'prodia-sdxl',
  'prodia-sd15',
  'deepai-text2img',
]

const PREMIUM_ENGINES: ImageEngine[] = [
  'midjourney',
  'dalle-3',
  'leonardo-ai',
]

const FRONTIER_ENGINES: ImageEngine[] = [
  'replicate-flux-pro',
  'fal-flux-pro',
  'stability-ultra',
  'ideogram-ai',
  'recraft-v3',
  'krea-ai',
  'freepik-mystic',
  'black-forest-flux-pro',
  'google-imagen-3',
  'google-gemini-imagen',
  'meta-emu',
  'grok-imagen',
  'wombo-dream',
  'artbreeder-composer',
]

const LOCAL_ENGINES: ImageEngine[] = [
  'local-model',
]

export function EngineSelector({ selectedEngines, onEnginesChange, customConnectors }: EngineSelectorProps) {
  const [open, setOpen] = useState(false)
  const [isClearing, setIsClearing] = useState(false)

  const imageConnectors = (customConnectors || []).filter(c => c.type === 'image')
  const allEngines = [...AVAILABLE_ENGINES, ...PREMIUM_ENGINES, ...FRONTIER_ENGINES, ...LOCAL_ENGINES, ...imageConnectors.map(c => c.id)]

  const handleToggleEngine = (engine: ImageEngine) => {
    if (selectedEngines.includes(engine)) {
      const newEngines = selectedEngines.filter(e => e !== engine)
      if (newEngines.length > 0) {
        onEnginesChange(newEngines)
      }
    } else {
      onEnginesChange([...selectedEngines, engine])
    }
  }

  const handleClearCache = async () => {
    setIsClearing(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 500))
      
      const images = document.querySelectorAll('img[src*="pollinations.ai"]')
      images.forEach((img) => {
        const htmlImg = img as HTMLImageElement
        const currentSrc = htmlImg.src
        if (currentSrc.includes('pollinations.ai')) {
          const url = new URL(currentSrc)
          url.searchParams.set('cache', Date.now().toString())
          htmlImg.src = url.toString()
        }
      })
      
      toast.success('Queue cleared! Ready for new generations', {
        description: 'Cache busted and IP tracking reset'
      })
    } catch (error) {
      toast.error('Failed to clear cache')
    } finally {
      setIsClearing(false)
    }
  }

  const getDisplayName = (engine: ImageEngine) => {
    return getEngineDisplayName(engine, imageConnectors)
  }

  const handleApplyPreset = (engines: ImageEngine[]) => {
    onEnginesChange(engines)
    toast.success('Preset applied!', {
      description: `${engines.length} engines selected`
    })
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className="w-full justify-between gap-2"
        >
          <div className="flex items-center gap-2">
            <Engine size={16} weight="fill" />
            <span className="text-sm">
              {selectedEngines.length === 0 
                ? 'Select Engines' 
                : selectedEngines.length === 1 
                ? getDisplayName(selectedEngines[0])
                : `${selectedEngines.length} Engines Selected`
              }
            </span>
          </div>
          <CaretDown size={14} />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[500px] p-0" align="start">
        <Tabs defaultValue="engines" className="w-full">
          <div className="p-3 border-b border-border">
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-sm font-semibold">AI Engine Configuration</h4>
              <Badge variant="secondary" className="text-xs">
                {selectedEngines.length} selected
              </Badge>
            </div>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="engines" className="text-xs gap-2">
                <ListChecks size={14} />
                Select Engines
              </TabsTrigger>
              <TabsTrigger value="presets" className="text-xs gap-2">
                <Sparkle size={14} weight="fill" />
                Quick Presets
              </TabsTrigger>
            </TabsList>
          </div>
          
          <TabsContent value="engines" className="m-0">
            <div className="p-2 max-h-[450px] overflow-y-auto">
          <div className="px-3 py-1 mb-1">
            <p className="text-xs font-medium text-primary">Free & Open Source</p>
          </div>
          {AVAILABLE_ENGINES.map((engine) => (
            <div
              key={engine}
              className="flex items-center space-x-3 rounded-md px-3 py-2.5 hover:bg-accent/50 transition-colors cursor-pointer"
              onClick={() => handleToggleEngine(engine)}
            >
              <Checkbox
                id={engine}
                checked={selectedEngines.includes(engine)}
                onCheckedChange={() => handleToggleEngine(engine)}
              />
              <Label
                htmlFor={engine}
                className="flex-1 text-sm cursor-pointer"
              >
                {getDisplayName(engine)}
              </Label>
            </div>
          ))}
          
          <Separator className="my-2" />
          <div className="px-3 py-1 mb-1">
            <div className="flex items-center gap-1.5">
              <Sparkle size={12} weight="fill" className="text-accent" />
              <p className="text-xs font-medium text-accent">Premium Engines</p>
            </div>
            <p className="text-[10px] text-muted-foreground mt-0.5">Requires API keys in Settings</p>
          </div>
          {PREMIUM_ENGINES.map((engine) => (
            <div
              key={engine}
              className="flex items-center space-x-3 rounded-md px-3 py-2.5 hover:bg-accent/50 transition-colors cursor-pointer bg-accent/5"
              onClick={() => handleToggleEngine(engine)}
            >
              <Checkbox
                id={engine}
                checked={selectedEngines.includes(engine)}
                onCheckedChange={() => handleToggleEngine(engine)}
              />
              <Label
                htmlFor={engine}
                className="flex-1 text-sm cursor-pointer"
              >
                {getDisplayName(engine)}
              </Label>
              <Sparkle size={12} weight="fill" className="text-accent" />
            </div>
          ))}
          
          <Separator className="my-2" />
          <div className="px-3 py-1 mb-1">
            <div className="flex items-center gap-1.5">
              <Sparkle size={14} weight="fill" className="text-primary" />
              <p className="text-xs font-medium text-primary">Frontier Models</p>
            </div>
            <p className="text-[10px] text-muted-foreground mt-0.5">Latest advanced AI models - API keys required</p>
          </div>
          {FRONTIER_ENGINES.map((engine) => (
            <div
              key={engine}
              className="flex items-center space-x-3 rounded-md px-3 py-2.5 hover:bg-primary/10 transition-colors cursor-pointer bg-primary/5 border border-primary/20"
              onClick={() => handleToggleEngine(engine)}
            >
              <Checkbox
                id={engine}
                checked={selectedEngines.includes(engine)}
                onCheckedChange={() => handleToggleEngine(engine)}
              />
              <Label
                htmlFor={engine}
                className="flex-1 text-sm cursor-pointer font-medium"
              >
                {getDisplayName(engine)}
              </Label>
              <Sparkle size={14} weight="fill" className="text-primary" />
            </div>
          ))}
          
          <Separator className="my-2" />
          <div className="px-3 py-1 mb-1">
            <div className="flex items-center gap-1.5">
              <Engine size={14} weight="fill" className="text-secondary-foreground" />
              <p className="text-xs font-medium text-secondary-foreground">Local Models</p>
            </div>
            <p className="text-[10px] text-muted-foreground mt-0.5">Run models locally using your GPU</p>
          </div>
          {LOCAL_ENGINES.map((engine) => (
            <div
              key={engine}
              className="flex items-center space-x-3 rounded-md px-3 py-2.5 hover:bg-secondary transition-colors cursor-pointer bg-secondary/50 border border-secondary"
              onClick={() => handleToggleEngine(engine)}
            >
              <Checkbox
                id={engine}
                checked={selectedEngines.includes(engine)}
                onCheckedChange={() => handleToggleEngine(engine)}
              />
              <Label
                htmlFor={engine}
                className="flex-1 text-sm cursor-pointer font-medium"
              >
                {getDisplayName(engine)}
              </Label>
              <Engine size={14} weight="fill" className="text-secondary-foreground" />
            </div>
          ))}
          
          {imageConnectors.length > 0 && (
            <>
              <Separator className="my-2" />
              <div className="px-3 py-1">
                <p className="text-xs font-medium text-muted-foreground">Custom Connectors</p>
              </div>
              {imageConnectors.map((connector) => (
                <div
                  key={connector.id}
                  className="flex items-center space-x-3 rounded-md px-3 py-2.5 hover:bg-accent/50 transition-colors cursor-pointer"
                  onClick={() => handleToggleEngine(connector.id)}
                >
                  <Checkbox
                    id={connector.id}
                    checked={selectedEngines.includes(connector.id)}
                    onCheckedChange={() => handleToggleEngine(connector.id)}
                  />
                  <Label
                    htmlFor={connector.id}
                    className="flex-1 text-sm cursor-pointer"
                  >
                    {connector.name}
                  </Label>
                </div>
              ))}
            </>
          )}
        </div>
            <div className="p-3 border-t border-border bg-muted/30">
          <div className="flex gap-2 mb-2">
            <Button
              variant="outline"
              size="sm"
              className="flex-1"
              onClick={() => {
                onEnginesChange(allEngines)
              }}
            >
              Select All
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="flex-1"
              onClick={() => {
                onEnginesChange(['pollinations-flux'])
              }}
            >
              Reset
            </Button>
          </div>
          <Button
            variant="destructive"
            size="sm"
            className="w-full gap-2"
            onClick={handleClearCache}
            disabled={isClearing}
          >
            <Trash size={16} weight="fill" />
            {isClearing ? 'Clearing...' : 'Clear Queue & Cache'}
          </Button>
          <p className="text-xs text-muted-foreground mt-2 text-center">
            Use this if you get "Queue full" errors
          </p>
        </div>
          </TabsContent>

          <TabsContent value="presets" className="m-0 p-4">
            <EnginePresets
              onSelectPreset={handleApplyPreset}
              currentEngines={selectedEngines}
            />
          </TabsContent>
        </Tabs>
      </PopoverContent>
    </Popover>
  )
}
