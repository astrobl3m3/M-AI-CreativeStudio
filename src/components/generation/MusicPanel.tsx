import { useState } from 'react'
import { MusicParameters } from '@/lib/types'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Slider } from '@/components/ui/slider'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Card } from '@/components/ui/card'
import { MusicNote, CaretDown, CaretUp } from '@phosphor-icons/react'

interface MusicPanelProps {
  onGenerate: (prompt: string, parameters: MusicParameters) => void
  isGenerating: boolean
}

export function MusicPanel({ onGenerate, isGenerating }: MusicPanelProps) {
  const [prompt, setPrompt] = useState('')
  const [duration, setDuration] = useState([30])
  const [tempo, setTempo] = useState([120])
  const [mood, setMood] = useState('uplifting')
  const [genre, setGenre] = useState('ambient')
  const [showAdvanced, setShowAdvanced] = useState(false)

  const handleGenerate = () => {
    if (!prompt.trim()) return

    const parameters: MusicParameters = {
      duration: duration[0],
      tempo: tempo[0],
      mood,
      genre,
    }

    onGenerate(prompt, parameters)
  }

  return (
    <div className="h-full flex flex-col">
      <div className="p-6 space-y-6 flex-1 overflow-y-auto">
        <div>
          <h2 className="text-xl font-semibold mb-2 flex items-center gap-2">
            <MusicNote size={24} weight="fill" className="text-accent" />
            Music Generation
          </h2>
          <p className="text-sm text-muted-foreground">
            Generate background music and soundtracks with Lyria
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="music-prompt">Music Description</Label>
          <Textarea
            id="music-prompt"
            placeholder="Describe the music you want to generate... (e.g., 'Uplifting cinematic music with strings and piano')"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            rows={4}
            disabled={isGenerating}
          />
        </div>

        <div className="space-y-2">
          <Label>Duration: {duration}s</Label>
          <Slider
            value={duration}
            onValueChange={setDuration}
            min={10}
            max={120}
            step={5}
            disabled={isGenerating}
          />
          <p className="text-xs text-muted-foreground">
            Generate music from 10 to 120 seconds
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="mood">Mood</Label>
            <Select value={mood} onValueChange={setMood} disabled={isGenerating}>
              <SelectTrigger id="mood">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="uplifting">Uplifting</SelectItem>
                <SelectItem value="calm">Calm</SelectItem>
                <SelectItem value="energetic">Energetic</SelectItem>
                <SelectItem value="dark">Dark</SelectItem>
                <SelectItem value="romantic">Romantic</SelectItem>
                <SelectItem value="mysterious">Mysterious</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="genre">Genre</Label>
            <Select value={genre} onValueChange={setGenre} disabled={isGenerating}>
              <SelectTrigger id="genre">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ambient">Ambient</SelectItem>
                <SelectItem value="cinematic">Cinematic</SelectItem>
                <SelectItem value="electronic">Electronic</SelectItem>
                <SelectItem value="classical">Classical</SelectItem>
                <SelectItem value="jazz">Jazz</SelectItem>
                <SelectItem value="rock">Rock</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <Card
          className="p-3 cursor-pointer hover:bg-muted/50 transition-colors"
          onClick={() => setShowAdvanced(!showAdvanced)}
        >
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Advanced Settings</span>
            {showAdvanced ? <CaretUp size={16} /> : <CaretDown size={16} />}
          </div>
        </Card>

        {showAdvanced && (
          <div className="space-y-4 pb-4">
            <div className="space-y-2">
              <Label>Tempo (BPM): {tempo}</Label>
              <Slider
                value={tempo}
                onValueChange={setTempo}
                min={60}
                max={180}
                step={5}
                disabled={isGenerating}
              />
              <p className="text-xs text-muted-foreground">
                Beats per minute (60 = slow, 180 = fast)
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="p-6 border-t border-border">
        <Button
          onClick={handleGenerate}
          disabled={isGenerating || !prompt.trim()}
          className="w-full gap-2"
          size="lg"
        >
          <MusicNote size={20} weight="fill" />
          {isGenerating ? 'Generating Music...' : 'Generate Music'}
        </Button>
      </div>
    </div>
  )
}
