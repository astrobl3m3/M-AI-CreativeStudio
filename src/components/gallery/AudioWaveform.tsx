import { useEffect, useRef } from 'react'

interface AudioWaveformProps {
  audioRef: React.RefObject<HTMLAudioElement | null>
  isPlaying: boolean
  color?: string
  className?: string
}

export function AudioWaveform({
  audioRef,
  isPlaying,
  color = 'rgba(120, 119, 198, 0.8)',
  className = '',
}: AudioWaveformProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const animationRef = useRef<number | undefined>(undefined)
  const barsRef = useRef<number[]>([])
  const targetBarsRef = useRef<number[]>([])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const barCount = 40
    if (barsRef.current.length === 0) {
      barsRef.current = Array.from({ length: barCount }, (_, i) => 
        Math.sin(i * 0.5) * 0.3 + Math.cos(i * 0.7) * 0.2 + 0.3
      )
      targetBarsRef.current = [...barsRef.current]
    }

    const draw = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = window.devicePixelRatio || 1
      
      if (canvas.width !== rect.width * dpr || canvas.height !== rect.height * dpr) {
        canvas.width = rect.width * dpr
        canvas.height = rect.height * dpr
      }

      const ctx = canvas.getContext('2d') as CanvasRenderingContext2D | null
      if (!ctx) return

      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.scale(dpr, dpr)

      const width = rect.width
      const height = rect.height
      const barWidth = 3
      const barGap = 2
      const totalBarWidth = barWidth + barGap
      const actualBarCount = Math.min(barCount, Math.floor(width / totalBarWidth))
      const startX = (width - (actualBarCount * totalBarWidth - barGap)) / 2

      if (isPlaying) {
        for (let i = 0; i < actualBarCount; i++) {
          if (Math.random() > 0.8) {
            targetBarsRef.current[i] = Math.random() * 0.9 + 0.1
          }
        }
      } else {
        for (let i = 0; i < actualBarCount; i++) {
          targetBarsRef.current[i] = Math.sin(i * 0.5) * 0.3 + Math.cos(i * 0.7) * 0.2 + 0.3
        }
      }

      for (let i = 0; i < actualBarCount; i++) {
        barsRef.current[i] = barsRef.current[i] + (targetBarsRef.current[i] - barsRef.current[i]) * 0.15
      }

      for (let i = 0; i < actualBarCount; i++) {
        const barHeight = barsRef.current[i] * height * (isPlaying ? 0.8 : 0.4)
        const x = startX + i * totalBarWidth
        const y = height - barHeight

        const gradient = ctx.createLinearGradient(x, y, x, height)
        gradient.addColorStop(0, color)
        gradient.addColorStop(1, color.replace(/[\d.]+\)$/, '0.3)'))

        ctx.fillStyle = gradient
        ctx.fillRect(x, y, barWidth, barHeight)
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

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{ width: '100%', height: '100%' }}
    />
  )
}
