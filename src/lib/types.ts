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
  engine?: ImageEngine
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
  isAnimated?: boolean
}

export interface GeneratedMusic {
  id: string
  url: string
  prompt: string
  duration: number
  tempo?: number
  mood?: string
  createdAt: number
}

export interface GeneratedSpeech {
  id: string
  url: string
  text: string
  voice?: string
  language?: string
  duration: number
  createdAt: number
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
  animationStyle?: 'smooth' | 'dynamic' | 'cinematic'
  cameraMotion?: 'static' | 'pan' | 'zoom' | 'orbit'
}

export interface MusicParameters {
  duration: number
  tempo?: number
  mood?: string
  instruments?: string[]
  genre?: string
}

export interface SpeechParameters {
  voice?: string
  language?: string
  speed?: number
  pitch?: number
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

export interface VirtualTryOnRequest {
  characterImageUrl: string
  garmentImageUrl: string
  category: 'upper-body' | 'lower-body' | 'full-body' | 'accessories'
}

export interface ShopTheLookItem {
  id: string
  name: string
  category: string
  imageUrl: string
  description?: string
}

export type GenerationMode = 'image' | 'video' | 'music' | 'speech' | 'animation'
export type GenerationStatus = 'idle' | 'generating' | 'success' | 'error'

export type ImageEngine = 
  | 'pollinations-flux'
  | 'pollinations-turbo'
  | 'pollinations-flux-realism'
  | 'pollinations-flux-anime'
  | 'pollinations-flux-3d'
  | 'pollinations-flux-cablyai'
  | 'pollinations-flux-pro'
  | 'imagine-ai'
  | 'dezgo-sdxl'
  | 'dezgo-anime'
  | 'clipdrop-sdxl'
  | 'craiyon'
  | 'stablediffusion-web'
  | 'dreamstudio-free'
  | 'artbreeder'
  | 'pixelcut-ai'
  | 'imgcreator'
  | 'picfinder-ai'
  | 'replicate-flux-schnell'
  | 'replicate-flux-pro'
  | 'replicate-sdxl-turbo'
  | 'fal-flux-dev'
  | 'fal-flux-pro'
  | 'fal-auraflow'
  | 'together-flux-schnell'
  | 'huggingface-sdxl'
  | 'huggingface-playground'
  | 'stability-sd3'
  | 'stability-ultra'
  | 'segmind-sdxl'
  | 'segmind-ssd'
  | 'prodia-sdxl'
  | 'prodia-sd15'
  | 'deepai-text2img'
  | 'midjourney'
  | 'dalle-3'
  | 'leonardo-ai'
  | 'ideogram-ai'
  | 'recraft-v3'
  | 'krea-ai'
  | 'freepik-mystic'
  | 'black-forest-flux-pro'
  | 'google-imagen-3'
  | 'google-gemini-imagen'
  | 'meta-emu'
  | 'grok-imagen'
  | 'wombo-dream'
  | 'artbreeder-composer'
  | 'local-model'
  | string

export type VideoEngine = 
  | 'pollinations-video'
  | 'replicate-zeroscope'
  | 'replicate-stable-video'
  | 'replicate-cogvideox'
  | 'replicate-ltx-video'
  | 'stability-stable-video'
  | 'runway-gen2'
  | 'runway-gen3'
  | 'pika-labs'
  | 'luma-dream-machine'
  | 'luma-ray'
  | 'haiper-video'
  | 'genmo-replay'
  | 'genmo-mochi'
  | 'fal-animatediff'
  | 'fal-cogvideox'
  | 'fal-ltx-video'
  | 'kling-ai'
  | 'minimax-video'
  | 'cogvideox-5b'
  | 'google-veo-2'
  | 'meta-make-a-video'
  | string

export type ImageModel = 'imagen-3' | 'imagen-4' | 'gemini-2.5-flash' | 'flux-1.1-pro' | 'flux-schnell' | 'stable-diffusion-3' | 'virtual-try-on'
export type VideoModel = 'veo-2' | 'veo-3'
export type MusicModel = 'lyria'
export type SpeechModel = 'chirp-3-hd' | 'gemini-tts'
export type AnimationModel = 'grok-animation'

export interface CustomConnector {
  id: string
  name: string
  type: 'image' | 'video'
  endpoint: string
  apiKey?: string
  method?: 'GET' | 'POST'
  headers?: Record<string, string>
  createdAt: number
}

export interface BatchPrompt {
  id: string
  prompt: string
  enabled: boolean
}

export interface UpscaleParameters {
  scale: number
  model: 'esrgan' | 'realesrgan' | 'swinir'
  denoiseStrength?: number
}

export interface AISettings {
  imageModel: ImageModel
  videoModel: VideoModel
  musicModel: MusicModel
  speechModel: SpeechModel
  animationModel: AnimationModel
  activeEngines: ImageEngine[]
  activeVideoEngines?: VideoEngine[]
  grokApiKey?: string
  geminiApiKey?: string
  metaAiApiKey?: string
  googleAiApiKey?: string
  useVertexAI: boolean
  vertexProjectId?: string
  customConnectors?: CustomConnector[]
  replicateApiKey?: string
  falApiKey?: string
  togetherApiKey?: string
  huggingfaceApiKey?: string
  stabilityApiKey?: string
  segmindApiKey?: string
  prodiaApiKey?: string
  deepaiApiKey?: string
  midjourneyApiKey?: string
  dalleApiKey?: string
  leonardoApiKey?: string
  openaiApiKey?: string
  clipdropApiKey?: string
  runwayApiKey?: string
  lumaApiKey?: string
  haiperApiKey?: string
  ideogramApiKey?: string
  recraftApiKey?: string
  kreaApiKey?: string
  freepikApiKey?: string
  blackForestApiKey?: string
  klingApiKey?: string
  minimaxApiKey?: string
  womboApiKey?: string
  localModelEndpoint?: string
  localModelType?: 'stable-diffusion' | 'flux' | 'sdxl' | 'custom'
}

export interface LocalModelConfig {
  endpoint: string
  type: 'stable-diffusion' | 'flux' | 'sdxl' | 'custom'
  authToken?: string
  params?: Record<string, any>
}

export interface EngineProgress {
  engine: ImageEngine | VideoEngine
  status: 'pending' | 'processing' | 'success' | 'error'
  progress: number
  startTime?: number
  endTime?: number
  error?: string
}

export interface BatchGenerationProgress {
  promptId: string
  prompt: string
  engines: EngineProgress[]
  totalEngines: number
  completedEngines: number
}

export interface EngineAnalytics {
  engine: ImageEngine | VideoEngine
  totalRequests: number
  successfulRequests: number
  failedRequests: number
  averageResponseTime: number
  lastUsed?: number
  successRate: number
}

export interface EnginePreset {
  id: string
  name: string
  description: string
  engines: ImageEngine[]
  icon?: string
  isPremium?: boolean
}
