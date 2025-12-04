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
      <div className="p-4 border-b border-border/50">
        <div className="flex items-center gap-2 mb-3">
          <UserCircle size={22} className="text-primary" weight="fill" />
          <h2 className="text-base font-semibold">Characters</h2>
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
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-3">
                <UserCircle size={32} className="text-primary" />
              </div>
              <p className="text-xs text-muted-foreground mb-4">
                No characters yet. Create your first character for consistent storytelling.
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
