import { useState } from 'react'
import { useKV } from '@github/spark/hooks'
import { Character, GeneratedImage, GeneratedVideo, GenerationMode, GenerationParameters } from '@/lib/types'
import { CharacterLibrary } from '@/components/character/CharacterLibrary'
import { CharacterDialog } from '@/components/character/CharacterDialog'
import { GenerationPanel } from '@/components/generation/GenerationPanel'
import { Gallery } from '@/components/gallery/Gallery'
import { toast } from 'sonner'
import { Toaster } from '@/components/ui/sonner'

function App() {
  const [characters, setCharacters] = useKV<Character[]>('characters', [])
  const [images, setImages] = useKV<GeneratedImage[]>('images', [])
  const [videos, setVideos] = useKV<GeneratedVideo[]>('videos', [])
  
  const [selectedCharacterId, setSelectedCharacterId] = useState<string>()
  const [generationMode, setGenerationMode] = useState<GenerationMode>('image')
  const [isGenerating, setIsGenerating] = useState(false)
  const [showCharacterDialog, setShowCharacterDialog] = useState(false)
  const [editingCharacter, setEditingCharacter] = useState<Character | undefined>()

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
      await new Promise(resolve => setTimeout(resolve, 2000))

      if (generationMode === 'image') {
        const demoImageUrl = `https://picsum.photos/seed/${Date.now()}/512/512`
        
        const newImage: GeneratedImage = {
          id: Date.now().toString(),
          url: demoImageUrl,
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
        const demoImageUrl = `https://picsum.photos/seed/${Date.now()}/512/512`
        
        const newVideo: GeneratedVideo = {
          id: Date.now().toString(),
          url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
          thumbnailUrl: demoImageUrl,
          prompt,
          duration: 5,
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
        <div className="flex-1 flex overflow-hidden">
          <div className="w-[500px] border-r border-border flex-shrink-0">
            <GenerationPanel
              mode={generationMode}
              onModeChange={setGenerationMode}
              selectedCharacter={selectedCharacter}
              onGenerate={handleGenerate}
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

      <Toaster position="top-right" />
    </div>
  )
}

export default App