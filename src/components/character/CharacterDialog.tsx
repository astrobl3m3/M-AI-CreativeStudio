import { useState, useEffect } from 'react'
import { Character } from '@/lib/types'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Upload } from '@phosphor-icons/react'

interface CharacterDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSave: (character: Omit<Character, 'id' | 'createdAt' | 'updatedAt'>, characterId?: string) => void
  character?: Character
}

export function CharacterDialog({ open, onOpenChange, onSave, character }: CharacterDialogProps) {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [tags, setTags] = useState('')
  const [imageUrl, setImageUrl] = useState('')
  const [imageFile, setImageFile] = useState<File | null>(null)

  useEffect(() => {
    if (character) {
      setName(character.name)
      setDescription(character.description)
      setTags(character.tags.join(', '))
      setImageUrl(character.referenceImageUrl)
    } else {
      setName('')
      setDescription('')
      setTags('')
      setImageUrl('')
      setImageFile(null)
    }
  }, [character, open])

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setImageFile(file)
      const reader = new FileReader()
      reader.onload = (e) => {
        setImageUrl(e.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSave = () => {
    if (!name || !imageUrl) return

    onSave({
      name,
      description,
      referenceImageUrl: imageUrl,
      tags: tags.split(',').map(t => t.trim()).filter(Boolean),
    }, character?.id)

    if (!character) {
      setName('')
      setDescription('')
      setTags('')
      setImageUrl('')
      setImageFile(null)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>{character ? 'Edit Character' : 'Create New Character'}</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="character-name">Character Name</Label>
            <Input
              id="character-name"
              placeholder="e.g., Luna the Explorer"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="character-description">Description</Label>
            <Textarea
              id="character-description"
              placeholder="Describe the character's appearance, personality, and key features..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="character-tags">Tags (comma-separated)</Label>
            <Input
              id="character-tags"
              placeholder="e.g., fantasy, warrior, female"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label>Reference Image</Label>
            <div className="flex items-center gap-4">
              <div className="flex-1">
                <label htmlFor="character-image" className="cursor-pointer">
                  <div className="flex items-center gap-2 px-4 py-2 border border-input rounded-md hover:bg-accent/10 transition-colors">
                    <Upload size={20} />
                    <span className="text-sm">
                      {imageFile ? imageFile.name : 'Upload Image'}
                    </span>
                  </div>
                  <input
                    id="character-image"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleImageChange}
                  />
                </label>
              </div>
              {imageUrl && (
                <div className="w-20 h-20 rounded-md overflow-hidden border border-border">
                  <img
                    src={imageUrl}
                    alt="Preview"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSave} disabled={!name || !imageUrl}>
            {character ? 'Update' : 'Create'} Character
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
