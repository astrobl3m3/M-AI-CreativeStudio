import { useState, useRef } from 'react'
import { GenerationMode, GenerationParameters, Character, MusicParameters, SpeechParameters, ImageEngine, VideoEngine, CustomConnector } from '@/lib/types'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Slider } from '@/components/ui/slider'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Sparkle, Image as ImageIcon, Video, UploadSimple, X, CaretDown, CaretUp, MusicNote, Microphone, Play } from '@phosphor-icons/react'
import { toast } from 'sonner'
import { MusicPanel } from './MusicPanel'
import { SpeechPanel } from './SpeechPanel'
import { AnimationPanel } from './AnimationPanel'
import { EngineSelector } from '@/components/EngineSelector'
import { VideoEngineSelector } from '@/components/VideoEngineSelector'

interface GenerationPanelProps {
  mode: GenerationMode
  onModeChange: (mode: GenerationMode) => void
  selectedCharacter?: Character
  activeEngines: ImageEngine[]
  onEnginesChange: (engines: ImageEngine[]) => void
  activeVideoEngines?: VideoEngine[]
  onVideoEnginesChange?: (engines: VideoEngine[]) => void
  customConnectors?: CustomConnector[]
  onGenerate: (prompt: string, parameters: GenerationParameters) => void
  onGenerateMusic?: (prompt: string, parameters: MusicParameters) => void
  onGenerateSpeech?: (text: string, parameters: SpeechParameters) => void
  onAnimate?: (imageUrl: string, prompt: string, parameters: GenerationParameters) => void
  isGenerating: boolean
}

