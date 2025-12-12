import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Separator } from '@/components/ui/separator'
import { CaretDown, Sparkle, Video } from '@phosphor-icons/react'
import { VideoEngine } from '@/lib/types'
import { getVideoEngineDisplayName } from '@/lib/ai-service'

interface VideoEngineSelectorProps {
  selectedEngines: VideoEngine[]
  onEnginesChange: (engines: VideoEngine[]) => void
}

const freeEngines: VideoEngine[] = [
  'pollinations-video',
  'fal-animatediff',
]

const apiEngines: VideoEngine[] = [
  'replicate-zeroscope',
  'replicate-stable-video',
  'stability-stable-video',
  'runway-gen2',
  'luma-dream-machine',
  'haiper-video',
  'genmo-replay',
  'pika-labs',
]

export function VideoEngineSelector({
  selectedEngines,
  onEnginesChange
}: VideoEngineSelectorProps) {
  const [open, setOpen] = useState(false)

  const toggleEngine = (engine: VideoEngine) => {
    if (selectedEngines.includes(engine)) {
      const filtered = selectedEngines.filter(e => e !== engine)
      if (filtered.length > 0) {
        onEnginesChange(filtered)
      }
    } else {
      onEnginesChange([...selectedEngines, engine])
    }
  }

  const selectAll = () => {
    onEnginesChange([...freeEngines, ...apiEngines])
  }

  const selectOnlyFree = () => {
    onEnginesChange([...freeEngines])
  }

  const reset = () => {
    onEnginesChange(['pollinations-video'])
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className="w-full justify-between gap-2 h-auto py-2"
        >
          <div className="flex items-center gap-2 flex-1">
            <Video size={18} weight="fill" className="text-primary" />
            <div className="flex flex-col items-start">
              <span className="text-sm font-medium">Video Engines</span>
              <span className="text-xs text-muted-foreground">
                {selectedEngines.length} selected
              </span>
            </div>
          </div>
          <CaretDown size={16} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
        </Button>
      </PopoverTrigger>

      <PopoverContent className="w-[400px] p-0" align="start">
        <div className="p-4 space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="font-semibold text-sm">Select Video Engines</h4>
            <Badge variant="secondary">{selectedEngines.length} active</Badge>
          </div>

          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={selectAll}
              className="flex-1 text-xs"
            >
              Select All
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={selectOnlyFree}
              className="flex-1 text-xs"
            >
              Free Only
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={reset}
              className="flex-1 text-xs"
            >
              Reset
            </Button>
          </div>
        </div>

        <Separator />

        <div className="max-h-[400px] overflow-y-auto">
          <div className="p-4 space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground uppercase">
              <Video size={14} weight="fill" />
              Free Engines
            </div>
            
            <div className="space-y-2">
              {freeEngines.map((engine) => (
                <label
                  key={engine}
                  className="flex items-start gap-3 p-2 rounded-lg hover:bg-muted/50 cursor-pointer transition-colors"
                >
                  <Checkbox
                    checked={selectedEngines.includes(engine)}
                    onCheckedChange={() => toggleEngine(engine)}
                    className="mt-0.5"
                  />
                  <div className="flex-1">
                    <div className="text-sm font-medium">{getVideoEngineDisplayName(engine)}</div>
                    <div className="text-xs text-muted-foreground">
                      {engine === 'pollinations-video' && 'Simple video generation'}
                      {engine === 'fal-animatediff' && 'AnimateDiff animation engine'}
                    </div>
                  </div>
                </label>
              ))}
            </div>
          </div>

          <Separator />

          <div className="p-4 space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground uppercase">
              <Sparkle size={14} weight="fill" />
              API-Based Engines
            </div>
            
            <div className="space-y-2">
              {apiEngines.map((engine) => (
                <label
                  key={engine}
                  className="flex items-start gap-3 p-2 rounded-lg hover:bg-muted/50 cursor-pointer transition-colors"
                >
                  <Checkbox
                    checked={selectedEngines.includes(engine)}
                    onCheckedChange={() => toggleEngine(engine)}
                    className="mt-0.5"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">{getVideoEngineDisplayName(engine)}</span>
                      <Badge variant="outline" className="text-[10px] px-1.5 py-0">API</Badge>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {engine === 'replicate-zeroscope' && 'Zeroscope V2 XL model'}
                      {engine === 'replicate-stable-video' && 'Stable Video Diffusion'}
                      {engine === 'stability-stable-video' && 'Stability AI video generation'}
                      {engine === 'runway-gen2' && 'Runway Gen-2 advanced video'}
                      {engine === 'luma-dream-machine' && 'Luma Labs Dream Machine'}
                      {engine === 'haiper-video' && 'Haiper AI video generation'}
                      {engine === 'genmo-replay' && 'Genmo Replay video model'}
                      {engine === 'pika-labs' && 'Pika Labs video generation'}
                    </div>
                  </div>
                </label>
              ))}
            </div>
          </div>
        </div>

        <Separator />

        <div className="p-4">
          <p className="text-xs text-muted-foreground">
            API-based engines require API keys configured in Settings. Only the first selected engine will be used for generation.
          </p>
        </div>
      </PopoverContent>
    </Popover>
  )
}
