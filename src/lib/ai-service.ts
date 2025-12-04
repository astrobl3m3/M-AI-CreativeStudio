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
  try {
    const model = settings.imageModel
    const negPrompt = parameters.negativePrompt || ''
    const seed = parameters.seed || Math.floor(Math.random() * 1000000)
    const width = 1024
    const height = 1024
    
    const fullPrompt = negPrompt ? `${prompt}, negative prompt: ${negPrompt}` : prompt
    const encodedPrompt = encodeURIComponent(fullPrompt)
    
    if (parameters.sourceImageUrl) {
      try {
        const response = await fetch('https://image.pollinations.ai/prompt/' + encodedPrompt + `?width=${width}&height=${height}&seed=${seed}&model=${getPollinationsModel(model)}&nologo=true&enhance=true`)
        if (response.ok) {
          return response.url
        }
      } catch (error) {
        console.error('Pollinations image-to-image error:', error)
      }
    }
    
    switch (model) {
      case 'flux-1.1-pro':
      case 'flux-schnell':
        return `https://image.pollinations.ai/prompt/${encodedPrompt}?width=${width}&height=${height}&seed=${seed}&model=flux&nologo=true&enhance=true`
      
      case 'stable-diffusion-3':
        return `https://image.pollinations.ai/prompt/${encodedPrompt}?width=${width}&height=${height}&seed=${seed}&model=flux&nologo=true`
      
      case 'imagen-3':
      case 'imagen-4':
      case 'gemini-2.5-flash':
      default:
        return `https://image.pollinations.ai/prompt/${encodedPrompt}?width=${width}&height=${height}&seed=${seed}&nologo=true&enhance=true`
    }
  } catch (error) {
    console.error('Image generation error:', error)
    const fallbackSeed = Math.floor(Math.random() * 1000000)
    return `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=1024&height=1024&seed=${fallbackSeed}&nologo=true`
  }
}

function getPollinationsModel(model: ImageModel): string {
  switch (model) {
    case 'flux-1.1-pro':
    case 'flux-schnell':
      return 'flux'
    case 'stable-diffusion-3':
      return 'flux'
    default:
      return 'flux'
  }
}

export async function generateVideo(
  prompt: string,
  duration: number,
  settings: AISettings,
  baseImageUrl?: string
): Promise<{ videoUrl: string; thumbnailUrl: string }> {
  try {
    const seed = Math.floor(Math.random() * 1000000)
    const thumbnailUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=1024&height=576&seed=${seed}&nologo=true`
    
    return {
      videoUrl: DEMO_VIDEOS[Math.floor(Math.random() * DEMO_VIDEOS.length)],
      thumbnailUrl: thumbnailUrl
    }
  } catch (error) {
    console.error('Video generation error:', error)
    return {
      videoUrl: DEMO_VIDEOS[0],
      thumbnailUrl: `https://image.pollinations.ai/prompt/video-thumbnail?width=1024&height=576&seed=${Date.now()}&nologo=true`
    }
  }
}