export function GenerationPanel({
  mode,
  onModeChange,
  selectedCharacter,
  activeEngines,
  onEnginesChange,
  activeVideoEngines,
  onVideoEnginesChange,
  customConnectors,
  onGenerate,
  onGenerateMusic,
  onGenerateSpeech,
  onAnimate,
  isGenerating,
}: GenerationPanelProps) {
  const [prompt, setPrompt] = useState('')
  const [style, setStyle] = useState('realistic')
  const [steps, setSteps] = useState([30])
  const [guidanceScale, setGuidanceScale] = useState([7.5])
  const [strength, setStrength] = useState([0.7])
  const [denoiseStrength, setDenoiseStrength] = useState([0.8])
  const [cfgScale, setCfgScale] = useState([7.5])
  const [referenceModel, setReferenceModel] = useState<'ip-adapter' | 'controlnet-tile' | 'face-fix' | 'none'>('none')
  const [negativePrompt, setNegativePrompt] = useState('')
  const [sourceImage, setSourceImage] = useState<string | null>(null)
  const [showAdvanced, setShowAdvanced] = useState(false)
  const [videoDuration, setVideoDuration] = useState([5])
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith('image/')) {
      toast.error('Please select a valid image file')
      return
    }

    if (file.size > 10 * 1024 * 1024) {
      toast.error('Image must be less than 10MB')
      return
    }

    const reader = new FileReader()
    reader.onload = (e) => {
      const result = e.target?.result as string
      setSourceImage(result)
      toast.success('Image attached successfully')
    }
    reader.onerror = () => {
      toast.error('Failed to read image file')
    }
    reader.readAsDataURL(file)
  }

  const handleRemoveSourceImage = () => {
    setSourceImage(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const handleGenerate = () => {
    if (!prompt.trim()) return

    const fullPrompt = selectedCharacter
      ? `${selectedCharacter.description}, ${prompt}`
      : prompt

    onGenerate(fullPrompt, {
      steps: steps[0],
      guidanceScale: guidanceScale[0],
      negativePrompt: negativePrompt || undefined,
      sourceImageUrl: sourceImage || undefined,
      strength: sourceImage ? strength[0] : undefined,
      denoiseStrength: denoiseStrength[0],
      cfgScale: cfgScale[0],
      referenceModel: referenceModel !== 'none' ? referenceModel : undefined,
      videoDuration: mode === 'video' ? videoDuration[0] : undefined,
    })
  }

  return (
    <div className="h-full flex flex-col">
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-2 mb-6">
          <Sparkle size={28} className="text-accent" weight="fill" />
          <h1 className="text-2xl font-semibold tracking-tight">AI Creative Studio</h1>
        </div>

        <div className="mb-4">
          <Label className="text-xs text-muted-foreground mb-2 block">
            {mode === 'video' ? 'Active Video Engines' : 'Active AI Engines'}
          </Label>
          {mode === 'video' && onVideoEnginesChange ? (
            <VideoEngineSelector
              selectedEngines={activeVideoEngines || ['pollinations-video']}
              onEnginesChange={onVideoEnginesChange}
            />
          ) : (
            <EngineSelector 
              selectedEngines={activeEngines}
              onEnginesChange={onEnginesChange}
              customConnectors={customConnectors}
            />
          )}
        </div>

        <Tabs value={mode} onValueChange={(v) => onModeChange(v as GenerationMode)}>
          <TabsList className="w-full grid grid-cols-5 text-xs">
            <TabsTrigger value="image" className="gap-1 flex-col py-2">
              <ImageIcon size={18} />
              <span className="hidden lg:inline">Image</span>
            </TabsTrigger>
            <TabsTrigger value="video" className="gap-1 flex-col py-2">
              <Video size={18} />
              <span className="hidden lg:inline">Video</span>
            </TabsTrigger>
            <TabsTrigger value="music" className="gap-1 flex-col py-2">
              <MusicNote size={18} />
              <span className="hidden lg:inline">Music</span>
            </TabsTrigger>
            <TabsTrigger value="speech" className="gap-1 flex-col py-2">
              <Microphone size={18} />
              <span className="hidden lg:inline">Speech</span>
            </TabsTrigger>
            <TabsTrigger value="animation" className="gap-1 flex-col py-2">
              <Play size={18} />
              <span className="hidden lg:inline">Animate</span>
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {(mode === 'music') && onGenerateMusic && (
        <MusicPanel onGenerate={onGenerateMusic} isGenerating={isGenerating} />
      )}

      {(mode === 'speech') && onGenerateSpeech && (
        <SpeechPanel onGenerate={onGenerateSpeech} isGenerating={isGenerating} />
      )}

      {(mode === 'animation') && onAnimate && (
        <AnimationPanel onAnimate={onAnimate} isGenerating={isGenerating} />
      )}

      {(mode === 'image' || mode === 'video') && (
        <>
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

          {mode === 'image' && (
            <div className="space-y-2">
              <Label>Source Image (Optional - for Image-to-Image)</Label>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                className="hidden"
                id="source-image-input"
              />
              
              {sourceImage ? (
                <Card className="p-3 relative">
                  <div className="flex gap-3">
                    <div className="w-20 h-20 rounded-md overflow-hidden flex-shrink-0 bg-muted">
                      <img
                        src={sourceImage}
                        alt="Source"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col justify-center">
                      <p className="text-sm font-medium mb-1">Source image attached</p>
                      <p className="text-xs text-muted-foreground">
                        The prompt will be applied to transform this image
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={handleRemoveSourceImage}
                      className="flex-shrink-0 h-8 w-8"
                    >
                      <X size={16} />
                    </Button>
                  </div>
                </Card>
              ) : (
                <Button
                  variant="outline"
                  className="w-full h-24 border-dashed hover:border-accent hover:bg-accent/5"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <div className="flex flex-col items-center gap-2">
                    <UploadSimple size={24} className="text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">
                      Click to attach an image
                    </span>
                  </div>
                </Button>
              )}
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="prompt">Scene Description</Label>
            <Textarea
              id="prompt"
              placeholder={
                mode === 'image'
                  ? sourceImage
                    ? 'Describe how to transform the attached image...\ne.g., turn into watercolor painting, add dramatic lighting, change to autumn setting'
                    : 'Describe the scene you want to create...\ne.g., standing in a magical forest, surrounded by glowing fireflies, sunset lighting'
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

          {mode === 'video' && (
            <div className="space-y-2">
              <div className="flex justify-between">
                <Label>Video Duration</Label>
                <span className="text-sm text-muted-foreground">{videoDuration[0]}s</span>
              </div>
              <Slider
                value={videoDuration}
                onValueChange={setVideoDuration}
                min={2}
                max={10}
                step={1}
              />
              <p className="text-xs text-muted-foreground">
                Length of the generated video clip in seconds
              </p>
            </div>
          )}

          {sourceImage && mode === 'image' && (
            <div className="space-y-2">
              <div className="flex justify-between">
                <Label>Transformation Strength</Label>
                <span className="text-sm text-muted-foreground">{strength[0].toFixed(2)}</span>
              </div>
              <Slider
                value={strength}
                onValueChange={setStrength}
                min={0.1}
                max={1}
                step={0.05}
              />
              <p className="text-xs text-muted-foreground">
                Lower values preserve more of the original image. Higher values allow more creative freedom.
              </p>
            </div>
          )}

          <div className="border-t border-border pt-4">
            <Button
              variant="ghost"
              className="w-full justify-between px-0 hover:bg-transparent"
              onClick={() => setShowAdvanced(!showAdvanced)}
            >
              <span className="text-sm font-medium">Advanced Parameters</span>
              {showAdvanced ? <CaretUp size={16} /> : <CaretDown size={16} />}
            </Button>

            {showAdvanced && (
              <div className="space-y-4 mt-4 pt-4 border-t border-border">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <Label>Denoise Strength</Label>
                    <span className="text-sm text-muted-foreground">{denoiseStrength[0].toFixed(2)}</span>
                  </div>
                  <Slider
                    value={denoiseStrength}
                    onValueChange={setDenoiseStrength}
                    min={0}
                    max={1}
                    step={0.05}
                  />
                  <p className="text-xs text-muted-foreground">
                    Controls noise reduction. Higher values produce cleaner images.
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between">
                    <Label>CFG Scale</Label>
                    <span className="text-sm text-muted-foreground">{cfgScale[0]}</span>
                  </div>
                  <Slider
                    value={cfgScale}
                    onValueChange={setCfgScale}
                    min={1}
                    max={20}
                    step={0.5}
                  />
                  <p className="text-xs text-muted-foreground">
                    Classifier-Free Guidance. Higher values follow the prompt more closely.
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="reference-model">Reference Model</Label>
                  <Select value={referenceModel} onValueChange={(v: any) => setReferenceModel(v)}>
                    <SelectTrigger id="reference-model">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">None</SelectItem>
                      <SelectItem value="ip-adapter">IP Adapter</SelectItem>
                      <SelectItem value="controlnet-tile">ControlNet Tile</SelectItem>
                      <SelectItem value="face-fix">Face Fix</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-muted-foreground">
                    {referenceModel === 'ip-adapter' && 'Preserves style and composition from reference'}
                    {referenceModel === 'controlnet-tile' && 'Maintains structure and details from source'}
                    {referenceModel === 'face-fix' && 'Enhances facial features and consistency'}
                    {referenceModel === 'none' && 'No reference model applied'}
                  </p>
                </div>
              </div>
            )}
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
        </>
      )}
    </div>
  )
}
