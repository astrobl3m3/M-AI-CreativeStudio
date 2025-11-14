import { Character } from '@/lib/types'
import { CharacterCard } from './CharacterCard'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Plus, UserCircle } from '@phosphor-icons/react'

interface CharacterLibraryProps {
  characters: Character[]
  selectedCharacterId?: string
  onSelectCharacter: (characterId: string | undefined) => void
  onNewCharacter: () => void
  onEditCharacter?: (character: Character) => void
  onDeleteCharacter?: (characterId: string) => void
  onCloneCharacter?: (character: Character) => void
}

export function CharacterLibrary({
  characters,
  selectedCharacterId,
  onSelectCharacter,
  onNewCharacter,
  onEditCharacter,
  onDeleteCharacter,
  onCloneCharacter,
}: CharacterLibraryProps) {
  const handleCardClick = (characterId: string) => {
    if (selectedCharacterId === characterId) {
      onSelectCharacter(undefined)
    } else {
      onSelectCharacter(characterId)
    }
  }

  return (
    <div className="h-full flex flex-col">
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <UserCircle size={24} className="text-primary" weight="fill" />
            <h2 className="text-lg font-semibold">Character Library</h2>
          </div>
        </div>
        <Button onClick={onNewCharacter} className="w-full" size="sm">
          <Plus size={18} weight="bold" />
          New Character
        </Button>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-4 space-y-3">
          {characters.length === 0 ? (
            <div className="text-center py-12 px-4">
              <UserCircle size={48} className="text-muted-foreground mx-auto mb-3" />
              <p className="text-sm text-muted-foreground mb-4">
                No characters yet. Create your first character to get started with consistent storytelling.
              </p>
            </div>
          ) : (
            characters.map((character) => (
              <CharacterCard
                key={character.id}
                character={character}
                selected={character.id === selectedCharacterId}
                onClick={() => handleCardClick(character.id)}
                onEdit={onEditCharacter}
                onDelete={onDeleteCharacter}
                onClone={onCloneCharacter}
              />
            ))
          )}
        </div>
      </ScrollArea>
    </div>
  )
}
