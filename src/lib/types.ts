export interface Character {
  id: string
  name: string
  description: string
  referenceImageUrl: string
  tags: string[]
  createdAt: number
  updatedAt: number
}

export interface GeneratedImage {
  id: string
  url: string
  prompt: string
  characterId?: string
  style?: string
  parameters: GenerationParameters
  createdAt: number
  projectId?: string
  sceneId?: string
}

export interface GeneratedVideo {
  id: string
  url: string
  thumbnailUrl: string
  prompt: string
  baseImageId?: string
  duration: number
  createdAt: number
  projectId?: string
  sceneId?: string
}

export interface GenerationParameters {
  steps?: number
  guidanceScale?: number
  negativePrompt?: string
  seed?: number
  sourceImageUrl?: string
  strength?: number
  denoiseStrength?: number
  cfgScale?: number
  referenceModel?: 'ip-adapter' | 'controlnet-tile' | 'face-fix' | 'none'
  videoDuration?: number
}

export interface Project {
  id: string
  name: string
  description: string
  scenes: Scene[]
  createdAt: number
  updatedAt: number
}

export interface Scene {
  id: string
  name: string
  order: number
  imageIds: string[]
  videoIds: string[]
}

export type GenerationMode = 'image' | 'video'
export type GenerationStatus = 'idle' | 'generating' | 'success' | 'error'

export type ImageModel = 'imagen-3' | 'imagen-4' | 'gemini-2.5-flash' | 'virtual-try-on'
export type VideoModel = 'veo-2' | 'veo-3'
export type MusicModel = 'lyria'
export type SpeechModel = 'chirp-3-hd' | 'gemini-tts'

export interface AISettings {
  imageModel: ImageModel
  videoModel: VideoModel
  musicModel: MusicModel
  speechModel: SpeechModel
  grokApiKey?: string
  geminiApiKey?: string
  useVertexAI: boolean
  vertexProjectId?: string
}
