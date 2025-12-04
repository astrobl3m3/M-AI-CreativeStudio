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
  try {
    const styleType = parameters.sourceImageUrl ? 'Image-to-image transformation' : 'Text-to-image generation'
    const steps = parameters.steps || 30
    const guidance = parameters.guidanceScale || 7.5
    const negPrompt = parameters.negativePrompt || ''
    const sourceRef = parameters.sourceImageUrl || ''
    const strength = parameters.strength || 0
    const model = settings.imageModel
    
    const fullPrompt = `You are an advanced AI image generation system. Generate a high-quality, photorealistic image based on this detailed prompt:

${prompt}

Technical Parameters:
- Style: ${styleType}
- Steps: ${steps}
- Guidance Scale: ${guidance}
${negPrompt ? `- Avoid: ${negPrompt}` : ''}
${sourceRef ? `- Source Image Reference: ${sourceRef}` : ''}
${strength ? `- Transformation Strength: ${strength}` : ''}

Model: ${model}

You must respond with a valid image URL. Since you cannot generate actual images, provide a relevant placeholder image URL from a service like Unsplash or Lorem Picsum that closely matches the description.

Generate a creative, high-quality image URL that matches: ${prompt}`

    const result = await spark.llm(fullPrompt, 'gpt-4o')
    
    const dataUrlMatch = result.match(/data:image\/[^;]+;base64,[A-Za-z0-9+/=]+/)
    if (dataUrlMatch) {
      return dataUrlMatch[0]
    }
    
    const urlMatch = result.match(/https?:\/\/[^\s<>"{}|\\^`\[\]]+\.(?:png|jpg|jpeg|gif|webp)/i)
    if (urlMatch) {
      return urlMatch[0]
    }
    
    return `https://picsum.photos/seed/${encodeURIComponent(prompt.slice(0, 20))}-${Date.now()}/1024/1024`
  } catch (error) {
    console.error('Image generation error:', error)
    return `https://picsum.photos/seed/${Date.now()}/1024/1024`
  }
}

export async function generateVideo(
  prompt: string,
  duration: number,
  settings: AISettings,
  baseImageUrl?: string
): Promise<{ videoUrl: string; thumbnailUrl: string }> {
  try {
    const promptText = `Generate a short video clip based on this description:

Prompt: ${prompt}
Duration: ${duration} seconds
Model: ${settings.videoModel}
${baseImageUrl ? `Base Image: ${baseImageUrl}` : ''}

Respond with a JSON object containing video URL and thumbnail URL. Since you cannot generate actual videos, provide relevant placeholder video and thumbnail URLs.

Format: {"videoUrl": "https://...", "thumbnailUrl": "https://..."}`

    const result = await spark.llm(promptText, 'gpt-4o-mini', true)
    const parsed = JSON.parse(result)
    
    if (parsed.videoUrl && parsed.thumbnailUrl) {
      return {
        videoUrl: parsed.videoUrl,
        thumbnailUrl: parsed.thumbnailUrl
      }
    }
    
    return {
      videoUrl: DEMO_VIDEOS[Math.floor(Math.random() * DEMO_VIDEOS.length)],
      thumbnailUrl: `https://picsum.photos/seed/${Date.now()}/1024/1024`
    }
  } catch (error) {
    console.error('Video generation error:', error)
    return {
      videoUrl: DEMO_VIDEOS[0],
      thumbnailUrl: `https://picsum.photos/seed/${Date.now()}/1024/1024`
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

Respond with only a direct URL to an audio file (MP3 or WAV). Since you cannot generate actual audio, provide a placeholder audio URL.`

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

Respond with only a direct URL to an audio file (MP3 or WAV). Since you cannot generate actual audio, provide a placeholder audio URL.`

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
    const animStyle = parameters.animationStyle || 'smooth'
    const cameraMotion = parameters.cameraMotion || 'static'
    const duration = parameters.videoDuration || 5
    
    const promptText = `Animate this static image with motion:

Image URL: ${imageUrl}
Animation Prompt: ${prompt || 'Subtle natural movement'}
Animation Style: ${animStyle}
Camera Motion: ${cameraMotion}
Duration: ${duration} seconds
Model: ${settings.animationModel}

Respond with a JSON object containing video URL and thumbnail URL.

Format: {"videoUrl": "https://...", "thumbnailUrl": "https://..."}`

    const result = await spark.llm(promptText, 'gpt-4o-mini', true)
    const parsed = JSON.parse(result)
    
    if (parsed.videoUrl && parsed.thumbnailUrl) {
      return {
        videoUrl: parsed.videoUrl,
        thumbnailUrl: parsed.thumbnailUrl
      }
    }
    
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
    const promptText = `Perform virtual try-on:

Character Image: ${request.characterImageUrl}
Garment Image: ${request.garmentImageUrl}
Category: ${request.category}

Generate an image URL showing the character wearing the garment. Since you cannot generate actual images, provide a relevant placeholder URL.`

    const result = await spark.llm(promptText, 'gpt-4o')
    
    const urlMatch = result.match(/https?:\/\/[^\s<>"{}|\\^`\[\]]+\.(?:png|jpg|jpeg|gif|webp)/i)
    if (urlMatch) {
      return urlMatch[0]
    }
    
    return `https://picsum.photos/seed/tryon-${Date.now()}/1024/1024`
  } catch (error) {
    console.error('Virtual try-on error:', error)
    return `https://picsum.photos/seed/${Date.now()}/1024/1024`
  }
}

export async function shopTheLook(
  imageUrl: string,
  settings: AISettings
): Promise<ShopTheLookItem[]> {
  try {
    const promptText = `Analyze this image and identify clothing/fashion items:

Image URL: ${imageUrl}

Respond with a JSON object containing an array of items. Each item should have: id, name, category, imageUrl (placeholder), and description.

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
        imageUrl: `https://picsum.photos/seed/item1-${Date.now()}/400/400`,
        description: 'Cotton button-up shirt'
      },
      {
        id: '2',
        name: 'Denim Jeans',
        category: 'lower-body',
        imageUrl: `https://picsum.photos/seed/item2-${Date.now()}/400/400`,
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
        imageUrl: `https://picsum.photos/seed/${Date.now()}/400/400`,
        description: 'Clothing item'
      }
    ]
  }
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
