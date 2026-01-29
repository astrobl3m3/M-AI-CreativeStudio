import { useState } from 'react'
import { useKV } from '@github/spark/hooks'
import { 
  Character, 
  GeneratedImage, 
  GeneratedVideo, 
  GeneratedMusic,
  GeneratedSpeech,
  GenerationMode, 
  GenerationParameters, 
  MusicParameters,
  SpeechParameters,
  AISettings,
  EngineAnalytics,
  BatchGenerationProgress,
  ImageEngine
} from '@/lib/types'
import { generateImage, generateVideo, generateMusic, generateSpeech, animateImage, upscaleImage, enhanceImage, generateBatch } from '@/lib/ai-service'
import { CharacterLibrary } from '@/components/character/CharacterLibrary'
import { CharacterDialog } from '@/components/character/CharacterDialog'
import { GenerationPanel } from '@/components/generation/GenerationPanel'
import { GenerationLoader } from '@/components/generation/GenerationLoader'
import { Gallery } from '@/components/gallery/Gallery'
import { SettingsDialog } from '@/components/SettingsDialog'
import { ComparisonDialog } from '@/components/ComparisonDialog'
import { BatchGenerationDialog } from '@/components/BatchGenerationDialog'
import { UpscaleDialog } from '@/components/UpscaleDialog'
import { BatchProgressDialog } from '@/components/BatchProgressDialog'
import { AnalyticsDashboard } from '@/components/AnalyticsDashboard'
import { ApiKeyOnboarding } from '@/components/ApiKeyOnboarding'
import { EngineTesterDialog } from '@/components/EngineTesterDialog'
import { Button } from '@/components/ui/button'
import { Gear, Sparkle, Stack, ArrowsOut, ChartBar, Flask } from '@phosphor-icons/react'
import { toast } from 'sonner'
import { Toaster } from '@/components/ui/sonner'

