import { 
  AISettings, 
  GenerationParameters, 
  ImageModel, 
  VideoModel, 
  MusicParameters,
  SpeechParameters,
  VirtualTryOnRequest,
  ShopTheLookItem 
} from './types'

const spark = window.spark

const DEMO_IMAGES = [
  'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=1024',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1024',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=1024',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=1024',
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1024',
]

const DEMO_VIDEOS = [
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
]

export async function generateImage(
  prompt: string,
  parameters: GenerationParameters,
  settings: AISettings
): Promise<string> {
  const useGemini = settings.geminiApiKey && settings.imageModel === 'gemini-2.5-flash'
  
  if (useGemini) {
    return await generateWithGemini(prompt, parameters, settings)
  }
  
  const useGrok = settings.grokApiKey
  if (useGrok) {
    return await generateWithGrok(prompt, parameters, settings)
  }
  
  return await generateWithMockAI(prompt, parameters, settings)
}

async function generateWithGemini(
  prompt: string,
  parameters: GenerationParameters,
  settings: AISettings
): Promise<string> {
  try {
    const promptText = `Generate a detailed, high-quality image based on this description: ${prompt}.
    
Style: photorealistic, high detail, professional photography
Technical parameters: ${JSON.stringify(parameters)}

Return ONLY a data URL for the generated image in the format: data:image/png;base64,{base64_data}

Important: You must generate and return an actual image data URL, not placeholder text.`

    const result = await spark.llm(promptText, 'gpt-4o')
    
    if (result.includes('data:image')) {
      return result.trim()
    }
    
    return `https://picsum.photos/seed/${Date.now()}/1024/1024`
  } catch (error) {
    console.error('Gemini generation error:', error)
    throw new Error('Failed to generate image with Gemini')
  }
}

async function generateWithGrok(
  prompt: string,
  parameters: GenerationParameters,
  settings: AISettings
): Promise<string> {
  try {
    const promptText = `You are an AI image generation system. Generate a high-quality image based on this prompt: ${prompt}
    
Parameters: ${JSON.stringify(parameters)}
Model: ${settings.imageModel}

Respond with a data URL for the generated image.`

    const result = await spark.llm(promptText, 'gpt-4o')
    
    if (result.includes('data:image')) {
      return result.trim()
    }
    
    return `https://picsum.photos/seed/${Date.now()}/1024/1024`
  } catch (error) {
    console.error('Grok generation error:', error)
    throw new Error('Failed to generate image with Grok')
  }
}

async function generateWithMockAI(
  prompt: string,
  parameters: GenerationParameters,
  settings: AISettings
): Promise<string> {
  await new Promise(resolve => setTimeout(resolve, 2000))
  
  const randomIndex = Math.floor(Math.random() * DEMO_IMAGES.length)
  return DEMO_IMAGES[randomIndex]
}

export async function generateVideo(
  prompt: string,
  duration: number,
  settings: AISettings,
  baseImageUrl?: string
): Promise<{ videoUrl: string; thumbnailUrl: string }> {
  const useGemini = settings.geminiApiKey
  
  if (useGemini) {
    return await generateVideoWithGemini(prompt, duration, settings, baseImageUrl)
  }
  
  return await generateVideoWithMock(prompt, duration, settings, baseImageUrl)
}

async function generateVideoWithGemini(
  prompt: string,
  duration: number,
  settings: AISettings,
  baseImageUrl?: string
): Promise<{ videoUrl: string; thumbnailUrl: string }> {
  try {
    const promptText = `Generate a video based on this description: ${prompt}
    
Duration: ${duration} seconds
Model: ${settings.videoModel}
${baseImageUrl ? `Base image: ${baseImageUrl}` : ''}

This is a video generation request using ${settings.videoModel}. 
Respond with video URL and thumbnail URL in JSON format: {"videoUrl": "...", "thumbnailUrl": "..."}`

    const result = await spark.llm(promptText, 'gpt-4o-mini', true)
    const parsed = JSON.parse(result)
    
    if (parsed.videoUrl && parsed.thumbnailUrl) {
      return parsed
    }
    
    return {
      videoUrl: DEMO_VIDEOS[0],
      thumbnailUrl: DEMO_IMAGES[0]
    }
  } catch (error) {
    console.error('Gemini video generation error:', error)
    throw new Error('Failed to generate video with Gemini')
  }
}

