import { useState } from 'react'
import { ImageEngine } from '@/lib/types'
import { getEngineDisplayName } from '@/lib/ai-service'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { CaretDown, Engine } from '@phosphor-icons/react'

interface EngineSelectorProps {
  selectedEngines: ImageEngine[]
  onEnginesChange: (engines: ImageEngine[]) => void
}

const AVAILABLE_ENGINES: ImageEngine[] = [
  'pollinations-flux',
  'pollinations-turbo',
  'pollinations-flux-realism',
  'pollinations-flux-anime',
  'pollinations-flux-3d',
  'pollinations-flux-cablyai',
  'pollinations-flux-pro',
  'replicate-flux-schnell',
  'fal-flux-dev',
  'together-flux-schnell',
]

export function EngineSelector({ selectedEngines, onEnginesChange }: EngineSelectorProps) {
  const [open, setOpen] = useState(false)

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
                ? getEngineDisplayName(selectedEngines[0])
                : `${selectedEngines.length} Engines Selected`
              }
            </span>
          </div>
          <CaretDown size={14} />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80 p-0" align="start">
        <div className="p-3 border-b border-border">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-semibold">Active AI Engines</h4>
            <Badge variant="secondary" className="text-xs">
              {selectedEngines.length} selected
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            Each selected engine will generate an image
          </p>
        </div>
        <div className="p-2 max-h-[400px] overflow-y-auto">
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
                {getEngineDisplayName(engine)}
              </Label>
            </div>
          ))}
        </div>
        <div className="p-3 border-t border-border bg-muted/30">
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              className="flex-1"
              onClick={() => {
                onEnginesChange(AVAILABLE_ENGINES)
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
        </div>
      </PopoverContent>
    </Popover>
  )
}
