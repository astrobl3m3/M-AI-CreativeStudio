import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Key, Sparkle, Flask, Check, Info, ArrowRight, CurrencyDollar, LockKey, Lightning } from '@phosphor-icons/react'

interface ApiKeyHelpDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function ApiKeyHelpDialog({ open, onOpenChange }: ApiKeyHelpDialogProps) {
  const openUrl = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[85vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <Key size={24} className="text-primary" weight="fill" />
            <DialogTitle>API Keys Setup Guide</DialogTitle>
          </div>
          <DialogDescription>
            Learn how to configure API keys for premium AI engines and get the most out of AI Creative Studio
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="overview" className="flex-1 flex flex-col min-h-0">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="premium">Premium</TabsTrigger>
            <TabsTrigger value="free">Free Tier</TabsTrigger>
            <TabsTrigger value="custom">Custom</TabsTrigger>
          </TabsList>

          <div className="flex-1 overflow-y-auto py-4">
            <TabsContent value="overview" className="space-y-4 mt-0">
              <Card className="p-4 bg-primary/5 border-primary/20">
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <Info size={20} className="text-primary" weight="fill" />
                  How API Keys Work
                </h3>
                <div className="space-y-3 text-sm text-muted-foreground">
                  <p>
                    AI Creative Studio supports multiple AI image generation engines. Some work immediately without setup,
                    while others require you to bring your own API keys from the providers.
                  </p>
                  <div className="grid grid-cols-3 gap-3 pt-2">
                    <div className="p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
                      <Lightning size={20} className="text-green-600 mb-2" weight="fill" />
                      <h4 className="font-medium text-green-700 dark:text-green-400 text-xs mb-1">Free Engines</h4>
                      <p className="text-xs text-muted-foreground">Work immediately, no setup required</p>
                    </div>
                    <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg">
                      <CurrencyDollar size={20} className="text-amber-600 mb-2" weight="fill" />
                      <h4 className="font-medium text-amber-700 dark:text-amber-400 text-xs mb-1">Freemium</h4>
                      <p className="text-xs text-muted-foreground">Free tier + paid options for more</p>
                    </div>
                    <div className="p-3 bg-purple-500/10 border border-purple-500/20 rounded-lg">
                      <Sparkle size={20} className="text-purple-600 mb-2" weight="fill" />
                      <h4 className="font-medium text-purple-700 dark:text-purple-400 text-xs mb-1">Premium</h4>
                      <p className="text-xs text-muted-foreground">Highest quality, paid API required</p>
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="p-4 bg-accent/5 border-accent/20">
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <LockKey size={20} className="text-accent" weight="fill" />
                  Security & Privacy
                </h3>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <div className="flex items-start gap-2">
                    <Check size={16} className="text-green-600 flex-shrink-0 mt-0.5" weight="bold" />
                    <p>API keys are stored <strong>locally in your browser</strong> - never sent to our servers</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <Check size={16} className="text-green-600 flex-shrink-0 mt-0.5" weight="bold" />
                    <p>Keys are only transmitted to the <strong>official AI provider</strong> you're using</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <Check size={16} className="text-green-600 flex-shrink-0 mt-0.5" weight="bold" />
                    <p>Clear browser data to remove keys from a shared computer</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <Check size={16} className="text-green-600 flex-shrink-0 mt-0.5" weight="bold" />
                    <p>Regenerate keys immediately if you suspect they've been compromised</p>
                  </div>
                </div>
              </Card>

              <Card className="p-4 bg-muted/50">
                <h3 className="font-semibold mb-3">Quick Start (3 Steps)</h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold flex-shrink-0">
                      1
                    </div>
                    <div>
                      <p className="font-medium mb-1">Choose your engine(s)</p>
                      <p className="text-sm text-muted-foreground">
                        Start with free engines (Pollinations) or select premium ones for higher quality
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold flex-shrink-0">
                      2
                    </div>
                    <div>
                      <p className="font-medium mb-1">Get your API key</p>
                      <p className="text-sm text-muted-foreground">
                        Click the "Get Key →" button next to each engine to visit the provider's website
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold flex-shrink-0">
                      3
                    </div>
                    <div>
                      <p className="font-medium mb-1">Test and save</p>
                      <p className="text-sm text-muted-foreground">
                        Paste your key, click "Test" to verify it works, then "Save Settings"
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="premium" className="space-y-4 mt-0">
              <Card className="p-4 bg-purple-500/5 border-purple-500/20">
                <div className="flex items-center gap-2 mb-2">
                  <Sparkle size={20} className="text-purple-600" weight="fill" />
                  <h3 className="font-semibold">Premium Engines</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-3">
                  Highest quality AI generation with the best models available. Requires paid API access.
                </p>
              </Card>

              <ApiProviderCard
                name="DALL-E 3"
                provider="OpenAI"
                description="OpenAI's flagship image generation model. Known for photorealistic images and excellent prompt following."
                features={[
                  'Photorealistic & artistic styles',
                  'Excellent text rendering',
                  'Strong prompt adherence',
                  '1024x1024 high resolution'
                ]}
                pricing="~$0.04 per image"
                getKeyUrl="https://platform.openai.com/api-keys"
                docsUrl="https://platform.openai.com/docs/guides/images"
                keyFormat="sk-..."
                onGetKey={() => openUrl('https://platform.openai.com/api-keys')}
                onViewDocs={() => openUrl('https://platform.openai.com/docs/guides/images')}
              />

              <ApiProviderCard
                name="Midjourney"
                provider="Midjourney API"
                description="Premium AI art generation via third-party API. Requires active Midjourney subscription."
                features={[
                  'Artistic & stylized outputs',
                  'Unique aesthetic quality',
                  'Multiple aspect ratios',
                  'Fast & slow generation modes'
                ]}
                pricing="Requires Midjourney subscription + API access"
                getKeyUrl="https://www.midjourneyapi.io/"
                docsUrl="https://www.midjourneyapi.io/docs"
                keyFormat="Custom API key"
                onGetKey={() => openUrl('https://www.midjourneyapi.io/')}
                onViewDocs={() => openUrl('https://www.midjourneyapi.io/docs')}
              />

              <ApiProviderCard
                name="Leonardo AI"
                provider="Leonardo.ai"
                description="Professional AI creative suite with multiple models and fine-tuned control."
                features={[
                  'Multiple model options',
                  'Alchemy V2 upscaling',
                  'Canvas editing tools',
                  'Character consistency'
                ]}
                pricing="Free tier: 150 tokens/day | Paid: from $10/mo"
                getKeyUrl="https://app.leonardo.ai/settings"
                docsUrl="https://docs.leonardo.ai/"
                keyFormat="Bearer token"
                onGetKey={() => openUrl('https://app.leonardo.ai/settings')}
                onViewDocs={() => openUrl('https://docs.leonardo.ai/')}
              />
            </TabsContent>

            <TabsContent value="free" className="space-y-4 mt-0">
              <Card className="p-4 bg-green-500/5 border-green-500/20">
                <div className="flex items-center gap-2 mb-2">
                  <Lightning size={20} className="text-green-600" weight="fill" />
                  <h3 className="font-semibold">Free & Freemium Engines</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-3">
                  Great quality with free tiers or completely free access. Perfect for testing and regular use.
                </p>
              </Card>

              <ApiProviderCard
                name="Pollinations AI"
                provider="Pollinations"
                description="Completely free, unlimited AI image generation. Multiple Flux models available."
                features={[
                  '✅ No API key required',
                  '✅ Unlimited generations',
                  'Flux, Turbo, Realism models',
                  'Anime, 3D variants available'
                ]}
                pricing="100% Free - No limits"
                badge="Active by Default"
                badgeVariant="success"
                getKeyUrl="https://pollinations.ai/"
                onGetKey={() => openUrl('https://pollinations.ai/')}
              />

              <ApiProviderCard
                name="Replicate"
                provider="Replicate"
                description="Run Flux Schnell, Flux Pro, and other open-source models. Free tier available."
                features={[
                  'Free tier included',
                  'Flux Schnell (fastest)',
                  'Flux Pro (highest quality)',
                  'Video models available'
                ]}
                pricing="Free tier | Pay-per-prediction after"
                getKeyUrl="https://replicate.com/account/api-tokens"
                docsUrl="https://replicate.com/docs"
                keyFormat="r8_..."
                onGetKey={() => openUrl('https://replicate.com/account/api-tokens')}
                onViewDocs={() => openUrl('https://replicate.com/docs')}
              />

              <ApiProviderCard
                name="Hugging Face"
                provider="Hugging Face"
                description="Access SDXL and Playground models through free inference API (rate limited)."
                features={[
                  '✅ Completely free',
                  'SDXL 1.0 model',
                  'Playground v2.5',
                  'Rate limits apply'
                ]}
                pricing="Free with rate limits"
                getKeyUrl="https://huggingface.co/settings/tokens"
                docsUrl="https://huggingface.co/docs/api-inference/"
                keyFormat="hf_..."
                onGetKey={() => openUrl('https://huggingface.co/settings/tokens')}
                onViewDocs={() => openUrl('https://huggingface.co/docs/api-inference/')}
              />

              <ApiProviderCard
                name="Stability AI"
                provider="Stability AI"
                description="Stable Diffusion 3 and Ultra models. Free credits on signup."
                features={[
                  'Free credits on signup',
                  'SD3 & Ultra models',
                  'Image upscaling',
                  'Video generation'
                ]}
                pricing="Free credits | Pay-as-you-go after"
                getKeyUrl="https://platform.stability.ai/account/keys"
                docsUrl="https://platform.stability.ai/docs"
                keyFormat="sk-..."
                onGetKey={() => openUrl('https://platform.stability.ai/account/keys')}
                onViewDocs={() => openUrl('https://platform.stability.ai/docs')}
              />
            </TabsContent>

            <TabsContent value="custom" className="space-y-4 mt-0">
              <Card className="p-4 bg-accent/5 border-accent/20">
                <div className="flex items-center gap-2 mb-2">
                  <Flask size={20} className="text-accent" weight="fill" />
                  <h3 className="font-semibold">Custom Connectors & Local Models</h3>
                </div>
                <p className="text-sm text-muted-foreground">
                  Connect your own AI services or run models locally on your machine for complete privacy and control.
                </p>
              </Card>

              <Card className="p-4">
                <h3 className="font-semibold mb-3">Custom Connectors</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  Connect any AI service with a REST API endpoint. Perfect for:
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground mb-4">
                  <li className="flex items-start gap-2">
                    <Check size={16} className="text-primary flex-shrink-0 mt-0.5" weight="bold" />
                    Your own hosted AI service
                  </li>
                  <li className="flex items-start gap-2">
                    <Check size={16} className="text-primary flex-shrink-0 mt-0.5" weight="bold" />
                    Company internal AI systems
                  </li>
                  <li className="flex items-start gap-2">
                    <Check size={16} className="text-primary flex-shrink-0 mt-0.5" weight="bold" />
                    New AI services not yet integrated
                  </li>
                  <li className="flex items-start gap-2">
                    <Check size={16} className="text-primary flex-shrink-0 mt-0.5" weight="bold" />
                    Beta/experimental AI models
                  </li>
                </ul>
                <Button
                  className="w-full"
                  onClick={() => {
                    onOpenChange(false)
                  }}
                >
                  Create Custom Connector
                  <ArrowRight size={16} className="ml-2" />
                </Button>
              </Card>

              <Card className="p-4">
                <h3 className="font-semibold mb-3">Local Models</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  Run AI models on your own machine. No internet, no costs, complete privacy.
                </p>
                <div className="space-y-2 text-sm mb-4">
                  <div className="p-3 bg-muted/50 rounded-lg">
                    <p className="font-medium mb-1">Automatic1111 / SD WebUI</p>
                    <code className="text-xs text-muted-foreground">http://127.0.0.1:7860/sdapi/v1/txt2img</code>
                  </div>
                  <div className="p-3 bg-muted/50 rounded-lg">
                    <p className="font-medium mb-1">ComfyUI</p>
                    <code className="text-xs text-muted-foreground">http://127.0.0.1:8188/prompt</code>
                  </div>
                  <div className="p-3 bg-muted/50 rounded-lg">
                    <p className="font-medium mb-1">Ollama + SDXL</p>
                    <code className="text-xs text-muted-foreground">http://localhost:11434/api/generate</code>
                  </div>
                </div>
                <div className="space-y-2 mb-4">
                  <h4 className="font-medium text-sm">Benefits:</h4>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <Check size={14} className="text-green-600 flex-shrink-0 mt-0.5" weight="bold" />
                      Complete privacy - images never leave your machine
                    </li>
                    <li className="flex items-start gap-2">
                      <Check size={14} className="text-green-600 flex-shrink-0 mt-0.5" weight="bold" />
                      No API costs or rate limits
                    </li>
                    <li className="flex items-start gap-2">
                      <Check size={14} className="text-green-600 flex-shrink-0 mt-0.5" weight="bold" />
                      Works offline without internet
                    </li>
                    <li className="flex items-start gap-2">
                      <Check size={14} className="text-green-600 flex-shrink-0 mt-0.5" weight="bold" />
                      Use any custom-trained model
                    </li>
                  </ul>
                </div>
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => {
                    onOpenChange(false)
                  }}
                >
                  Configure Local Model
                  <ArrowRight size={16} className="ml-2" />
                </Button>
              </Card>
            </TabsContent>
          </div>
        </Tabs>