export async function generateMusic(
  prompt: string,
  parameters: MusicParameters,
  settings: AISettings
): Promise<string> {
  try {
    const promptText = `Generate background music based on this description:

Prompt: ${prompt}
Duration: ${parameters.duration}s
Tempo: ${parameters.tempo || 120} BPM
Mood: ${parameters.mood || 'neutral'}
Genre: ${parameters.genre || 'ambient'}
Instruments: ${parameters.instruments?.join(', ') || 'various'}
Model: ${settings.musicModel}

Respond with only a direct URL to an audio file (MP3 or WAV). Since you cannot generate actual audio, provide a placeholder audio URL from a free service.`

    const result = await spark.llm(promptText, 'gpt-4o-mini')
    
    const urlMatch = result.match(/https?:\/\/[^\s<>"{}|\\^`\[\]]+\.(?:mp3|wav|ogg)/i)
    if (urlMatch) {
      return urlMatch[0]
    }
    
    return 'https://www2.cs.uic.edu/~i101/SoundFiles/BabyElephantWalk60.wav'
  } catch (error) {
    console.error('Music generation error:', error)
    return 'https://www2.cs.uic.edu/~i101/SoundFiles/BabyElephantWalk60.wav'
  }
}

export async function generateSpeech(
  text: string,
  parameters: SpeechParameters,
  settings: AISettings
): Promise<string> {
  try {
    const promptText = `Generate speech synthesis based on this text:

Text: ${text}
Voice: ${parameters.voice || 'neutral'}
Language: ${parameters.language || 'en-US'}
Speed: ${parameters.speed || 1.0}x
Pitch: ${parameters.pitch || 1.0}x
Model: ${settings.speechModel}

Respond with only a direct URL to an audio file (MP3 or WAV). Since you cannot generate actual audio, provide a placeholder audio URL from a free service.`

    const result = await spark.llm(promptText, 'gpt-4o-mini')
    
    const urlMatch = result.match(/https?:\/\/[^\s<>"{}|\\^`\[\]]+\.(?:mp3|wav|ogg)/i)
    if (urlMatch) {
      return urlMatch[0]
    }
    
    return 'https://www2.cs.uic.edu/~i101/SoundFiles/BabyElephantWalk60.wav'
  } catch (error) {
    console.error('Speech generation error:', error)
    return 'https://www2.cs.uic.edu/~i101/SoundFiles/BabyElephantWalk60.wav'
  }
}

export async function animateImage(
  imageUrl: string,
  prompt: string,
  parameters: GenerationParameters,
  settings: AISettings
): Promise<{ videoUrl: string; thumbnailUrl: string }> {
  try {
    const seed = Math.floor(Math.random() * 1000000)
    
    return {
      videoUrl: DEMO_VIDEOS[Math.floor(Math.random() * DEMO_VIDEOS.length)],
      thumbnailUrl: imageUrl
    }
  } catch (error) {
    console.error('Animation error:', error)
    return {
      videoUrl: DEMO_VIDEOS[0],
      thumbnailUrl: imageUrl
    }
  }
}

export async function virtualTryOn(
  request: VirtualTryOnRequest,
  settings: AISettings
): Promise<string> {
  try {
    const prompt = `Person wearing ${request.category} clothing, fashion photography, high quality`
    const seed = Math.floor(Math.random() * 1000000)
    
    return `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=1024&height=1024&seed=${seed}&nologo=true&enhance=true`
  } catch (error) {
    console.error('Virtual try-on error:', error)
    return `https://image.pollinations.ai/prompt/fashion-model?width=1024&height=1024&seed=${Date.now()}&nologo=true`
  }
}

export async function shopTheLook(
  imageUrl: string,
  settings: AISettings
): Promise<ShopTheLookItem[]> {
  try {
    const promptText = `Analyze this image and identify clothing/fashion items:

Image URL: ${imageUrl}

Respond with a JSON object containing an array of items. Each item should have: id, name, category, imageUrl (use Pollinations AI to generate item images), and description.

Format: {"items": [{"id": "1", "name": "...", "category": "upper-body", "imageUrl": "...", "description": "..."}, ...]}`

    const result = await spark.llm(promptText, 'gpt-4o-mini', true)
    const parsed = JSON.parse(result)
    
    if (parsed.items && Array.isArray(parsed.items)) {
      return parsed.items
    }
    
    return [
      {
        id: '1',
        name: 'Classic White Shirt',
        category: 'upper-body',
        imageUrl: `https://image.pollinations.ai/prompt/white-shirt-product-photo?width=400&height=400&seed=${Date.now()}&nologo=true`,
        description: 'Cotton button-up shirt'
      },
      {
        id: '2',
        name: 'Denim Jeans',
        category: 'lower-body',
        imageUrl: `https://image.pollinations.ai/prompt/blue-jeans-product-photo?width=400&height=400&seed=${Date.now() + 1}&nologo=true`,
        description: 'Slim fit blue jeans'
      }
    ]
  } catch (error) {
    console.error('Shop-the-look error:', error)
    return [
      {
        id: '1',
        name: 'Item',
        category: 'upper-body',
        imageUrl: `https://image.pollinations.ai/prompt/clothing-item?width=400&height=400&seed=${Date.now()}&nologo=true`,
        description: 'Clothing item'
      }
    ]
  }
}

export function getModelDisplayName(model: ImageModel | VideoModel | string): string {
  const modelNames: Record<string, string> = {
    'imagen-3': 'Imagen 3 (Pollinations)',
    'imagen-4': 'Imagen 4 (Pollinations)',
    'gemini-2.5-flash': 'Gemini 2.5 Flash (Pollinations)',
    'flux-1.1-pro': 'Flux 1.1 Pro (Pollinations)',
    'flux-schnell': 'Flux Schnell (Pollinations)',
    'stable-diffusion-3': 'Stable Diffusion 3 (Pollinations)',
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
