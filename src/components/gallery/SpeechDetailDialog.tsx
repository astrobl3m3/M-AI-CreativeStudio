import { GeneratedSpeech } from '@/lib/types'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Play, Pause, DownloadSimple, Microphone, Waveform, ChartBar } from '@phosphor-icons/react'
import { useState, useRef, useEffect } from 'react'
import { Separator } from '@/components/ui/separator'
import { AudioWaveform } from './AudioWaveform'
import { AudioSpectrogram } from './AudioSpectrogram'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'

interface SpeechDetailDialogProps {
  speech: GeneratedSpeech | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function SpeechDetailDialog({ speech, open, onOpenChange }: SpeechDetailDialogProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [visualizationType, setVisualizationType] = useState<'waveform' | 'spectrogram'>('waveform')
  const audioRef = useRef<HTMLAudioElement>(null)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const updateTime = () => setCurrentTime(audio.currentTime)
    const updateDuration = () => setDuration(audio.duration)
    const handleEnded = () => setIsPlaying(false)

    audio.addEventListener('timeupdate', updateTime)
    audio.addEventListener('loadedmetadata', updateDuration)
    audio.addEventListener('ended', handleEnded)

    return () => {
      audio.removeEventListener('timeupdate', updateTime)
      audio.removeEventListener('loadedmetadata', updateDuration)
      audio.removeEventListener('ended', handleEnded)
    }
  }, [speech])

  useEffect(() => {
    if (!open) {
      audioRef.current?.pause()
      setIsPlaying(false)
      setCurrentTime(0)
    }
  }, [open])

  const togglePlay = async () => {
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

  const handleDownload = () => {
    if (!speech) return
    const link = document.createElement('a')
    link.href = speech.url
    link.download = `speech-${speech.id}.mp3`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const audio = audioRef.current
    if (!audio || !duration) return

    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const percentage = x / rect.width
    audio.currentTime = percentage * duration
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0

  if (!speech) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Speech Details</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          <div className="space-y-3">
            <Tabs value={visualizationType} onValueChange={(v) => setVisualizationType(v as 'waveform' | 'spectrogram')}>
              <TabsList className="grid w-full max-w-md grid-cols-2">
                <TabsTrigger value="waveform" className="gap-2">
                  <Waveform size={18} weight="bold" />
                  Waveform
                </TabsTrigger>
                <TabsTrigger value="spectrogram" className="gap-2">
                  <ChartBar size={18} weight="bold" />
                  Spectrogram
                </TabsTrigger>
              </TabsList>
            </Tabs>

            <div className="relative aspect-video bg-gradient-to-br from-blue-500/20 via-cyan-500/20 to-teal-500/20 rounded-lg flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(96,165,250,0.4),transparent_70%)]" />
              
              <div className="absolute inset-0 p-12 flex items-center justify-center">
                {visualizationType === 'waveform' ? (
                  <AudioWaveform 
                    audioRef={audioRef} 
                    isPlaying={isPlaying}
                    color="rgba(34, 211, 238, 0.9)"
                    className="w-full h-full"
                  />
                ) : (
                  <AudioSpectrogram 
                    audioRef={audioRef} 
                    isPlaying={isPlaying}
                    color="rgba(34, 211, 238, 0.9)"
                    className="w-full h-full"
                  />
                )}
              </div>
              
              {visualizationType === 'waveform' && (
                <Microphone 
                  size={120} 
                  weight="thin" 
                  className={`text-cyan-400/30 relative z-10 transition-all duration-300 ${isPlaying ? 'scale-110' : 'scale-100'}`}
                />
              )}
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Button
                size="lg"
                onClick={togglePlay}
                className="w-14 h-14 rounded-full"
              >
                {isPlaying ? <Pause size={24} weight="fill" /> : <Play size={24} weight="fill" />}
              </Button>
              <div className="flex-1 space-y-2">
                <div 
                  className="h-2 bg-muted rounded-full cursor-pointer relative overflow-hidden"
                  onClick={handleSeek}
                >
                  <div 
                    className="absolute inset-y-0 left-0 bg-primary rounded-full transition-all"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>{formatTime(currentTime)}</span>
                  <span>{formatTime(duration || speech.duration)}</span>
                </div>
              </div>
              <Button
                variant="outline"
                size="lg"
                onClick={handleDownload}
                className="gap-2"
              >
                <DownloadSimple size={20} weight="bold" />
                Download
              </Button>
            </div>

            <Separator />

            <div className="space-y-3">
              <div>
                <h4 className="text-sm font-medium text-muted-foreground mb-1">Text</h4>
                <p className="text-sm leading-relaxed">{speech.text}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="text-sm font-medium text-muted-foreground mb-1">Duration</h4>
                  <p className="text-sm">{speech.duration} seconds</p>
                </div>
                {speech.voice && (
                  <div>
                    <h4 className="text-sm font-medium text-muted-foreground mb-1">Voice</h4>
                    <p className="text-sm capitalize">{speech.voice}</p>
                  </div>
                )}
                {speech.language && (
                  <div>
                    <h4 className="text-sm font-medium text-muted-foreground mb-1">Language</h4>
                    <p className="text-sm">{speech.language}</p>
                  </div>
                )}
                <div>
                  <h4 className="text-sm font-medium text-muted-foreground mb-1">Created</h4>
                  <p className="text-sm">{new Date(speech.createdAt).toLocaleString()}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <audio ref={audioRef} src={speech.url} preload="metadata" />
      </DialogContent>
    </Dialog>
  )
}
