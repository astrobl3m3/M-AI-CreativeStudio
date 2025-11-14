import { Character } from '@/lib/types'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { CheckCircle } from '@phosphor-icons/react'
import { cn } from '@/lib/utils'

interface CharacterCardProps {
  character: Character
  selected?: boolean
  onClick?: () => void
}

export function CharacterCard({ character, selected, onClick }: CharacterCardProps) {
  return (
    <Card
      className={cn(
        'relative cursor-pointer overflow-hidden transition-all duration-200 hover:shadow-lg hover:-translate-y-1',
        selected && 'ring-2 ring-accent shadow-lg shadow-accent/20'
      )}
      onClick={onClick}
    >
      <div className="aspect-square overflow-hidden bg-muted">
        <img
          src={character.referenceImageUrl}
          alt={character.name}
          className="h-full w-full object-cover"
        />
      </div>
      {selected && (
        <div className="absolute top-2 right-2">
          <CheckCircle weight="fill" className="text-accent" size={24} />
        </div>
      )}
      <div className="p-3 space-y-2">
        <h3 className="font-medium text-sm leading-tight">{character.name}</h3>
        <p className="text-xs text-muted-foreground line-clamp-2">
          {character.description}
        </p>
        {character.tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {character.tags.slice(0, 2).map((tag) => (
              <Badge key={tag} variant="secondary" className="text-xs px-2 py-0">
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </div>
    </Card>
  )
}
