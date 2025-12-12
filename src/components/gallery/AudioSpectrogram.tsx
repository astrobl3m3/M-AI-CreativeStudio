import { useEffect, useRef, useState } from 'react'

interface AudioSpectrogramProps {
  audioRef: React.RefObject<HTMLAudioElement | null>
  isPlaying: boolean
  color?: string
  className?: string
}

export function AudioSpectrogram({
  audioRef,
  isPlaying,
  color = 'rgba(120, 119, 198, 0.9)',
  className = '',
}: AudioSpectrogramProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const animationRef = useRef<number | undefined>(undefined)
  const analyserRef = useRef<AnalyserNode | null>(null)
  const audioContextRef = useRef<AudioContext | null>(null)
  const sourceRef = useRef<MediaElementAudioSourceNode | null>(null)
  const spectrogramDataRef = useRef<number[][]>([])
  const [isInitialized, setIsInitialized] = useState(false)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio || isInitialized) return

    const initAudioContext = () => {
      if (audioContextRef.current) return

      try {
        const AudioContext = window.AudioContext || (window as any).webkitAudioContext
        audioContextRef.current = new AudioContext()
        analyserRef.current = audioContextRef.current.createAnalyser()
        analyserRef.current.fftSize = 2048
        analyserRef.current.smoothingTimeConstant = 0.8

        sourceRef.current = audioContextRef.current.createMediaElementSource(audio)
        sourceRef.current.connect(analyserRef.current)
        analyserRef.current.connect(audioContextRef.current.destination)

        setIsInitialized(true)
      } catch (error) {
        console.error('Error initializing audio context:', error)
      }
    }

    audio.addEventListener('play', initAudioContext, { once: true })

    return () => {
      audio.removeEventListener('play', initAudioContext)
    }
  }, [audioRef, isInitialized])

  useEffect(() => {
    const canvas = canvasRef.current
    const analyser = analyserRef.current
    if (!canvas || !analyser) return

    const bufferLength = analyser.frequencyBinCount
    const dataArray = new Uint8Array(bufferLength)
    const maxColumns = 200

    const draw = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = window.devicePixelRatio || 1

      if (canvas.width !== rect.width * dpr || canvas.height !== rect.height * dpr) {
        canvas.width = rect.width * dpr
        canvas.height = rect.height * dpr
      }

      const ctx = canvas.getContext('2d')
      if (!ctx) return

      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.scale(dpr, dpr)

      const width = rect.width
      const height = rect.height

      if (isPlaying) {
        analyser.getByteFrequencyData(dataArray)

        const frequencySlice: number[] = []
        const sampleSize = 64
        for (let i = 0; i < sampleSize; i++) {
          frequencySlice.push(dataArray[i])
        }

        spectrogramDataRef.current.push(frequencySlice)

        if (spectrogramDataRef.current.length > maxColumns) {
          spectrogramDataRef.current.shift()
        }
      }

      const columnWidth = width / maxColumns
      const rowHeight = height / 64

      for (let col = 0; col < spectrogramDataRef.current.length; col++) {
        const slice = spectrogramDataRef.current[col]
        const x = col * columnWidth

        for (let row = 0; row < slice.length; row++) {
          const value = slice[row]
          const normalizedValue = value / 255
          const y = height - (row + 1) * rowHeight

          const hue = color.match(/\d+/g)
            ? parseInt(color.match(/\d+/g)![0])
            : 270
          const saturation = Math.min(100, 50 + normalizedValue * 50)
          const lightness = Math.min(70, 20 + normalizedValue * 50)
          const alpha = Math.max(0.3, normalizedValue)

          ctx.fillStyle = `hsla(${hue}, ${saturation}%, ${lightness}%, ${alpha})`
          ctx.fillRect(x, y, columnWidth + 1, rowHeight + 1)
        }
      }

      ctx.setTransform(1, 0, 0, 1, 0, 0)

      animationRef.current = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [isPlaying, color])

  useEffect(() => {
    return () => {
      if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
        audioContextRef.current.close()
      }
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{ width: '100%', height: '100%' }}
    />
  )
}
