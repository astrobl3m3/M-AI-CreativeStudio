import { useState } from 'react'
import { GenerationMode, GenerationParameters, Character } from '@/lib/types'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Slider } from '@/components/ui/slider'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Sparkle, Image as ImageIcon, Video } from '@phosphor-icons/react'

interface GenerationPanelProps {
  mode: GenerationMode
  onModeChange: (mode: GenerationMode) => void
  selectedCharacter?: Character
  onGenerate: (prompt: string, parameters: GenerationParameters) => void
  isGenerating: boolean
}

export function GenerationPanel({
  mode,
  onModeChange,
  selectedCharacter,
  onGenerate,
  isGenerating,
}: GenerationPanelProps) {
  const [prompt, setPrompt] = useState('')
  const [style, setStyle] = useState('realistic')
  const [steps, setSteps] = useState([30])
  const [guidanceScale, setGuidanceScale] = useState([7.5])
  const [negativePrompt, setNegativePrompt] = useState('')

  const handleGenerate = () => {
    if (!prompt.trim()) return

    const fullPrompt = selectedCharacter
      ? `${selectedCharacter.description}, ${prompt}`
      : prompt

    onGenerate(fullPrompt, {
      steps: steps[0],
      guidanceScale: guidanceScale[0],
      negativePrompt: negativePrompt || undefined,
    })
  }

  return (
    <div className="h-full flex flex-col">
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-2 mb-6">
          <Sparkle size={28} className="text-accent" weight="fill" />
          <h1 className="text-2xl font-semibold tracking-tight">AI Creative Studio</h1>
        </div>

        <Tabs value={mode} onValueChange={(v) => onModeChange(v as GenerationMode)}>
          <TabsList className="w-full grid grid-cols-2">
            <TabsTrigger value="image" className="gap-2">
              <ImageIcon size={18} />
              Image Generation
            </TabsTrigger>
            <TabsTrigger value="video" className="gap-2">
              <Video size={18} />
              Video Generation
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="p-6 space-y-6">
          {selectedCharacter && (
            <Card className="p-4 bg-accent/5 border-accent/20">
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 rounded-md overflow-hidden flex-shrink-0">
                  <img
                    src={selectedCharacter.referenceImageUrl}
                    alt={selectedCharacter.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-medium">Using Character:</span>
                    <Badge variant="secondary" className="bg-accent/20 text-accent-foreground">
                      {selectedCharacter.name}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-2">
                    {selectedCharacter.description}
                  </p>
                </div>
              </div>
            </Card>
          )}

          <div className="space-y-2">
            <Label htmlFor="prompt">Scene Description</Label>
            <Textarea
              id="prompt"
              placeholder={
                mode === 'image'
                  ? 'Describe the scene you want to create...\ne.g., standing in a magical forest, surrounded by glowing fireflies, sunset lighting'
                  : 'Describe the motion and scene...\ne.g., walking forward through a foggy landscape, camera following'
              }
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              rows={5}
              className="resize-none"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="style">Style</Label>
            <Select value={style} onValueChange={setStyle}>
              <SelectTrigger id="style">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="realistic">Realistic</SelectItem>
                <SelectItem value="cinematic">Cinematic</SelectItem>
                <SelectItem value="anime">Anime</SelectItem>
                <SelectItem value="illustration">Illustration</SelectItem>
                <SelectItem value="3d-render">3D Render</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between">
              <Label>Steps</Label>
              <span className="text-sm text-muted-foreground">{steps[0]}</span>
            </div>
            <Slider
              value={steps}
              onValueChange={setSteps}
              min={10}
              max={50}
              step={1}
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between">
              <Label>Guidance Scale</Label>
              <span className="text-sm text-muted-foreground">{guidanceScale[0]}</span>
            </div>
            <Slider
              value={guidanceScale}
              onValueChange={setGuidanceScale}
              min={1}
              max={20}
              step={0.5}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="negative-prompt">Negative Prompt (Optional)</Label>
            <Textarea
              id="negative-prompt"
              placeholder="What to avoid in the generation..."
              value={negativePrompt}
              onChange={(e) => setNegativePrompt(e.target.value)}
              rows={2}
              className="resize-none"
            />
          </div>
        </div>
      </div>

      <div className="p-6 border-t border-border">
        <Button
          onClick={handleGenerate}
          disabled={!prompt.trim() || isGenerating}
          className="w-full h-12 text-base font-medium"
          size="lg"
        >
          {isGenerating ? (
            <>
              <Sparkle className="animate-pulse" size={20} weight="fill" />
              Generating...
            </>
          ) : (
            <>
              <Sparkle size={20} weight="fill" />
              Generate {mode === 'image' ? 'Image' : 'Video'}
            </>
          )}
        </Button>
      </div>
    </div>
  )
}
