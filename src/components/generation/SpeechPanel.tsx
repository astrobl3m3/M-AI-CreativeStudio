import { useState } from 'react'
import { SpeechParameters } from '@/lib/types'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Slider } from '@/components/ui/slider'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Card } from '@/components/ui/card'
import { Microphone, CaretDown, CaretUp } from '@phosphor-icons/react'

interface SpeechPanelProps {
  onGenerate: (text: string, parameters: SpeechParameters) => void
  isGenerating: boolean
}

export function SpeechPanel({ onGenerate, isGenerating }: SpeechPanelProps) {
  const [text, setText] = useState('')
  const [voice, setVoice] = useState('neutral')
  const [language, setLanguage] = useState('en-US')
  const [speed, setSpeed] = useState([1.0])
  const [pitch, setPitch] = useState([1.0])
  const [showAdvanced, setShowAdvanced] = useState(false)

  const handleGenerate = () => {
    if (!text.trim()) return

    const parameters: SpeechParameters = {
      voice,
      language,
      speed: speed[0],
      pitch: pitch[0],
    }

    onGenerate(text, parameters)
  }

  return (
    <div className="h-full flex flex-col">
      <div className="p-6 space-y-6 flex-1 overflow-y-auto">
        <div>
          <h2 className="text-xl font-semibold mb-2 flex items-center gap-2">
            <Microphone size={24} weight="fill" className="text-accent" />
            Speech Synthesis
          </h2>
          <p className="text-sm text-muted-foreground">
            Generate natural voiceovers with Chirp 3 HD or Gemini TTS
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="speech-text">Text to Speak</Label>
          <Textarea
            id="speech-text"
            placeholder="Enter the text you want to convert to speech..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={6}
            disabled={isGenerating}
          />
          <p className="text-xs text-muted-foreground">
            {text.length} characters
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="voice">Voice Style</Label>
            <Select value={voice} onValueChange={setVoice} disabled={isGenerating}>
              <SelectTrigger id="voice">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="neutral">Neutral</SelectItem>
                <SelectItem value="friendly">Friendly</SelectItem>
                <SelectItem value="professional">Professional</SelectItem>
                <SelectItem value="warm">Warm</SelectItem>
                <SelectItem value="energetic">Energetic</SelectItem>
                <SelectItem value="calm">Calm</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="language">Language</Label>
            <Select value={language} onValueChange={setLanguage} disabled={isGenerating}>
              <SelectTrigger id="language">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="en-US">English (US)</SelectItem>
                <SelectItem value="en-GB">English (UK)</SelectItem>
                <SelectItem value="es-ES">Spanish</SelectItem>
                <SelectItem value="fr-FR">French</SelectItem>
                <SelectItem value="de-DE">German</SelectItem>
                <SelectItem value="it-IT">Italian</SelectItem>
                <SelectItem value="pt-BR">Portuguese (BR)</SelectItem>
                <SelectItem value="ja-JP">Japanese</SelectItem>
                <SelectItem value="ko-KR">Korean</SelectItem>
                <SelectItem value="zh-CN">Chinese (Simplified)</SelectItem>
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
              <Label>Speed: {speed[0].toFixed(1)}x</Label>
              <Slider
                value={speed}
                onValueChange={setSpeed}
                min={0.5}
                max={2.0}
                step={0.1}
                disabled={isGenerating}
              />
              <p className="text-xs text-muted-foreground">
                Speech rate multiplier (0.5x = slower, 2.0x = faster)
              </p>
            </div>

            <div className="space-y-2">
              <Label>Pitch: {pitch[0].toFixed(1)}x</Label>
              <Slider
                value={pitch}
                onValueChange={setPitch}
                min={0.5}
                max={2.0}
                step={0.1}
                disabled={isGenerating}
              />
              <p className="text-xs text-muted-foreground">
                Voice pitch multiplier (0.5x = lower, 2.0x = higher)
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="p-6 border-t border-border">
        <Button
          onClick={handleGenerate}
          disabled={isGenerating || !text.trim()}
          className="w-full gap-2"
          size="lg"
        >
          <Microphone size={20} weight="fill" />
          {isGenerating ? 'Generating Speech...' : 'Generate Speech'}
        </Button>
      </div>
    </div>
  )
}
