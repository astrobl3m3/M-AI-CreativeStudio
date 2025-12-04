import { motion } from 'framer-motion'
import { Sparkle } from '@phosphor-icons/react'

interface GenerationLoaderProps {
  isVisible: boolean
  mode: string
}

export function GenerationLoader({ isVisible, mode }: GenerationLoaderProps) {
  if (!isVisible) return null

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm"
    >
      <div className="flex flex-col items-center gap-4">
        <motion.div
          animate={{
            rotate: 360,
            scale: [1, 1.1, 1],
          }}
          transition={{
            rotate: { duration: 2, repeat: Infinity, ease: "linear" },
            scale: { duration: 1, repeat: Infinity, ease: "easeInOut" },
          }}
          className="relative"
        >
          <Sparkle size={48} weight="fill" className="text-primary" />
          <motion.div
            animate={{
              scale: [0, 1.5],
              opacity: [0.5, 0],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeOut",
            }}
            className="absolute inset-0 rounded-full bg-primary/30"
          />
        </motion.div>
        <div className="text-center">
          <p className="text-lg font-medium">Generating {mode}...</p>
          <p className="text-sm text-muted-foreground mt-1">This may take a few moments</p>
        </div>
      </div>
    </motion.div>
  )
}
