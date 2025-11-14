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
