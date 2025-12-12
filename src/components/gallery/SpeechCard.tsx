import { GeneratedSpeech } from '@/lib/types'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Play, Pause, DownloadSimple, Trash, Microphone, ChartBar } from '@phosphor-icons/react'
import { useState, useRef, useEffect } from 'react'
import { AudioWaveform } from './AudioWaveform'
import { AudioSpectrogram } from './AudioSpectrogram'

interface SpeechCardProps {
  speech: GeneratedSpeech
  onDownload?: (speech: GeneratedSpeech) => void
  onDelete?: (speechId: string) => void
  onView?: (speech: GeneratedSpeech) => void
}

export function SpeechCard({ speech, onDownload, onDelete, onView }: SpeechCardProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [showSpectrogram, setShowSpectrogram] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const updateTime = () => setCurrentTime(audio.currentTime)
    const handleEnded = () => setIsPlaying(false)

    audio.addEventListener('timeupdate', updateTime)
    audio.addEventListener('ended', handleEnded)

    return () => {
      audio.removeEventListener('timeupdate', updateTime)
      audio.removeEventListener('ended', handleEnded)
    }
  }, [])

  const togglePlay = async (e: React.MouseEvent) => {
    e.stopPropagation()
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying) {
      audio.pause()
    } else {
      try {
        await audio.play()
      } catch (error) {
        console.error('Error playing audio:', error)
      }
    }
    setIsPlaying(!isPlaying)
  }

  const handleDownload = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (onDownload) {
      onDownload(speech)
    } else {
      const link = document.createElement('a')
      link.href = speech.url
      link.download = `speech-${speech.id}.mp3`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    }
  }

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation()
    onDelete?.(speech.id)
  }

  const handleView = () => {
    onView?.(speech)
  }

  const toggleVisualization = (e: React.MouseEvent) => {
    e.stopPropagation()
    setShowSpectrogram(!showSpectrogram)
  }

  const progress = speech.duration > 0 ? (currentTime / speech.duration) * 100 : 0

  return (
    <Card 
      className="group overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer border-border/50 bg-card/80 backdrop-blur-sm"
      onClick={handleView}
    >
      <div className="relative aspect-square bg-gradient-to-br from-blue-500/20 via-cyan-500/20 to-teal-500/20 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(96,165,250,0.3),transparent_70%)]" />
        
        <div className="absolute inset-0 p-8 flex items-center justify-center">
          {showSpectrogram ? (
            <AudioSpectrogram 
              audioRef={audioRef} 
              isPlaying={isPlaying}
              color="rgba(34, 211, 238, 0.8)"
              className="w-full h-full"
            />
          ) : (
            <AudioWaveform 
              audioRef={audioRef} 
              isPlaying={isPlaying}
              color="rgba(34, 211, 238, 0.8)"
              className="w-full h-full"
            />
          )}
        </div>
        
        {!showSpectrogram && (
          <Microphone 
            size={80} 
            weight="thin" 
            className={`text-cyan-400/40 transition-all duration-300 ${isPlaying ? 'scale-110 opacity-70' : 'scale-100 opacity-40'}`} 
          />
        )}
        
        <Button
          size="icon"
          variant="ghost"
          onClick={toggleVisualization}
          className="absolute top-2 right-2 w-8 h-8 bg-black/40 hover:bg-black/60 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <ChartBar size={16} weight="bold" className="text-white" />
        </Button>
        
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        <div className="absolute inset-0 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <Button
            size="sm"
            onClick={togglePlay}
            className="bg-primary/90 hover:bg-primary backdrop-blur-sm shadow-lg"
          >
            {isPlaying ? <Pause size={20} weight="fill" /> : <Play size={20} weight="fill" />}
          </Button>
          <Button
            size="sm"
            variant="secondary"
            onClick={handleDownload}
            className="bg-secondary/90 hover:bg-secondary backdrop-blur-sm shadow-lg"
          >
            <DownloadSimple size={20} weight="bold" />
          </Button>
          {onDelete && (
            <Button
              size="sm"
              variant="destructive"
              onClick={handleDelete}
              className="bg-destructive/90 hover:bg-destructive backdrop-blur-sm shadow-lg"
            >
              <Trash size={20} weight="bold" />
            </Button>
          )}
        </div>

        {isPlaying && (
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary/20">
            <div 
              className="h-full bg-primary transition-all duration-100"
              style={{ width: `${progress}%` }}
            />
          </div>
        )}
      </div>

      <div className="p-3 space-y-2">
        <p className="text-sm font-medium line-clamp-2 min-h-[2.5rem]">
          {speech.text}
        </p>
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>{speech.duration}s</span>
          {speech.voice && (
            <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary">
              {speech.voice}
            </span>
          )}
          {speech.language && <span>{speech.language}</span>}
        </div>
      </div>

      <audio ref={audioRef} src={speech.url} preload="metadata" />
    </Card>
  )
}
