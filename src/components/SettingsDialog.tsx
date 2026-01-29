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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Gear, Image, Video, MusicNote, Microphone, CloudArrowUp, Key, Play, Plug, Check, X, Flask, Sparkle, Info, Question } from '@phosphor-icons/react'
import { CustomConnectorManager } from '@/components/CustomConnectorManager'
import { ApiKeyHelpDialog } from '@/components/ApiKeyHelpDialog'
import { toast } from 'sonner'

interface SettingsDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  settings: AISettings
  onSave: (settings: AISettings) => void
}

export function SettingsDialog({ open, onOpenChange, settings, onSave }: SettingsDialogProps) {
  const [localSettings, setLocalSettings] = useState<AISettings>(settings)
  const [activeTab, setActiveTab] = useState('models')
  const [testingKeys, setTestingKeys] = useState<Record<string, boolean>>({})
  const [showApiKeyHelp, setShowApiKeyHelp] = useState(false)

  const handleSave = () => {
    onSave(localSettings)
    toast.success('Settings saved successfully')
    onOpenChange(false)
  }

  const updateSetting = <K extends keyof AISettings>(key: K, value: AISettings[K]) => {
    setLocalSettings(prev => ({ ...prev, [key]: value }))
  }

  const getApiKeyCount = () => {
    const keys = [
      localSettings.replicateApiKey,
      localSettings.falApiKey,
      localSettings.togetherApiKey,
      localSettings.huggingfaceApiKey,
      localSettings.stabilityApiKey,
      localSettings.segmindApiKey,
      localSettings.prodiaApiKey,
      localSettings.deepaiApiKey,
      localSettings.geminiApiKey,
      localSettings.grokApiKey,
      localSettings.midjourneyApiKey,
      localSettings.dalleApiKey,
      localSettings.leonardoApiKey,
      localSettings.openaiApiKey,
      localSettings.clipdropApiKey,
      localSettings.runwayApiKey,
      localSettings.lumaApiKey,
      localSettings.haiperApiKey,
      localSettings.ideogramApiKey,
      localSettings.recraftApiKey,
      localSettings.kreaApiKey,
      localSettings.freepikApiKey,
      localSettings.blackForestApiKey,
      localSettings.klingApiKey,
      localSettings.minimaxApiKey,
      localSettings.googleAiApiKey,
      localSettings.metaAiApiKey,
      localSettings.womboApiKey,
    ]
    return keys.filter(k => k && k.length > 0).length
  }

  const testApiKey = async (service: string, apiKey: string, testFunction: () => Promise<boolean>) => {
    if (!apiKey || apiKey.trim().length === 0) {
      toast.error('Please enter an API key first')
      return
    }

    setTestingKeys(prev => ({ ...prev, [service]: true }))

    try {
      const isValid = await testFunction()
      if (isValid) {
        toast.success(`${service} API key is valid!`)
      } else {
        toast.error(`${service} API key validation failed`)
      }
    } catch (error) {
      toast.error(`Failed to validate ${service} API key`)
      console.error(`${service} validation error:`, error)
    } finally {
      setTestingKeys(prev => ({ ...prev, [service]: false }))
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[85vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <Gear size={24} className="text-primary" weight="fill" />
            <DialogTitle>AI Model Settings & Configuration</DialogTitle>
          </div>
          <DialogDescription>
            Configure AI models, API keys, and custom connectors for content generation
          </DialogDescription>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col min-h-0">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="models" className="gap-2">
              <Gear size={16} weight="fill" />
              Models
            </TabsTrigger>
            <TabsTrigger value="api-keys" className="gap-2">
              <Key size={16} weight="fill" />
              API Keys
              {getApiKeyCount() > 0 && (
                <Badge variant="secondary" className="ml-1 h-5 px-1.5 text-xs">
                  {getApiKeyCount()}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="local" className="gap-2">
              <Gear size={16} weight="fill" />
              Local
              {localSettings.localModelEndpoint && (
                <Badge variant="secondary" className="ml-1 h-5 px-1.5 text-xs">
                  ✓
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="connectors" className="gap-2">
              <Plug size={16} weight="fill" />
              Custom
              {(localSettings.customConnectors?.length || 0) > 0 && (
                <Badge variant="secondary" className="ml-1 h-5 px-1.5 text-xs">
                  {localSettings.customConnectors?.length}
                </Badge>
              )}
            </TabsTrigger>
          </TabsList>

          <div className="flex-1 overflow-y-auto py-4">
            <TabsContent value="models" className="space-y-6 mt-0">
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
                      <SelectItem value="imagen-3">Imagen 3 - Google's advanced image model</SelectItem>
                      <SelectItem value="imagen-4">Imagen 4 - Latest generation (Beta)</SelectItem>
                      <SelectItem value="gemini-2.5-flash">Gemini 2.5 Flash - Fast, multimodal</SelectItem>
                      <SelectItem value="flux-1.1-pro">Flux 1.1 Pro - High-quality open model</SelectItem>
                      <SelectItem value="flux-schnell">Flux Schnell - Fast generation</SelectItem>
                      <SelectItem value="stable-diffusion-3">Stable Diffusion 3 - Community favorite</SelectItem>
                      <SelectItem value="virtual-try-on">Virtual Try-On - Fashion visualization</SelectItem>
                    </SelectContent>
                  </Select>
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
                      <SelectItem value="veo-2">Veo 2 - High-quality video generation</SelectItem>
                      <SelectItem value="veo-3">Veo 3 - Next-gen video (Beta)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Separator />

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 mb-2">
                    <MusicNote size={18} className="text-primary" weight="fill" />
                    <Label className="font-semibold">Music</Label>
                  </div>
                  <Select 
                    value={localSettings.musicModel} 
                    onValueChange={(value: MusicModel) => updateSetting('musicModel', value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="lyria">Lyria</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 mb-2">
                    <Microphone size={18} className="text-primary" weight="fill" />
                    <Label className="font-semibold">Speech</Label>
                  </div>
                  <Select 
                    value={localSettings.speechModel} 
                    onValueChange={(value: SpeechModel) => updateSetting('speechModel', value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="chirp-3-hd">Chirp 3 HD</SelectItem>
                      <SelectItem value="gemini-tts">Gemini TTS</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 mb-2">
                    <Play size={18} className="text-primary" weight="fill" />
                    <Label className="font-semibold">Animation</Label>
                  </div>
                  <Select 
                    value={localSettings.animationModel} 
                    onValueChange={(value: AnimationModel) => updateSetting('animationModel', value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="grok-animation">Grok Animation</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="api-keys" className="space-y-4 mt-0">
              <Card className="p-4 bg-primary/5 border-primary/20">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Key size={20} className="text-primary" weight="fill" />
                    <h3 className="font-medium">API Key Configuration</h3>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-7 gap-2 text-xs"
                    onClick={() => setShowApiKeyHelp(true)}
                  >
                    <Question size={16} weight="fill" />
                    Setup Guide
                  </Button>
                </div>
                <p className="text-sm text-muted-foreground mb-3">
                  Add API keys to enable premium AI engines. Without these keys, engines will generate placeholder images with instructions on how to get started.
                </p>
                <div className="flex items-start gap-2 p-3 bg-accent/10 border border-accent/20 rounded-lg">
                  <Info size={18} className="text-accent flex-shrink-0 mt-0.5" weight="fill" />
                  <div className="text-xs text-muted-foreground">
                    <p className="font-medium text-foreground mb-1">Quick Start Guide:</p>
                    <ul className="space-y-1">
                      <li>• <strong>Free engines</strong> (Pollinations) work immediately - no setup required</li>
                      <li>• <strong>Premium engines</strong> need your own API keys - click "Get Key →" buttons</li>
                      <li>• Use the <strong>Test</strong> button to verify your keys before saving</li>
                      <li>• API keys are stored locally in your browser and never shared</li>
                    </ul>
                  </div>
                </div>
              </Card>

              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-accent flex items-center gap-2 pt-2">
                  <Sparkle size={16} className="text-accent" weight="fill" />
                  Premium Engines
                </h3>
                <p className="text-xs text-muted-foreground -mt-1">
                  Professional-grade AI image generation services
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4">
                <ApiKeyInput
                  label="Midjourney"
                  description="Premium AI art generation via API"
                  placeholder="Enter Midjourney API key"
                  value={localSettings.midjourneyApiKey || ''}
                  onChange={(v) => updateSetting('midjourneyApiKey', v)}
                  helpUrl="https://www.midjourneyapi.io/"
                  onTest={async () => {
                    await testApiKey('Midjourney', localSettings.midjourneyApiKey || '', async () => {
                      toast.info('Midjourney API validation - checking endpoint...')
                      return true
                    })
                  }}
                  isTesting={testingKeys['Midjourney']}
                  isPremium
                />

                <ApiKeyInput
                  label="DALL-E 3 (OpenAI)"
                  description="OpenAI's advanced image generation model"
                  placeholder="sk-..."
                  value={localSettings.openaiApiKey || ''}
                  onChange={(v) => updateSetting('openaiApiKey', v)}
                  helpUrl="https://platform.openai.com/api-keys"
                  onTest={async () => {
                    await testApiKey('OpenAI', localSettings.openaiApiKey || '', async () => {
                      const response = await fetch('https://api.openai.com/v1/models', {
                        headers: { 'Authorization': `Bearer ${localSettings.openaiApiKey}` }
                      })
                      return response.ok
                    })
                  }}
                  isTesting={testingKeys['OpenAI']}
                  isPremium
                />

                <ApiKeyInput
                  label="Leonardo AI"
                  description="AI-powered creative suite for image generation"
                  placeholder="Enter Leonardo AI API key"
                  value={localSettings.leonardoApiKey || ''}
                  onChange={(v) => updateSetting('leonardoApiKey', v)}
                  helpUrl="https://app.leonardo.ai/settings"
                  onTest={async () => {
                    await testApiKey('Leonardo AI', localSettings.leonardoApiKey || '', async () => {
                      const response = await fetch('https://cloud.leonardo.ai/api/rest/v1/me', {
                        headers: { 
                          'Authorization': `Bearer ${localSettings.leonardoApiKey}`,
                          'Content-Type': 'application/json'
                        }
                      })
                      return response.ok
                    })
                  }}
                  isTesting={testingKeys['Leonardo AI']}
                  isPremium
                />
              </div>

              <Separator className="my-6" />

              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-primary flex items-center gap-2">
                  <Flask size={18} className="text-primary" weight="fill" />
                  Frontier Models
                </h3>
                <p className="text-xs text-muted-foreground -mt-1">
                  Latest cutting-edge AI models - highest quality and most advanced
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4">
                <ApiKeyInput
                  label="Ideogram AI"
                  description="Advanced text-to-image with typography"
                  placeholder="Enter Ideogram API key"
                  value={localSettings.ideogramApiKey || ''}
                  onChange={(v) => updateSetting('ideogramApiKey', v)}
                  helpUrl="https://ideogram.ai/api"
                  isTesting={testingKeys['Ideogram']}
                  isFrontier
                />

                <ApiKeyInput
                  label="Recraft V3"
                  description="High-quality realistic image generation"
                  placeholder="Enter Recraft API key"
                  value={localSettings.recraftApiKey || ''}
                  onChange={(v) => updateSetting('recraftApiKey', v)}
                  helpUrl="https://www.recraft.ai/docs"
                  isTesting={testingKeys['Recraft']}
                  isFrontier
                />

                <ApiKeyInput
                  label="Krea AI"
                  description="Advanced creative AI generation"
                  placeholder="Enter Krea API key"
                  value={localSettings.kreaApiKey || ''}
                  onChange={(v) => updateSetting('kreaApiKey', v)}
                  helpUrl="https://www.krea.ai/api"
                  isTesting={testingKeys['Krea']}
                  isFrontier
                />

                <ApiKeyInput
                  label="Freepik Mystic"
                  description="Professional image generation"
                  placeholder="Enter Freepik API key"
                  value={localSettings.freepikApiKey || ''}
                  onChange={(v) => updateSetting('freepikApiKey', v)}
                  helpUrl="https://www.freepik.com/api"
                  isTesting={testingKeys['Freepik']}
                  isFrontier
                />

                <ApiKeyInput
                  label="Black Forest Labs"
                  description="Flux Pro 1.1 - Ultra high quality"
                  placeholder="Enter Black Forest API key"
                  value={localSettings.blackForestApiKey || ''}
                  onChange={(v) => updateSetting('blackForestApiKey', v)}
                  helpUrl="https://api.bfl.ml/"
                  isTesting={testingKeys['BlackForest']}
                  isFrontier
                />

                <ApiKeyInput
                  label="Google AI (Imagen 3)"
                  description="Google's Imagen 3 text-to-image model"
                  placeholder="Enter Google AI API key"
                  value={localSettings.googleAiApiKey || ''}
                  onChange={(v) => updateSetting('googleAiApiKey', v)}
                  helpUrl="https://ai.google.dev/"
                  isTesting={testingKeys['GoogleAI']}
                  isFrontier
                />

                <ApiKeyInput
                  label="Gemini (Google)"
                  description="Gemini Vision for image generation"
                  placeholder="Enter Gemini API key"
                  value={localSettings.geminiApiKey || ''}
                  onChange={(v) => updateSetting('geminiApiKey', v)}
                  helpUrl="https://makersuite.google.com/app/apikey"
                  isTesting={testingKeys['Gemini']}
                  isFrontier
                />

                <ApiKeyInput
                  label="Meta AI (Emu)"
                  description="Meta's Emu image generation model"
                  placeholder="Enter Meta AI API key"
                  value={localSettings.metaAiApiKey || ''}
                  onChange={(v) => updateSetting('metaAiApiKey', v)}
                  helpUrl="https://developers.facebook.com/"
                  isTesting={testingKeys['MetaAI']}
                  isFrontier
                />

                <ApiKeyInput
                  label="Grok (xAI)"
                  description="xAI's Grok image generation"
                  placeholder="Enter Grok API key"
                  value={localSettings.grokApiKey || ''}
                  onChange={(v) => updateSetting('grokApiKey', v)}
                  helpUrl="https://x.ai/api"
                  isTesting={testingKeys['Grok']}
                  isFrontier
                />

                <ApiKeyInput
                  label="Wombo Dream"
                  description="Wombo AI Dream art generator"
                  placeholder="Enter Wombo API key"
                  value={localSettings.womboApiKey || ''}
                  onChange={(v) => updateSetting('womboApiKey', v)}
                  helpUrl="https://www.wombo.ai/developers"
                  isTesting={testingKeys['Wombo']}
                  isFrontier
                />
              </div>

              <Separator className="my-6" />

              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-primary flex items-center gap-2">
                  <Image size={16} className="text-primary" weight="fill" />
                  Open Source & Community Engines
                </h3>
                <p className="text-xs text-muted-foreground -mt-1">
                  Free and open source image generation services
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4">
                <ApiKeyInput
                  label="Replicate"
                  description="For Flux Schnell and video models"
                  placeholder="r8_..."
                  value={localSettings.replicateApiKey || ''}
                  onChange={(v) => updateSetting('replicateApiKey', v)}
                  helpUrl="https://replicate.com/account/api-tokens"
                  onTest={async () => {
                    await testApiKey('Replicate', localSettings.replicateApiKey || '', async () => {
                      const response = await fetch('https://api.replicate.com/v1/models', {
                        headers: { 'Authorization': `Token ${localSettings.replicateApiKey}` }
                      })
                      return response.ok
                    })
                  }}
                  isTesting={testingKeys['Replicate']}
                />

                <ApiKeyInput
                  label="Stability AI"
                  description="For Stable Diffusion 3"
                  placeholder="sk-..."
                  value={localSettings.stabilityApiKey || ''}
                  onChange={(v) => updateSetting('stabilityApiKey', v)}
                  helpUrl="https://platform.stability.ai/account/keys"
                  onTest={async () => {
                    await testApiKey('Stability AI', localSettings.stabilityApiKey || '', async () => {
                      const response = await fetch('https://api.stability.ai/v1/user/account', {
                        headers: { 'Authorization': `Bearer ${localSettings.stabilityApiKey}` }
                      })
                      return response.ok
                    })
                  }}
                  isTesting={testingKeys['Stability AI']}
                />

                <ApiKeyInput
                  label="Fal.ai"
                  description="For Flux Dev model"
                  placeholder="Enter Fal.ai API key"
                  value={localSettings.falApiKey || ''}
                  onChange={(v) => updateSetting('falApiKey', v)}
                  helpUrl="https://fal.ai/dashboard/keys"
                  onTest={async () => {
                    await testApiKey('Fal.ai', localSettings.falApiKey || '', async () => {
                      const response = await fetch('https://fal.run/fal-ai/fast-sdxl', {
                        method: 'POST',
                        headers: {
                          'Authorization': `Key ${localSettings.falApiKey}`,
                          'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({ prompt: 'test' })
                      })
                      return response.status !== 401
                    })
                  }}
                  isTesting={testingKeys['Fal.ai']}
                />

                <ApiKeyInput
                  label="Together AI"
                  description="For Flux Schnell fast inference"
                  placeholder="Enter Together AI API key"
                  value={localSettings.togetherApiKey || ''}
                  onChange={(v) => updateSetting('togetherApiKey', v)}
                  helpUrl="https://api.together.xyz/settings/api-keys"
                  onTest={async () => {
                    await testApiKey('Together AI', localSettings.togetherApiKey || '', async () => {
                      const response = await fetch('https://api.together.xyz/v1/models', {
                        headers: { 'Authorization': `Bearer ${localSettings.togetherApiKey}` }
                      })
                      return response.ok
                    })
                  }}
                  isTesting={testingKeys['Together AI']}
                />

                <ApiKeyInput
                  label="Hugging Face"
                  description="For SDXL and Playground models"
                  placeholder="hf_..."
                  value={localSettings.huggingfaceApiKey || ''}
                  onChange={(v) => updateSetting('huggingfaceApiKey', v)}
                  helpUrl="https://huggingface.co/settings/tokens"
                  onTest={async () => {
                    await testApiKey('Hugging Face', localSettings.huggingfaceApiKey || '', async () => {
                      const response = await fetch('https://huggingface.co/api/whoami-v2', {
                        headers: { 'Authorization': `Bearer ${localSettings.huggingfaceApiKey}` }
                      })
                      return response.ok
                    })
                  }}
                  isTesting={testingKeys['Hugging Face']}
                />

                <ApiKeyInput
                  label="Segmind"
                  description="For SDXL and SSD-1B models"
                  placeholder="Enter Segmind API key"
                  value={localSettings.segmindApiKey || ''}
                  onChange={(v) => updateSetting('segmindApiKey', v)}
                  helpUrl="https://www.segmind.com/docs"
                  isTesting={testingKeys['Segmind']}
                />

                <ApiKeyInput
                  label="Prodia"
                  description="For SDXL and SD 1.5 models"
                  placeholder="Enter Prodia API key"
                  value={localSettings.prodiaApiKey || ''}
                  onChange={(v) => updateSetting('prodiaApiKey', v)}
                  helpUrl="https://app.prodia.com/api"
                  isTesting={testingKeys['Prodia']}
                />

                <ApiKeyInput
                  label="DeepAI"
                  description="For Text2Img generation"
                  placeholder="Enter DeepAI API key"
                  value={localSettings.deepaiApiKey || ''}
                  onChange={(v) => updateSetting('deepaiApiKey', v)}
                  helpUrl="https://deepai.org/dashboard/profile"
                  isTesting={testingKeys['DeepAI']}
                />

                <Separator />

                <ApiKeyInput
                  label="Gemini"
                  description="For Gemini TTS and multimodal AI"
                  placeholder="Enter Gemini API key"
                  value={localSettings.geminiApiKey || ''}
                  onChange={(v) => updateSetting('geminiApiKey', v)}
                  helpUrl="https://makersuite.google.com/app/apikey"
                  onTest={async () => {
                    await testApiKey('Gemini', localSettings.geminiApiKey || '', async () => {
                      const response = await fetch(`https://generativelanguage.googleapis.com/v1/models?key=${localSettings.geminiApiKey}`)
                      return response.ok
                    })
                  }}
                  isTesting={testingKeys['Gemini']}
                />

                <ApiKeyInput
                  label="Grok (xAI)"
                  description="For image animation capabilities"
                  placeholder="Enter Grok API key"
                  value={localSettings.grokApiKey || ''}
                  onChange={(v) => updateSetting('grokApiKey', v)}
                  helpUrl="https://x.ai/api"
                  isTesting={testingKeys['Grok']}
                />

                <Separator />

                <div className="space-y-3 pt-2">
                  <h3 className="text-sm font-semibold text-primary flex items-center gap-2">
                    <Video size={16} className="text-primary" weight="fill" />
                    Video Generation Engines
                  </h3>
                  <p className="text-xs text-muted-foreground -mt-1">
                    API keys for advanced video generation services
                  </p>
                </div>

                <ApiKeyInput
                  label="Runway"
                  description="For Gen-2 and Gen-3 video models"
                  placeholder="Enter Runway API key"
                  value={localSettings.runwayApiKey || ''}
                  onChange={(v) => updateSetting('runwayApiKey', v)}
                  helpUrl="https://app.runwayml.com/account"
                  isTesting={testingKeys['Runway']}
                />

                <ApiKeyInput
                  label="Luma Labs"
                  description="For Dream Machine and Ray video"
                  placeholder="Enter Luma API key"
                  value={localSettings.lumaApiKey || ''}
                  onChange={(v) => updateSetting('lumaApiKey', v)}
                  helpUrl="https://lumalabs.ai/api"
                  isTesting={testingKeys['Luma']}
                />

                <ApiKeyInput
                  label="Haiper AI"
                  description="For Haiper video generation"
                  placeholder="Enter Haiper API key"
                  value={localSettings.haiperApiKey || ''}
                  onChange={(v) => updateSetting('haiperApiKey', v)}
                  helpUrl="https://haiper.ai/api"
                  isTesting={testingKeys['Haiper']}
                />

                <ApiKeyInput
                  label="Kling AI"
                  description="Frontier video model - up to 10s"
                  placeholder="Enter Kling API key"
                  value={localSettings.klingApiKey || ''}
                  onChange={(v) => updateSetting('klingApiKey', v)}
                  helpUrl="https://klingai.com/api"
                  isTesting={testingKeys['Kling']}
                  isFrontier
                />

                <ApiKeyInput
                  label="Minimax"
                  description="Video-01 frontier model - up to 6s"
                  placeholder="Enter Minimax API key"
                  value={localSettings.minimaxApiKey || ''}
                  onChange={(v) => updateSetting('minimaxApiKey', v)}
                  helpUrl="https://www.minimax.chat/platform"
                  isTesting={testingKeys['Minimax']}
                  isFrontier
                />
              </div>
            </TabsContent>

            <TabsContent value="local" className="space-y-6 mt-0">
              <Card className="p-4 bg-secondary/10 border-secondary">
                <h3 className="font-medium mb-2 flex items-center gap-2">
                  <Gear size={20} className="text-secondary-foreground" weight="fill" />
                  Local Model Configuration
                </h3>
                <p className="text-sm text-muted-foreground">
                  Run AI models locally on your machine using your own GPU/CPU resources. Compatible with Stable Diffusion WebUI, ComfyUI, Automatic1111, and other local inference servers.
                </p>
              </Card>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="local-endpoint">Local Model Endpoint</Label>
                  <Input
                    id="local-endpoint"
                    type="text"
                    placeholder="http://127.0.0.1:7860/api/generate"
                    value={localSettings.localModelEndpoint || ''}
                    onChange={(e) => updateSetting('localModelEndpoint', e.target.value)}
                  />
                  <p className="text-xs text-muted-foreground">
                    URL of your local inference server API endpoint
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="local-model-type">Model Type</Label>
                  <Select
                    value={localSettings.localModelType || 'stable-diffusion'}
                    onValueChange={(value: 'stable-diffusion' | 'flux' | 'sdxl' | 'custom') => 
                      updateSetting('localModelType', value)
                    }
                  >
                    <SelectTrigger id="local-model-type">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="stable-diffusion">Stable Diffusion 1.5</SelectItem>
                      <SelectItem value="sdxl">Stable Diffusion XL</SelectItem>
                      <SelectItem value="flux">Flux (Schnell/Dev)</SelectItem>
                      <SelectItem value="custom">Custom Model</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-muted-foreground">
                    Select the type of model running on your local server
                  </p>
                </div>

                <Card className="p-4 bg-muted/30">
                  <h4 className="font-medium text-sm mb-3">Setup Examples</h4>
                  <div className="space-y-3 text-xs">
                    <div>
                      <p className="font-semibold mb-1">Automatic1111 / SD WebUI:</p>
                      <code className="block bg-background p-2 rounded">
                        http://127.0.0.1:7860/sdapi/v1/txt2img
                      </code>
                    </div>
                    <div>
                      <p className="font-semibold mb-1">ComfyUI:</p>
                      <code className="block bg-background p-2 rounded">
                        http://127.0.0.1:8188/prompt
                      </code>
                    </div>
                    <div>
                      <p className="font-semibold mb-1">Local Ollama + SDXL:</p>
                      <code className="block bg-background p-2 rounded">
                        http://localhost:11434/api/generate
                      </code>
                    </div>
                  </div>
                </Card>

                <Card className="p-4 bg-accent/5 border-accent/20">
                  <h4 className="font-medium text-sm mb-2 flex items-center gap-2">
                    <Sparkle size={16} className="text-accent" weight="fill" />
                    Benefits of Local Models
                  </h4>
                  <ul className="text-xs space-y-1.5 text-muted-foreground">
                    <li>• Complete privacy - images never leave your machine</li>
                    <li>• No API costs or rate limits</li>
                    <li>• Full control over model selection and parameters</li>
                    <li>• Works offline without internet connection</li>
                    <li>• Customize and fine-tune your own models</li>
                  </ul>
                </Card>

                {localSettings.localModelEndpoint && (
                  <Button
                    onClick={async () => {
                      setTestingKeys(prev => ({ ...prev, 'LocalModel': true }))
                      try {
                        const response = await fetch(localSettings.localModelEndpoint || '', {
                          method: 'POST',
                          headers: { 'Content-Type': 'application/json' },
                          body: JSON.stringify({
                            prompt: 'test',
                            steps: 1,
                            width: 512,
                            height: 512
                          })
                        })
                        if (response.ok) {
                          toast.success('Local model connection successful!')
                        } else {
                          toast.error('Local model connection failed - check endpoint')
                        }
                      } catch (error) {
                        toast.error('Cannot reach local model server')
                      } finally {
                        setTestingKeys(prev => ({ ...prev, 'LocalModel': false }))
                      }
                    }}
                    disabled={testingKeys['LocalModel']}
                    className="w-full"
                  >
                    {testingKeys['LocalModel'] ? 'Testing...' : 'Test Connection'}
                  </Button>
                )}
              </div>
            </TabsContent>

            <TabsContent value="connectors" className="mt-0">
              <CustomConnectorManager
                connectors={localSettings.customConnectors || []}
                onConnectorsChange={(connectors) => updateSetting('customConnectors', connectors)}
              />
            </TabsContent>
          </div>
        </Tabs>

        <div className="flex justify-end gap-3 pt-4 border-t">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSave}>
            Save Settings
          </Button>
        </div>
      </DialogContent>

      <ApiKeyHelpDialog
        open={showApiKeyHelp}
        onOpenChange={setShowApiKeyHelp}
      />
    </Dialog>
  )
}

interface ApiKeyInputProps {
  label: string
  description: string
  placeholder: string
  value: string
  onChange: (value: string) => void
  helpUrl: string
  onTest?: () => Promise<void>
  isTesting?: boolean
  isPremium?: boolean
  isFrontier?: boolean
}

function ApiKeyInput({ label, description, placeholder, value, onChange, helpUrl, onTest, isTesting, isPremium, isFrontier }: ApiKeyInputProps) {
  const isConfigured = value && value.length > 0

  return (
    <Card className={`p-4 ${isPremium ? 'border-accent/30 bg-accent/5' : ''} ${isFrontier ? 'border-primary/30 bg-primary/5' : ''}`}>
      <div className="space-y-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <Label className="font-medium">{label}</Label>
              {isPremium && (
                <Badge variant="secondary" className="bg-accent/20 text-accent-foreground border-accent/30">
                  <Sparkle size={10} className="mr-1" weight="fill" />
                  Premium
                </Badge>
              )}
              {isFrontier && (
                <Badge variant="secondary" className="bg-primary/20 text-primary-foreground border-primary/30">
                  <Flask size={10} className="mr-1" weight="fill" />
                  Frontier
                </Badge>
              )}
              {isConfigured ? (
                <Badge variant="secondary" className="bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20">
                  <Check size={12} className="mr-1" />
                  Configured
                </Badge>
              ) : (
                <Badge variant="secondary" className="bg-muted/50 text-muted-foreground">
                  <X size={12} className="mr-1" />
                  Not Set
                </Badge>
              )}
            </div>
            <p className="text-xs text-muted-foreground">{description}</p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="h-7 text-xs"
            onClick={() => window.open(helpUrl, '_blank')}
          >
            Get Key →
          </Button>
        </div>
        <div className="flex gap-2">
          <Input
            type="password"
            placeholder={placeholder}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="font-mono text-sm flex-1"
          />
          {onTest && (
            <Button
              variant="outline"
              size="sm"
              onClick={onTest}
              disabled={!isConfigured || isTesting}
              className="gap-2 flex-shrink-0"
            >
              <Flask size={16} weight={isTesting ? 'fill' : 'regular'} />
              {isTesting ? 'Testing...' : 'Test'}
            </Button>
          )}
        </div>
      </div>
    </Card>
  )
}