        <div className="flex justify-end pt-4 border-t">
          <Button onClick={() => onOpenChange(false)}>
            Got it, thanks!
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}

interface ApiProviderCardProps {
  name: string
  provider: string
  description: string
  features: string[]
  pricing: string
  getKeyUrl: string
  docsUrl?: string
  keyFormat?: string
  badge?: string
  badgeVariant?: 'default' | 'success' | 'secondary'
  onGetKey: () => void
  onViewDocs?: () => void
}

function ApiProviderCard({
  name,
  provider,
  description,
  features,
  pricing,
  getKeyUrl,
  docsUrl,
  keyFormat,
  badge,
  badgeVariant = 'default',
  onGetKey,
  onViewDocs
}: ApiProviderCardProps) {
  return (
    <Card className="p-4">
      <div className="flex items-start justify-between mb-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-semibold">{name}</h3>
            {badge && (
              <Badge 
                variant={badgeVariant === 'success' ? 'secondary' : 'default'}
                className={badgeVariant === 'success' ? 'bg-green-500/10 text-green-600 border-green-500/20' : ''}
              >
                {badge}
              </Badge>
            )}
          </div>
          <p className="text-xs text-muted-foreground">{provider}</p>
        </div>
        {keyFormat && (
          <Badge variant="outline" className="text-xs">
            {keyFormat}
          </Badge>
        )}
      </div>

      <p className="text-sm text-muted-foreground mb-3">{description}</p>

      <div className="space-y-1.5 mb-3">
        {features.map((feature, index) => (
          <div key={index} className="flex items-start gap-2 text-sm">
            {feature.startsWith('✅') ? (
              <span>{feature}</span>
            ) : (
              <>
                <Check size={14} className="text-primary flex-shrink-0 mt-0.5" weight="bold" />
                <span className="text-muted-foreground">{feature}</span>
              </>
            )}
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between text-xs mb-3 p-2 bg-muted/50 rounded">
        <span className="text-muted-foreground">Pricing:</span>
        <span className="font-medium">{pricing}</span>
      </div>

      <div className="flex gap-2">
        <Button
          size="sm"
          className="flex-1"
          onClick={onGetKey}
        >
          Get API Key
          <ArrowRight size={14} className="ml-1" />
        </Button>
        {docsUrl && onViewDocs && (
          <Button
            size="sm"
            variant="outline"
            onClick={onViewDocs}
          >
            Docs
          </Button>
        )}
      </div>
    </Card>
  )
}
