import { useState } from 'react'
import { AISettings, ImageModel, VideoModel, MusicModel, SpeechModel, AnimationModel, CustomConnector } from '@/lib/types'
import { getModelDisplayName } from '@/lib/ai-service'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { Gear, Image, Video, MusicNote, Microphone, CloudArrowUp, Key, Play, Plug } from '@phosphor-icons/react'
import { CustomConnectorManager } from '@/components/CustomConnectorManager'
import { toast } from 'sonner'

interface SettingsDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  settings: AISettings
  onSave: (settings: AISettings) => void
}

export function SettingsDialog({ open, onOpenChange, settings, onSave }: SettingsDialogProps) {
  const [localSettings, setLocalSettings] = useState<AISettings>(settings)

  const handleSave = () => {
    onSave(localSettings)
    toast.success('Settings saved successfully')
    onOpenChange(false)
  }

  const updateSetting = <K extends keyof AISettings>(key: K, value: AISettings[K]) => {
    setLocalSettings(prev => ({ ...prev, [key]: value }))
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <Gear size={24} className="text-primary" weight="fill" />
            <DialogTitle>AI Model Settings</DialogTitle>
          </div>
          <DialogDescription>
            Configure AI models, engines, and API connections for content generation
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <Card className="p-4 bg-accent/5 border-accent/20">
            <div className="flex items-start gap-3">
              <CloudArrowUp size={24} className="text-accent flex-shrink-0 mt-1" weight="fill" />
              <div>
                <h3 className="font-medium mb-1">Vertex AI Integration</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  Connect to Google Cloud Vertex AI for production-grade generative AI models
                </p>
                <div className="flex items-center gap-3">
                  <Switch
                    id="vertex-ai"
                    checked={localSettings.useVertexAI}
                    onCheckedChange={(checked) => updateSetting('useVertexAI', checked)}
                  />
                  <Label htmlFor="vertex-ai" className="cursor-pointer">
                    Enable Vertex AI
                  </Label>
                  {localSettings.useVertexAI && (
                    <Badge variant="secondary" className="bg-accent/20 text-accent-foreground">
                      Active
                    </Badge>
                  )}
                </div>
              </div>
            </div>
          </Card>

          {localSettings.useVertexAI && (
            <div className="space-y-2">
              <Label htmlFor="vertex-project">Vertex AI Project ID</Label>
              <Input
                id="vertex-project"
                type="text"
                placeholder="your-gcp-project-id"
                value={localSettings.vertexProjectId || ''}
                onChange={(e) => updateSetting('vertexProjectId', e.target.value)}
              />
              <p className="text-xs text-muted-foreground">
                Your Google Cloud Platform project ID for Vertex AI
              </p>
            </div>
          )}

          <Separator />

          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Image size={20} className="text-primary" weight="fill" />
              <h3 className="font-semibold">Image Generation Model</h3>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="image-model">Active Model</Label>
              <Select 
                value={localSettings.imageModel} 
                onValueChange={(value: ImageModel) => updateSetting('imageModel', value)}
              >
                <SelectTrigger id="image-model">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="imagen-3">
                    <div className="flex flex-col items-start">
                      <span>Imagen 3</span>
                      <span className="text-xs text-muted-foreground">Google's advanced image model</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="imagen-4">
                    <div className="flex flex-col items-start">
                      <span>Imagen 4</span>
                      <span className="text-xs text-muted-foreground">Latest generation (Beta)</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="gemini-2.5-flash">
                    <div className="flex flex-col items-start">
                      <span>Gemini 2.5 Flash</span>
                      <span className="text-xs text-muted-foreground">Fast, multimodal generation</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="flux-1.1-pro">
                    <div className="flex flex-col items-start">
                      <span>Flux 1.1 Pro</span>
                      <span className="text-xs text-muted-foreground">High-quality open model</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="flux-schnell">
                    <div className="flex flex-col items-start">
                      <span>Flux Schnell</span>
                      <span className="text-xs text-muted-foreground">Fast generation</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="stable-diffusion-3">
                    <div className="flex flex-col items-start">
                      <span>Stable Diffusion 3</span>
                      <span className="text-xs text-muted-foreground">Community favorite</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="virtual-try-on">
                    <div className="flex flex-col items-start">
                      <span>Virtual Try-On</span>
                      <span className="text-xs text-muted-foreground">Fashion & product visualization</span>
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span>Currently using:</span>
                <Badge variant="outline">{getModelDisplayName(localSettings.imageModel)}</Badge>
              </div>
            </div>
          </div>

          <Separator />

          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Video size={20} className="text-primary" weight="fill" />
              <h3 className="font-semibold">Video Generation Model</h3>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="video-model">Active Model</Label>
              <Select 
                value={localSettings.videoModel} 
                onValueChange={(value: VideoModel) => updateSetting('videoModel', value)}
              >
                <SelectTrigger id="video-model">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="veo-2">
                    <div className="flex flex-col items-start">
                      <span>Veo 2</span>
                      <span className="text-xs text-muted-foreground">High-quality video generation</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="veo-3">
                    <div className="flex flex-col items-start">
                      <span>Veo 3</span>
                      <span className="text-xs text-muted-foreground">Next-gen video (Beta)</span>
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span>Currently using:</span>
                <Badge variant="outline">{getModelDisplayName(localSettings.videoModel)}</Badge>
              </div>
            </div>
          </div>

          <Separator />

          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <MusicNote size={20} className="text-primary" weight="fill" />
              <h3 className="font-semibold">Music Generation Model</h3>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="music-model">Active Model</Label>
              <Select 
                value={localSettings.musicModel} 
                onValueChange={(value: MusicModel) => updateSetting('musicModel', value)}
              >
                <SelectTrigger id="music-model">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="lyria">
                    <div className="flex flex-col items-start">
                      <span>Lyria</span>
                      <span className="text-xs text-muted-foreground">Google DeepMind's music AI</span>
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Separator />

          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Microphone size={20} className="text-primary" weight="fill" />
              <h3 className="font-semibold">Speech Generation Model</h3>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="speech-model">Active Model</Label>
              <Select 
                value={localSettings.speechModel} 
                onValueChange={(value: SpeechModel) => updateSetting('speechModel', value)}
              >
                <SelectTrigger id="speech-model">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="chirp-3-hd">
                    <div className="flex flex-col items-start">
                      <span>Chirp 3 HD</span>
                      <span className="text-xs text-muted-foreground">High-fidelity voice synthesis</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="gemini-tts">
                    <div className="flex flex-col items-start">
                      <span>Gemini TTS</span>
                      <span className="text-xs text-muted-foreground">Gemini text-to-speech</span>
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Separator />

          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Play size={20} className="text-primary" weight="fill" />
              <h3 className="font-semibold">Animation Model</h3>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="animation-model">Active Model</Label>
              <Select 
                value={localSettings.animationModel} 
                onValueChange={(value: AnimationModel) => updateSetting('animationModel', value)}
              >
                <SelectTrigger id="animation-model">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="grok-animation">
                    <div className="flex flex-col items-start">
                      <span>Grok Animation</span>
                      <span className="text-xs text-muted-foreground">Image-to-video animation</span>
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Separator />

          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Key size={20} className="text-primary" weight="fill" />
              <h3 className="font-semibold">API Keys</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              Add API keys to enable additional image generation engines
            </p>

            <div className="grid grid-cols-1 gap-4">
              <div className="space-y-2">
                <Label htmlFor="replicate-key">Replicate API Key</Label>
                <Input
                  id="replicate-key"
                  type="password"
                  placeholder="r8_..."
                  value={localSettings.replicateApiKey || ''}
                  onChange={(e) => updateSetting('replicateApiKey', e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="fal-key">Fal.ai API Key</Label>
                <Input
                  id="fal-key"
                  type="password"
                  placeholder="Enter Fal.ai API key"
                  value={localSettings.falApiKey || ''}
                  onChange={(e) => updateSetting('falApiKey', e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="together-key">Together AI API Key</Label>
                <Input
                  id="together-key"
                  type="password"
                  placeholder="Enter Together AI API key"
                  value={localSettings.togetherApiKey || ''}
                  onChange={(e) => updateSetting('togetherApiKey', e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="huggingface-key">Hugging Face API Key</Label>
                <Input
                  id="huggingface-key"
                  type="password"
                  placeholder="hf_..."
                  value={localSettings.huggingfaceApiKey || ''}
                  onChange={(e) => updateSetting('huggingfaceApiKey', e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="stability-key">Stability AI API Key</Label>
                <Input
                  id="stability-key"
                  type="password"
                  placeholder="sk-..."
                  value={localSettings.stabilityApiKey || ''}
                  onChange={(e) => updateSetting('stabilityApiKey', e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="segmind-key">Segmind API Key</Label>
                <Input
                  id="segmind-key"
                  type="password"
                  placeholder="Enter Segmind API key"
                  value={localSettings.segmindApiKey || ''}
                  onChange={(e) => updateSetting('segmindApiKey', e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="prodia-key">Prodia API Key</Label>
                <Input
                  id="prodia-key"
                  type="password"
                  placeholder="Enter Prodia API key"
                  value={localSettings.prodiaApiKey || ''}
                  onChange={(e) => updateSetting('prodiaApiKey', e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="deepai-key">DeepAI API Key</Label>
                <Input
                  id="deepai-key"
                  type="password"
                  placeholder="Enter DeepAI API key"
                  value={localSettings.deepaiApiKey || ''}
                  onChange={(e) => updateSetting('deepaiApiKey', e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="gemini-key">Gemini API Key</Label>
                <Input
                  id="gemini-key"
                  type="password"
                  placeholder="Enter your Gemini API key"
                  value={localSettings.geminiApiKey || ''}
                  onChange={(e) => updateSetting('geminiApiKey', e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="grok-key">Grok API Key</Label>
                <Input
                  id="grok-key"
                  type="password"
                  placeholder="Enter your Grok API key"
                  value={localSettings.grokApiKey || ''}
                  onChange={(e) => updateSetting('grokApiKey', e.target.value)}
                />
              </div>
            </div>
          </div>

          <Separator />

          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Plug size={20} className="text-primary" weight="fill" />
              <h3 className="font-semibold">Custom Connectors</h3>
            </div>
            <CustomConnectorManager
              connectors={localSettings.customConnectors || []}
              onConnectorsChange={(connectors) => updateSetting('customConnectors', connectors)}
            />
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-4 border-t">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSave}>
            Save Settings
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