function App() {
  const [characters, setCharacters] = useKV<Character[]>('characters', [])
  const [images, setImages] = useKV<GeneratedImage[]>('images', [])
  const [videos, setVideos] = useKV<GeneratedVideo[]>('videos', [])
  const [music, setMusic] = useKV<GeneratedMusic[]>('music', [])
  const [speech, setSpeech] = useKV<GeneratedSpeech[]>('speech', [])
  const [settings, setSettings] = useKV<AISettings>('ai-settings', {
    imageModel: 'imagen-3',
    videoModel: 'veo-2',
    musicModel: 'lyria',
    speechModel: 'chirp-3-hd',
    animationModel: 'grok-animation',
    activeEngines: ['pollinations-flux', 'imagine-ai', 'dezgo-sdxl', 'craiyon'],
    useVertexAI: false,
  })
  
  const [selectedCharacterId, setSelectedCharacterId] = useState<string | undefined>()
  const [generationMode, setGenerationMode] = useState<GenerationMode>('image')
  const [isGenerating, setIsGenerating] = useState(false)
  const [showCharacterDialog, setShowCharacterDialog] = useState(false)
  const [editingCharacter, setEditingCharacter] = useState<Character | undefined>()
  const [showSettings, setShowSettings] = useState(false)
  const [showComparison, setShowComparison] = useState(false)
  const [showBatchGeneration, setShowBatchGeneration] = useState(false)
  const [showUpscale, setShowUpscale] = useState(false)
  const [upscalingImage, setUpscalingImage] = useState<GeneratedImage | null>(null)
  const [showBatchProgress, setShowBatchProgress] = useState(false)
  const [batchProgress, setBatchProgress] = useState<BatchGenerationProgress[]>([])
  const [showAnalytics, setShowAnalytics] = useState(false)
  const [analytics, setAnalytics] = useKV<EngineAnalytics[]>('engine-analytics', [])
  const [showEngineTester, setShowEngineTester] = useState(false)

  const selectedCharacter = (characters || []).find(c => c.id === selectedCharacterId)

  const hasConfiguredApiKeys = () => {
    return !!(
      settings?.openaiApiKey ||
      settings?.midjourneyApiKey ||
      settings?.leonardoApiKey ||
      settings?.replicateApiKey ||
      settings?.stabilityApiKey ||
      settings?.falApiKey ||
      settings?.togetherApiKey ||
      settings?.huggingfaceApiKey
    )
  }

  const updateAnalytics = (engine: string, success: boolean, responseTime: number) => {
    setAnalytics((current) => {
      const existing = (current || []).find(a => a.engine === engine)
      
      if (existing) {
        const totalRequests = existing.totalRequests + 1
        const successfulRequests = existing.successfulRequests + (success ? 1 : 0)
        const failedRequests = existing.failedRequests + (success ? 0 : 1)
        const avgResponseTime = ((existing.averageResponseTime * existing.totalRequests) + responseTime) / totalRequests
        
        return (current || []).map(a => 
          a.engine === engine 
            ? {
                ...a,
                totalRequests,
                successfulRequests,
                failedRequests,
                averageResponseTime: avgResponseTime,
                successRate: (successfulRequests / totalRequests) * 100,
                lastUsed: Date.now()
              }
            : a
        )
      } else {
        const newAnalytic: EngineAnalytics = {
          engine,
          totalRequests: 1,
          successfulRequests: success ? 1 : 0,
          failedRequests: success ? 0 : 1,
          averageResponseTime: responseTime,
          successRate: success ? 100 : 0,
          lastUsed: Date.now()
        }
        return [...(current || []), newAnalytic]
      }
    })
  }

  const handleCreateCharacter = (characterData: Omit<Character, 'id' | 'createdAt' | 'updatedAt'>, characterId?: string) => {
    if (characterId) {
      setCharacters(current => 
        (current || []).map(char => 
          char.id === characterId 
            ? { ...char, ...characterData, updatedAt: Date.now() }
            : char
        )
      )
      setShowCharacterDialog(false)
      setEditingCharacter(undefined)
      toast.success(`Character "${characterData.name}" updated!`)
    } else {
      const newCharacter: Character = {
        ...characterData,
        id: Date.now().toString(),
        createdAt: Date.now(),
        updatedAt: Date.now(),
      }
      
      setCharacters(current => [...(current || []), newCharacter])
      setShowCharacterDialog(false)
      toast.success(`Character "${newCharacter.name}" created!`)
    }
  }

  const handleEditCharacter = (character: Character) => {
    setEditingCharacter(character)
    setShowCharacterDialog(true)
  }

  const handleDeleteCharacter = (characterId: string) => {
    const character = (characters || []).find(c => c.id === characterId)
    if (!character) return

    setCharacters(current => (current || []).filter(c => c.id !== characterId))
    
    if (selectedCharacterId === characterId) {
      setSelectedCharacterId(undefined)
    }
    
    toast.success(`Character "${character.name}" deleted`)
  }

  const handleCloneCharacter = (character: Character) => {
    const clonedCharacter: Character = {
      ...character,
      id: Date.now().toString(),
      name: `${character.name} (Copy)`,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    }
    
    setCharacters(current => [...(current || []), clonedCharacter])
    toast.success(`Character cloned as "${clonedCharacter.name}"`)
  }

  const handleNewCharacter = () => {
    setEditingCharacter(undefined)
    setShowCharacterDialog(true)
  }

  const handleGenerate = async (prompt: string, parameters: GenerationParameters) => {
    setIsGenerating(true)
    
    try {
      if (generationMode === 'image') {
        const startTime = Date.now()
        const imageResults = await generateImage(prompt, parameters, settings || {
          imageModel: 'imagen-3',
          videoModel: 'veo-2',
          musicModel: 'lyria',
          speechModel: 'chirp-3-hd',
          animationModel: 'grok-animation',
          activeEngines: ['pollinations-flux', 'imagine-ai', 'dezgo-sdxl', 'craiyon'],
          useVertexAI: false,
        })
        
        imageResults.forEach((result) => {
          const responseTime = Date.now() - startTime
          updateAnalytics(result.engine, true, responseTime)
        })
        
        const newImages: GeneratedImage[] = imageResults.map((result, index) => ({
          id: `${Date.now()}-${index}`,
          url: result.url,
          prompt,
          characterId: selectedCharacterId,
          parameters,
          createdAt: Date.now() + index,
          engine: result.engine,
        }))
        
        setImages(current => [...(current || []), ...newImages])
        
        if (parameters.sourceImageUrl) {
          toast.success(`${newImages.length} image${newImages.length > 1 ? 's' : ''} created via image-to-image transformation!`)
        } else {
          toast.success(`${newImages.length} image${newImages.length > 1 ? 's' : ''} generated successfully!`)
        }
      } else {
        const { videoUrl, thumbnailUrl } = await generateVideo(
          prompt,
          parameters.videoDuration || 5,
          settings || {
            imageModel: 'imagen-3',
            videoModel: 'veo-2',
            musicModel: 'lyria',
            speechModel: 'chirp-3-hd',
            animationModel: 'grok-animation',
            activeEngines: ['pollinations-flux', 'imagine-ai', 'dezgo-sdxl', 'craiyon'],
            useVertexAI: false,
          }
        )
        
        const newVideo: GeneratedVideo = {
          id: Date.now().toString(),
          url: videoUrl,
          thumbnailUrl: thumbnailUrl,
          prompt,
          duration: parameters.videoDuration || 5,
          createdAt: Date.now(),
        }
        
        setVideos(current => [...(current || []), newVideo])
        toast.success('Video generated successfully!')
      }
    } catch (error) {
      toast.error('Generation failed. Please try again.')
      console.error('Generation error:', error)
    } finally {
      setIsGenerating(false)
    }
  }

  const handleGenerateMusic = async (prompt: string, parameters: MusicParameters) => {
    setIsGenerating(true)
    
    try {
      const musicUrl = await generateMusic(prompt, parameters, settings || {
        imageModel: 'imagen-3',
        videoModel: 'veo-2',
        musicModel: 'lyria',
        speechModel: 'chirp-3-hd',
        animationModel: 'grok-animation',
        activeEngines: ['pollinations-flux', 'imagine-ai', 'dezgo-sdxl', 'craiyon'],
        useVertexAI: false,
      })
      
      const newMusic: GeneratedMusic = {
        id: Date.now().toString(),
        url: musicUrl,
        prompt,
        duration: parameters.duration,
        tempo: parameters.tempo,
        mood: parameters.mood,
        createdAt: Date.now(),
      }
      
      setMusic(current => [...(current || []), newMusic])
      toast.success('Music generated successfully!')
    } catch (error) {
      toast.error('Music generation failed. Please try again.')
      console.error('Music generation error:', error)
    } finally {
      setIsGenerating(false)
    }
  }

  const handleGenerateSpeech = async (text: string, parameters: SpeechParameters) => {
    setIsGenerating(true)
    
    try {
      const speechUrl = await generateSpeech(text, parameters, settings || {
        imageModel: 'imagen-3',
        videoModel: 'veo-2',
        musicModel: 'lyria',
        speechModel: 'chirp-3-hd',
        animationModel: 'grok-animation',
        activeEngines: ['pollinations-flux', 'imagine-ai', 'dezgo-sdxl', 'craiyon'],
        useVertexAI: false,
      })
      
      const newSpeech: GeneratedSpeech = {
        id: Date.now().toString(),
        url: speechUrl,
        text,
        voice: parameters.voice,
        language: parameters.language,
        duration: 10,
        createdAt: Date.now(),
      }
      
      setSpeech(current => [...(current || []), newSpeech])
      toast.success('Speech generated successfully!')
    } catch (error) {
      toast.error('Speech generation failed. Please try again.')
      console.error('Speech generation error:', error)
    } finally {
      setIsGenerating(false)
    }
  }

  const handleAnimate = async (imageUrl: string, prompt: string, parameters: GenerationParameters) => {
    setIsGenerating(true)
    
    try {
      const { videoUrl, thumbnailUrl } = await animateImage(imageUrl, prompt, parameters, settings || {
        imageModel: 'imagen-3',
        videoModel: 'veo-2',
        musicModel: 'lyria',
        speechModel: 'chirp-3-hd',
        animationModel: 'grok-animation',
        activeEngines: ['pollinations-flux', 'imagine-ai', 'dezgo-sdxl', 'craiyon'],
        useVertexAI: false,
      })
      
      const newVideo: GeneratedVideo = {
        id: Date.now().toString(),
        url: videoUrl,
        thumbnailUrl,
        prompt: prompt || 'Image animation',
        duration: parameters.videoDuration || 5,
        createdAt: Date.now(),
        isAnimated: true,
      }
      
      setVideos(current => [...(current || []), newVideo])
      toast.success('Image animated successfully!')
    } catch (error) {
      toast.error('Animation failed. Please try again.')
      console.error('Animation error:', error)
    } finally {
      setIsGenerating(false)
    }
  }

  const handleCreateVariation = (image: GeneratedImage) => {
    toast.info('Creating variation...', {
      description: 'This feature will use the selected image as a reference.'
    })
  }

  const handleDeleteImage = (imageId: string) => {
    setImages(current => (current || []).filter(img => img.id !== imageId))
    toast.success('Image deleted')
  }

  const handleDeleteVideo = (videoId: string) => {
    setVideos(current => (current || []).filter(vid => vid.id !== videoId))
    toast.success('Video deleted')
  }

  const handleBatchGenerate = async (prompts: string[]) => {
    setIsGenerating(true)
    
    try {
      const parameters: GenerationParameters = {
        steps: 30,
        guidanceScale: 7.5,
        seed: Math.floor(Math.random() * 1000000),
      }

      const results = await generateBatch(prompts, parameters, settings || {
        imageModel: 'imagen-3',
        videoModel: 'veo-2',
        musicModel: 'lyria',
        speechModel: 'chirp-3-hd',
        animationModel: 'grok-animation',
        activeEngines: ['pollinations-flux', 'imagine-ai', 'dezgo-sdxl', 'craiyon'],
        useVertexAI: false,
      })
      
      const newImages: GeneratedImage[] = results.map((result, index) => ({
        id: `${Date.now()}-${index}`,
        url: result.url,
        prompt: result.prompt,
        characterId: selectedCharacterId,
        parameters,
        createdAt: Date.now() + index,
        engine: result.engine,
      }))
      
      setImages(current => [...(current || []), ...newImages])
      setShowBatchGeneration(false)
      toast.success(`${newImages.length} images generated from ${prompts.length} prompts!`)
    } catch (error) {
      toast.error('Batch generation failed. Please try again.')
      console.error('Batch generation error:', error)
    } finally {
      setIsGenerating(false)
    }
  }

  const handleUpscaleImage = async (imageId: string, scale: number, model: 'esrgan' | 'realesrgan' | 'swinir') => {
    const image = (images || []).find(img => img.id === imageId)
    if (!image) return

    setIsGenerating(true)
    
    try {
      const upscaledUrl = await upscaleImage(
        image.url,
        scale,
        model,
        settings || {
          imageModel: 'imagen-3',
          videoModel: 'veo-2',
          musicModel: 'lyria',
          speechModel: 'chirp-3-hd',
          animationModel: 'grok-animation',
          activeEngines: ['pollinations-flux', 'imagine-ai', 'dezgo-sdxl', 'craiyon'],
          useVertexAI: false,
        }
      )
      
      const newImage: GeneratedImage = {
        id: Date.now().toString(),
        url: upscaledUrl,
        prompt: `${image.prompt} (Upscaled ${scale}x with ${model})`,
        characterId: image.characterId,
        parameters: image.parameters,
        createdAt: Date.now(),
        engine: image.engine,
      }
      
      setImages(current => [...(current || []), newImage])
      setShowUpscale(false)
      setUpscalingImage(null)
      toast.success(`Image upscaled ${scale}x successfully!`)
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Upscaling failed. Please try again.')
      console.error('Upscaling error:', error)
    } finally {
      setIsGenerating(false)
    }
  }

  const handleEnhanceImage = async (imageId: string) => {
    const image = (images || []).find(img => img.id === imageId)
    if (!image) return

    setIsGenerating(true)
    
    try {
      const enhancedUrl = await enhanceImage(
        image.url,
        settings || {
          imageModel: 'imagen-3',
          videoModel: 'veo-2',
          musicModel: 'lyria',
          speechModel: 'chirp-3-hd',
          animationModel: 'grok-animation',
          activeEngines: ['pollinations-flux', 'imagine-ai', 'dezgo-sdxl', 'craiyon'],
          useVertexAI: false,
        }
      )
      
      const newImage: GeneratedImage = {
        id: Date.now().toString(),
        url: enhancedUrl,
        prompt: `${image.prompt} (Enhanced)`,
        characterId: image.characterId,
        parameters: image.parameters,
        createdAt: Date.now(),
        engine: image.engine,
      }
      
      setImages(current => [...(current || []), newImage])
      toast.success('Image enhanced successfully!')
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Enhancement failed. Please try again.')
      console.error('Enhancement error:', error)
    } finally {
      setIsGenerating(false)
    }
  }

  const handleOpenUpscale = (image: GeneratedImage) => {
    setUpscalingImage(image)
    setShowUpscale(true)
  }

  const handleSaveTestResults = (testImages: Array<{ url: string; engine: ImageEngine; prompt: string }>) => {
    const newImages: GeneratedImage[] = testImages.map((result, index) => ({
      id: `test-${Date.now()}-${index}`,
      url: result.url,
      prompt: result.prompt,
      characterId: selectedCharacterId,
      parameters: {
        seed: Math.floor(Math.random() * 1000000),
        steps: 30,
        guidanceScale: 7.5
      },
      createdAt: Date.now() + index,
      engine: result.engine,
    }))
    
    setImages(current => [...(current || []), ...newImages])
    toast.success(`${newImages.length} test results saved to gallery`)
  }

  return (
    <div className="h-screen flex bg-background overflow-hidden" style={{ fontFamily: 'Inter, sans-serif' }}>
      <div className="w-80 border-r border-border/50 bg-card/50 backdrop-blur-sm flex-shrink-0 flex flex-col">
        <div className="p-4 border-b border-border/50">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <Gear size={18} weight="fill" className="text-white" />
            </div>
            <h1 className="text-lg font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              AI Studio
            </h1>
          </div>
          <p className="text-xs text-muted-foreground">Creative AI Generation Platform</p>
        </div>
        
        <div className="flex-1 min-h-0">
          <CharacterLibrary
            characters={characters || []}
            selectedCharacterId={selectedCharacterId}
            onSelectCharacter={setSelectedCharacterId}
            onNewCharacter={handleNewCharacter}
            onEditCharacter={handleEditCharacter}
            onDeleteCharacter={handleDeleteCharacter}
            onCloneCharacter={handleCloneCharacter}
          />
        </div>
      </div>

      <div className="flex-1 flex flex-col min-w-0">
        <div className="border-b border-border/50 bg-card/30 backdrop-blur-sm px-6 py-3 flex items-center justify-between shadow-sm">
          <div className="text-sm flex items-center gap-2">
            {selectedCharacter ? (
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-primary/10 border border-primary/20">
                <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
                  <span className="text-xs font-medium text-primary">
                    {selectedCharacter.name.charAt(0).toUpperCase()}
                  </span>
                </div>
                <span className="text-foreground font-medium">{selectedCharacter.name}</span>
              </div>
            ) : (
              <span className="text-muted-foreground">No character selected</span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowEngineTester(true)}
              className="gap-2 hover:bg-primary/10 border-primary/30"
            >
              <Flask size={18} weight="fill" />
              Test Engines
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowBatchGeneration(true)}
              className="gap-2 hover:bg-accent/50"
            >
              <Stack size={18} weight="fill" />
              Batch Generate
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowComparison(true)}
              className="gap-2 hover:bg-accent/50"
            >
              <Sparkle size={18} weight="fill" />
              Compare Engines
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowAnalytics(true)}
              className="gap-2 hover:bg-accent/50"
            >
              <ChartBar size={18} weight="fill" />
              Analytics
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowSettings(true)}
              className="gap-2 hover:bg-accent/50"
            >
              <Gear size={18} weight="fill" />
              Settings
            </Button>
          </div>
        </div>

        <div className="flex-1 flex overflow-hidden">
          <div className="w-[500px] border-r border-border/50 flex-shrink-0 bg-card/30 backdrop-blur-sm flex flex-col">
            <div className="p-4 space-y-3">
              <ApiKeyOnboarding
                onOpenSettings={() => setShowSettings(true)}
                hasConfiguredKeys={hasConfiguredApiKeys()}
              />
            </div>
            <div className="flex-1 min-h-0">
              <GenerationPanel
                mode={generationMode}
                onModeChange={setGenerationMode}
                selectedCharacter={selectedCharacter}
                activeEngines={settings?.activeEngines || ['pollinations-flux', 'imagine-ai', 'dezgo-sdxl', 'craiyon']}
                onEnginesChange={(engines) => {
                  setSettings((current) => ({
                    ...(current || {
                      imageModel: 'imagen-3',
                      videoModel: 'veo-2',
                      musicModel: 'lyria',
                      speechModel: 'chirp-3-hd',
                      animationModel: 'grok-animation',
                      activeEngines: ['pollinations-flux', 'imagine-ai', 'dezgo-sdxl', 'craiyon'],
                      useVertexAI: false,
                    }),
                    activeEngines: engines
                  }))
                }}
                activeVideoEngines={settings?.activeVideoEngines || ['pollinations-video']}
                onVideoEnginesChange={(engines) => {
                  setSettings((current) => ({
                    ...(current || {
                    imageModel: 'imagen-3',
                    videoModel: 'veo-2',
                    musicModel: 'lyria',
                    speechModel: 'chirp-3-hd',
                    animationModel: 'grok-animation',
                    activeEngines: ['pollinations-flux', 'imagine-ai', 'dezgo-sdxl', 'craiyon'],
                    useVertexAI: false,
                  }),
                  activeVideoEngines: engines
                }))
              }}
              customConnectors={settings?.customConnectors}
              onGenerate={handleGenerate}
              onGenerateMusic={handleGenerateMusic}
              onGenerateSpeech={handleGenerateSpeech}
              onAnimate={handleAnimate}
              isGenerating={isGenerating}
            />
            </div>
          </div>

          <div className="flex-1 bg-gradient-to-br from-background via-muted/5 to-background overflow-hidden relative">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(120,119,198,0.05),rgba(255,255,255,0))]" />
            <div className="absolute inset-0 opacity-[0.015]" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
            }} />
            <div className="relative z-10 h-full">
              <Gallery
                images={images || []}
                videos={videos || []}
                music={music || []}
                speech={speech || []}
                onCreateVariation={handleCreateVariation}
                onDeleteImage={handleDeleteImage}
                onDeleteVideo={handleDeleteVideo}
                onDeleteMusic={(musicId) => {
                  setMusic(current => (current || []).filter(m => m.id !== musicId))
                  toast.success('Music deleted')
                }}
                onDeleteSpeech={(speechId) => {
                  setSpeech(current => (current || []).filter(s => s.id !== speechId))
                  toast.success('Speech deleted')
                }}
                onUpscaleImage={handleOpenUpscale}
                onEnhanceImage={handleEnhanceImage}
              />
            </div>
          </div>
        </div>
      </div>

      <CharacterDialog
        open={showCharacterDialog}
        onOpenChange={(open) => {
          setShowCharacterDialog(open)
          if (!open) setEditingCharacter(undefined)
        }}
        onSave={handleCreateCharacter}
        character={editingCharacter}
      />

      <SettingsDialog
        open={showSettings}
        onOpenChange={setShowSettings}
        settings={settings || {
          imageModel: 'imagen-3',
          videoModel: 'veo-2',
          musicModel: 'lyria',
          speechModel: 'chirp-3-hd',
          animationModel: 'grok-animation',
          activeEngines: ['pollinations-flux', 'imagine-ai', 'dezgo-sdxl', 'craiyon'],
          useVertexAI: false,
        }}
        onSave={setSettings}
      />

      <ComparisonDialog
        open={showComparison}
        onOpenChange={setShowComparison}
        settings={settings || {
          imageModel: 'imagen-3',
          videoModel: 'veo-2',
          musicModel: 'lyria',
          speechModel: 'chirp-3-hd',
          animationModel: 'grok-animation',
          activeEngines: ['pollinations-flux', 'imagine-ai', 'dezgo-sdxl', 'craiyon'],
          useVertexAI: false,
        }}
      />

      <BatchGenerationDialog
        open={showBatchGeneration}
        onOpenChange={setShowBatchGeneration}
        onGenerate={handleBatchGenerate}
        isGenerating={isGenerating}
      />

      <UpscaleDialog
        open={showUpscale}
        onOpenChange={setShowUpscale}
        image={upscalingImage}
        onUpscale={handleUpscaleImage}
        isProcessing={isGenerating}
      />

      <BatchProgressDialog
        open={showBatchProgress}
        onOpenChange={setShowBatchProgress}
        batches={batchProgress}
      />

      <AnalyticsDashboard
        open={showAnalytics}
        onOpenChange={setShowAnalytics}
        analytics={analytics || []}
        onClearAnalytics={() => setAnalytics([])}
      />

      <EngineTesterDialog
        open={showEngineTester}
        onOpenChange={setShowEngineTester}
        settings={settings || {
          imageModel: 'imagen-3',
          videoModel: 'veo-2',
          musicModel: 'lyria',
          speechModel: 'chirp-3-hd',
          animationModel: 'grok-animation',
          activeEngines: ['pollinations-flux', 'imagine-ai', 'dezgo-sdxl', 'craiyon'],
          useVertexAI: false,
        }}
        onSaveResults={handleSaveTestResults}
      />

      <GenerationLoader 
        isVisible={isGenerating} 
        mode={generationMode === 'music' ? 'music' : generationMode === 'speech' ? 'speech' : generationMode === 'animation' ? 'animation' : generationMode === 'video' ? 'video' : 'image'}
      />

      <Toaster position="top-right" />
    </div>
  )
}

export default App