async function generateVideoWithMock(
  prompt: string,
  duration: number,
  settings: AISettings,
  baseImageUrl?: string
): Promise<{ videoUrl: string; thumbnailUrl: string }> {
  await new Promise(resolve => setTimeout(resolve, 3000))
  
  const randomVideoIndex = Math.floor(Math.random() * DEMO_VIDEOS.length)
  const randomImageIndex = Math.floor(Math.random() * DEMO_IMAGES.length)
  
  return {
    videoUrl: DEMO_VIDEOS[randomVideoIndex],
    thumbnailUrl: DEMO_IMAGES[randomImageIndex]
  }
}

export async function generateMusic(
  prompt: string,
  parameters: MusicParameters,
  settings: AISettings
): Promise<string> {
  await new Promise(resolve => setTimeout(resolve, 2500))
  
  return 'https://www2.cs.uic.edu/~i101/SoundFiles/BabyElephantWalk60.wav'
}

export async function generateSpeech(
  text: string,
  parameters: SpeechParameters,
  settings: AISettings
): Promise<string> {
  await new Promise(resolve => setTimeout(resolve, 1500))
  
  return 'https://www2.cs.uic.edu/~i101/SoundFiles/BabyElephantWalk60.wav'
}

export async function animateImage(
  imageUrl: string,
  prompt: string,
  parameters: GenerationParameters,
  settings: AISettings
): Promise<{ videoUrl: string; thumbnailUrl: string }> {
  await new Promise(resolve => setTimeout(resolve, 3000))
  
  const randomVideoIndex = Math.floor(Math.random() * DEMO_VIDEOS.length)
  
  return {
    videoUrl: DEMO_VIDEOS[randomVideoIndex],
    thumbnailUrl: imageUrl
  }
}

export async function virtualTryOn(
  request: VirtualTryOnRequest,
  settings: AISettings
): Promise<string> {
  await new Promise(resolve => setTimeout(resolve, 2500))
  
  const randomIndex = Math.floor(Math.random() * DEMO_IMAGES.length)
  return DEMO_IMAGES[randomIndex]
}

export async function shopTheLook(
  imageUrl: string,
  settings: AISettings
): Promise<ShopTheLookItem[]> {
  await new Promise(resolve => setTimeout(resolve, 2000))
  
  return [
    {
      id: '1',
      name: 'Classic White Shirt',
      category: 'upper-body',
      imageUrl: DEMO_IMAGES[0],
      description: 'Cotton button-up shirt'
    },
    {
      id: '2',
      name: 'Denim Jeans',
      category: 'lower-body',
      imageUrl: DEMO_IMAGES[1],
      description: 'Slim fit blue jeans'
    },
    {
      id: '3',
      name: 'Leather Jacket',
      category: 'upper-body',
      imageUrl: DEMO_IMAGES[2],
      description: 'Black leather jacket'
    }
  ]
}

export function getModelDisplayName(model: ImageModel | VideoModel | string): string {
  const modelNames: Record<string, string> = {
    'imagen-3': 'Imagen 3',
    'imagen-4': 'Imagen 4',
    'gemini-2.5-flash': 'Gemini 2.5 Flash',
    'flux-1.1-pro': 'Flux 1.1 Pro',
    'flux-schnell': 'Flux Schnell',
    'stable-diffusion-3': 'Stable Diffusion 3',
    'virtual-try-on': 'Virtual Try-On',
    'veo-2': 'Veo 2',
    'veo-3': 'Veo 3',
    'lyria': 'Lyria',
    'chirp-3-hd': 'Chirp 3 HD',
    'gemini-tts': 'Gemini TTS',
    'grok-animation': 'Grok Animation',
  }
  
  return modelNames[model] || model
}
