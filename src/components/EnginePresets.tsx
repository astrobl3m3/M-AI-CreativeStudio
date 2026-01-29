import { ImageEngine, EnginePreset } from '@/lib/types'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Sparkle, Lightning, CurrencyDollar, Globe, Desktop, Lightbulb } from '@phosphor-icons/react'
import { cn } from '@/lib/utils'

interface EnginePresetsProps {
  onSelectPreset: (engines: ImageEngine[]) => void
  currentEngines: ImageEngine[]
}

const ENGINE_PRESETS: EnginePreset[] = [
  {
    id: 'premium-frontier',
    name: 'Premium Frontier',
    description: 'Top-tier AI models from OpenAI, Google, Meta, and Grok',
    engines: ['dalle-3', 'google-imagen-3', 'google-gemini-imagen', 'meta-emu', 'grok-imagen'],
    icon: 'sparkle',
    isPremium: true
  },
  {
    id: 'speed-demons',
    name: 'Speed Demons',
    description: 'Fastest engines for quick iterations and rapid prototyping',
    engines: ['pollinations-turbo', 'replicate-flux-schnell', 'together-flux-schnell', 'fal-flux-dev'],
    icon: 'lightning'
  },
  {
    id: 'quality-mix',
    name: 'Quality Mix',
    description: 'Balanced mix of premium and free engines for quality comparison',
    engines: ['dalle-3', 'google-imagen-3', 'pollinations-flux-pro', 'replicate-flux-pro', 'leonardo-ai'],
    icon: 'sparkle',
    isPremium: true
  },
  {
    id: 'free-powerhouse',
    name: 'Free Powerhouse',
    description: 'Best free engines with no API keys required',
    engines: [
      'pollinations-flux',
      'pollinations-flux-realism',
      'pollinations-flux-anime',
      'imagine-ai',
      'craiyon',
      'dezgo-sdxl'
    ],
    icon: 'globe'
  },
  {
    id: 'artistic-variety',
    name: 'Artistic Variety',
    description: 'Diverse styles from photorealistic to anime and 3D',
    engines: [
      'pollinations-flux-realism',
      'pollinations-flux-anime',
      'pollinations-flux-3d',
      'midjourney',
      'leonardo-ai',
      'ideogram-ai'
    ],
    icon: 'lightbulb',
    isPremium: true
  },
  {
    id: 'local-sdxl',
    name: 'Local + SDXL',
    description: 'Privacy-focused with local model and SDXL variants',
    engines: [
      'local-model',
      'stability-sd3',
      'dezgo-sdxl',
      'segmind-sdxl',
      'prodia-sdxl',
      'clipdrop-sdxl'
    ],
    icon: 'desktop'
  },
  {
    id: 'experimental',
    name: 'Experimental',
    description: 'Latest and emerging AI models for testing',
    engines: [
      'recraft-v3',
      'krea-ai',
      'freepik-mystic',
      'black-forest-flux-pro',
      'wombo-dream',
      'artbreeder-composer'
    ],
    icon: 'lightbulb'
  },
  {
    id: 'all-free',
    name: 'All Free Engines',
    description: 'Every free engine for maximum variety (39 engines)',
    engines: [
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
      'stablediffusion-web',
      'dreamstudio-free',
      'artbreeder',
      'pixelcut-ai',
      'imgcreator',
      'picfinder-ai',
      'clipdrop-sdxl',
      'huggingface-sdxl',
      'huggingface-playground',
      'segmind-sdxl',
      'segmind-ssd',
      'prodia-sdxl',
      'prodia-sd15',
      'deepai-text2img'
    ],
    icon: 'globe'
  }
]

const getPresetIcon = (icon: string) => {
  switch (icon) {
    case 'sparkle':
      return <Sparkle size={20} weight="fill" className="text-primary" />
    case 'lightning':
      return <Lightning size={20} weight="fill" className="text-yellow-500" />
    case 'dollar':
      return <CurrencyDollar size={20} weight="fill" className="text-green-500" />
    case 'globe':
      return <Globe size={20} weight="fill" className="text-blue-500" />
    case 'desktop':
      return <Desktop size={20} weight="fill" className="text-purple-500" />
    case 'lightbulb':
      return <Lightbulb size={20} weight="fill" className="text-orange-500" />
    default:
      return <Sparkle size={20} weight="fill" className="text-primary" />
  }
}

export function EnginePresets({ onSelectPreset, currentEngines }: EnginePresetsProps) {
  const isPresetActive = (preset: EnginePreset) => {
    return preset.engines.every(engine => currentEngines.includes(engine))
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-foreground">Quick Presets</h3>
        <Badge variant="secondary" className="text-xs">
          {ENGINE_PRESETS.length} presets
        </Badge>
      </div>

      <ScrollArea className="h-[400px] pr-3">
        <div className="space-y-2">
          {ENGINE_PRESETS.map((preset) => {
            const isActive = isPresetActive(preset)
            
            return (
              <Card
                key={preset.id}
                className={cn(
                  "group transition-all cursor-pointer hover:border-primary/50 hover:shadow-md",
                  isActive && "border-primary bg-primary/5"
                )}
                onClick={() => onSelectPreset(preset.engines)}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      {getPresetIcon(preset.icon || 'sparkle')}
                      <CardTitle className="text-sm font-semibold">
                        {preset.name}
                      </CardTitle>
                    </div>
                    <div className="flex items-center gap-1">
                      {preset.isPremium && (
                        <Badge variant="secondary" className="text-xs bg-amber-500/10 text-amber-600 border-amber-500/20">
                          <Sparkle size={10} weight="fill" className="mr-1" />
                          Premium
                        </Badge>
                      )}
                      <Badge variant="outline" className="text-xs">
                        {preset.engines.length}
                      </Badge>
                    </div>
                  </div>
                  <CardDescription className="text-xs mt-1">
                    {preset.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <Button
                    size="sm"
                    variant={isActive ? "secondary" : "outline"}
                    className={cn(
                      "w-full text-xs h-8",
                      isActive && "bg-primary/20 border-primary/30 text-primary hover:bg-primary/30"
                    )}
                  >
                    {isActive ? 'Currently Active' : 'Apply Preset'}
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </ScrollArea>
    </div>
  )
}
