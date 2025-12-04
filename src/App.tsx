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
  AISettings 
} from '@/lib/types'
import { generateImage, generateVideo, generateMusic, generateSpeech, animateImage } from '@/lib/ai-service'
import { CharacterLibrary } from '@/components/character/CharacterLibrary'
import { CharacterDialog } from '@/components/character/CharacterDialog'
import { GenerationPanel } from '@/components/generation/GenerationPanel'
import { Gallery } from '@/components/gallery/Gallery'
import { SettingsDialog } from '@/components/SettingsDialog'
import { Button } from '@/components/ui/button'
import { Gear } from '@phosphor-icons/react'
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
    useVertexAI: false,
  })
  
  const [selectedCharacterId, setSelectedCharacterId] = useState<string | undefined>()
  const [generationMode, setGenerationMode] = useState<GenerationMode>('image')
  const [isGenerating, setIsGenerating] = useState(false)
  const [showCharacterDialog, setShowCharacterDialog] = useState(false)
  const [editingCharacter, setEditingCharacter] = useState<Character | undefined>()
  const [showSettings, setShowSettings] = useState(false)

  const selectedCharacter = (characters || []).find(c => c.id === selectedCharacterId)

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
        const imageUrl = await generateImage(prompt, parameters, settings || {
          imageModel: 'imagen-3',
          videoModel: 'veo-2',
          musicModel: 'lyria',
          speechModel: 'chirp-3-hd',
          animationModel: 'grok-animation',
          useVertexAI: false,
        })
        
        const newImage: GeneratedImage = {
          id: Date.now().toString(),
          url: imageUrl,
          prompt,
          characterId: selectedCharacterId,
          parameters,
          createdAt: Date.now(),
        }
        
        setImages(current => [...(current || []), newImage])
        
        if (parameters.sourceImageUrl) {
          toast.success('Image-to-image transformation complete!')
        } else {
          toast.success('Image generated successfully!')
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

  return (
    <div className="h-screen flex bg-background" style={{ fontFamily: 'Inter, sans-serif' }}>
      <div className="w-80 border-r border-border bg-card flex-shrink-0">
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

      <div className="flex-1 flex flex-col min-w-0">
        <div className="border-b border-border px-6 py-3 flex items-center justify-between">
          <div className="text-sm text-muted-foreground">
            {selectedCharacter ? (
              <span>
                Using character: <span className="text-foreground font-medium">{selectedCharacter.name}</span>
              </span>
            ) : (
              <span>No character selected</span>
            )}
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowSettings(true)}
            className="gap-2"
          >
            <Gear size={18} weight="fill" />
            Settings
          </Button>
        </div>

        <div className="flex-1 flex overflow-hidden">
          <div className="w-[500px] border-r border-border flex-shrink-0">
            <GenerationPanel
              mode={generationMode}
              onModeChange={setGenerationMode}
              selectedCharacter={selectedCharacter}
              onGenerate={handleGenerate}
              onGenerateMusic={handleGenerateMusic}
              onGenerateSpeech={handleGenerateSpeech}
              onAnimate={handleAnimate}
              isGenerating={isGenerating}
            />
          </div>

          <div className="flex-1 bg-muted/30 overflow-hidden">
            <Gallery
              images={images || []}
              videos={videos || []}
              onCreateVariation={handleCreateVariation}
              onDeleteImage={handleDeleteImage}
              onDeleteVideo={handleDeleteVideo}
            />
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
          useVertexAI: false,
        }}
        onSave={setSettings}
      />

      <Toaster position="top-right" />
    </div>
  )
}

export default App