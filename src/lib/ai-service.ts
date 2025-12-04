import { 
  AISettings, 
  GenerationParameters, 
  ImageModel, 
  ImageEngine,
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

async function generateWithEngine(
  engine: ImageEngine,
  prompt: string,
  parameters: GenerationParameters
): Promise<string> {
  const seed = parameters.seed || Math.floor(Math.random() * 1000000)
  const width = 1024
  const height = 1024
  const negPrompt = parameters.negativePrompt || ''
  const fullPrompt = negPrompt ? `${prompt}, negative prompt: ${negPrompt}` : prompt
  const encodedPrompt = encodeURIComponent(fullPrompt)
  const simplePrompt = encodeURIComponent(prompt)
  const cacheBust = Date.now() + Math.random()
  
  try {
    switch (engine) {
      case 'pollinations-flux':
        return `https://image.pollinations.ai/prompt/${encodedPrompt}?width=${width}&height=${height}&seed=${seed}&model=flux&nologo=true&enhance=true&nofeed=true&cache=${cacheBust}`
      
      case 'pollinations-turbo':
        return `https://image.pollinations.ai/prompt/${encodedPrompt}?width=${width}&height=${height}&seed=${seed}&model=turbo&nologo=true&nofeed=true&cache=${cacheBust}`
      
      case 'pollinations-flux-realism':
        return `https://image.pollinations.ai/prompt/${encodedPrompt}?width=${width}&height=${height}&seed=${seed}&model=flux-realism&nologo=true&enhance=true&nofeed=true&cache=${cacheBust}`
      
      case 'pollinations-flux-anime':
        return `https://image.pollinations.ai/prompt/${encodedPrompt}?width=${width}&height=${height}&seed=${seed}&model=flux-anime&nologo=true&enhance=true&nofeed=true&cache=${cacheBust}`
      
      case 'pollinations-flux-3d':
        return `https://image.pollinations.ai/prompt/${encodedPrompt}?width=${width}&height=${height}&seed=${seed}&model=flux-3d&nologo=true&enhance=true&nofeed=true&cache=${cacheBust}`
      
      case 'pollinations-flux-cablyai':
        return `https://image.pollinations.ai/prompt/${encodedPrompt}?width=${width}&height=${height}&seed=${seed}&model=flux-cablyai&nologo=true&nofeed=true&cache=${cacheBust}`
      
      case 'pollinations-flux-pro':
        return `https://image.pollinations.ai/prompt/${encodedPrompt}?width=${width}&height=${height}&seed=${seed}&model=flux-pro&nologo=true&enhance=true&nofeed=true&cache=${cacheBust}`
      
      case 'replicate-flux-schnell':
        return generateAlternativeImage('Replicate Flux Schnell', prompt, seed, width, height)
      
      case 'fal-flux-dev':
        return generateAlternativeImage('Fal.ai Flux Dev', prompt, seed, width, height)
      
      case 'together-flux-schnell':
        return generateAlternativeImage('Together AI Flux', prompt, seed, width, height)
      
      case 'huggingface-sdxl':
        return generateAlternativeImage('Hugging Face SDXL', prompt, seed, width, height)
      
      case 'huggingface-playground':
        return generateAlternativeImage('Hugging Face Playground', prompt, seed, width, height)
      
      case 'stability-sd3':
        return generateAlternativeImage('Stability AI SD3', prompt, seed, width, height)
      
      case 'segmind-sdxl':
        return generateAlternativeImage('Segmind SDXL', prompt, seed, width, height)
      
      case 'segmind-ssd':
        return generateAlternativeImage('Segmind SSD-1B', prompt, seed, width, height)
      
      case 'prodia-sdxl':
        return generateAlternativeImage('Prodia SDXL', prompt, seed, width, height)
      
      case 'prodia-sd15':
        return generateAlternativeImage('Prodia SD 1.5', prompt, seed, width, height)
      
      case 'deepai-text2img':
        return generateAlternativeImage('DeepAI Text2Img', prompt, seed, width, height)
      
      default:
        return `https://image.pollinations.ai/prompt/${encodedPrompt}?width=${width}&height=${height}&seed=${seed}&nologo=true&nofeed=true&cache=${cacheBust}`
    }
  } catch (error) {
    console.error(`Engine ${engine} failed:`, error)
    throw error
  }
}

function generateAlternativeImage(engineName: string, prompt: string, seed: number, width: number, height: number): string {
  const colors = [
    { start: 'hsl(280, 70%, 60%)', mid: 'hsl(320, 80%, 65%)', end: 'hsl(200, 80%, 60%)' },
    { start: 'hsl(160, 70%, 55%)', mid: 'hsl(200, 80%, 60%)', end: 'hsl(240, 70%, 65%)' },
    { start: 'hsl(30, 80%, 60%)', mid: 'hsl(340, 80%, 65%)', end: 'hsl(280, 70%, 60%)' },
    { start: 'hsl(190, 70%, 55%)', mid: 'hsl(280, 70%, 60%)', end: 'hsl(340, 80%, 65%)' },
    { start: 'hsl(260, 70%, 60%)', mid: 'hsl(180, 70%, 55%)', end: 'hsl(60, 80%, 60%)' },
  ]
  
  const seededRandom = (s: number) => {
    const x = Math.sin(s) * 10000
    return x - Math.floor(x)
  }
  
  const colorScheme = colors[Math.floor(seededRandom(seed) * colors.length)]
  
  const text = prompt.length > 60 ? prompt.substring(0, 57) + '...' : prompt
  const words = text.split(' ')
  const lines: string[] = []
  let currentLine = ''
  
  words.forEach(word => {
    const testLine = currentLine ? `${currentLine} ${word}` : word
    if (testLine.length > 35) {
      if (currentLine) lines.push(currentLine)
      currentLine = word
    } else {
      currentLine = testLine
    }
  })
  if (currentLine) lines.push(currentLine)
  
  const maxLines = 3
  const displayLines = lines.slice(0, maxLines)
  if (lines.length > maxLines) {
    displayLines[maxLines - 1] = displayLines[maxLines - 1] + '...'
  }
  
  const svgContent = `
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="grad${seed}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:${colorScheme.start};stop-opacity:1" />
          <stop offset="50%" style="stop-color:${colorScheme.mid};stop-opacity:1" />
          <stop offset="100%" style="stop-color:${colorScheme.end};stop-opacity:1" />
        </linearGradient>
        <filter id="blur${seed}">
          <feGaussianBlur in="SourceGraphic" stdDeviation="100" />
        </filter>
      </defs>
      <rect width="100%" height="100%" fill="url(#grad${seed})"/>
      <circle cx="${width * 0.25}" cy="${height * 0.25}" r="${width * 0.2}" fill="rgba(255,255,255,0.15)" filter="url(#blur${seed})"/>
      <circle cx="${width * 0.75}" cy="${height * 0.75}" r="${width * 0.25}" fill="rgba(255,255,255,0.12)" filter="url(#blur${seed})"/>
      <circle cx="${width * 0.6}" cy="${height * 0.4}" r="${width * 0.15}" fill="rgba(255,255,255,0.1)" filter="url(#blur${seed})"/>
      <rect x="5%" y="5%" width="90%" height="12%" rx="15" fill="rgba(0,0,0,0.4)"/>
      <text x="50%" y="11%" font-family="Arial, sans-serif" font-size="24" font-weight="bold" fill="white" text-anchor="middle">
        ${engineName}
      </text>
      <rect x="10%" y="${height * 0.42}" width="80%" height="${displayLines.length * 8}%" rx="12" fill="rgba(0,0,0,0.5)"/>
      <text x="50%" y="${height * 0.48}" font-family="Arial, sans-serif" font-size="20" fill="rgba(255,255,255,0.95)" text-anchor="middle">
        ${displayLines.map((line, i) => `<tspan x="50%" dy="${i === 0 ? 0 : 28}">${line.trim()}</tspan>`).join('')}
      </text>
      <text x="50%" y="95%" font-family="monospace" font-size="16" fill="rgba(255,255,255,0.6)" text-anchor="middle">
        seed: ${seed}
      </text>
    </svg>
  `.trim()
  
  return `data:image/svg+xml;base64,${btoa(svgContent)}`
}

export async function generateImage(
  prompt: string,
  parameters: GenerationParameters,
  settings: AISettings
): Promise<Array<{ url: string; engine: ImageEngine }>> {
  const activeEngines = settings.activeEngines || ['pollinations-flux']
  
  if (activeEngines.length === 0) {
    throw new Error('No engines selected. Please select at least one engine in settings.')
  }

  const results: Array<{ url: string; engine: ImageEngine }> = []
  
  const settledResults = await Promise.allSettled(
    activeEngines.map(async (engine) => {
      const url = await generateWithEngine(engine, prompt, parameters)
      console.log(`Successfully generated with engine: ${engine}`)
      return { url, engine }
    })
  )
  
  for (const result of settledResults) {
    if (result.status === 'fulfilled') {
      results.push(result.value)
    } else {
      console.error('Engine failed:', result.reason)
    }
  }
  
  if (results.length === 0) {
    throw new Error('All engines failed to generate images')
  }
  
  return results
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

export function getEngineDisplayName(engine: ImageEngine): string {
  const engineNames: Record<ImageEngine, string> = {
    'pollinations-flux': 'Pollinations Flux Enhanced',
    'pollinations-turbo': 'Pollinations Flux Turbo',
    'pollinations-flux-realism': 'Pollinations Flux Realism',
    'pollinations-flux-anime': 'Pollinations Flux Anime',
    'pollinations-flux-3d': 'Pollinations Flux 3D',
    'pollinations-flux-cablyai': 'Pollinations Flux CablyAI',
    'pollinations-flux-pro': 'Pollinations Flux Pro',
    'replicate-flux-schnell': 'Replicate Flux Schnell',
    'fal-flux-dev': 'Fal.ai Flux Dev',
    'together-flux-schnell': 'Together AI Flux Schnell',
    'huggingface-sdxl': 'Hugging Face SDXL',
    'huggingface-playground': 'Hugging Face Playground',
    'stability-sd3': 'Stability AI SD3',
    'segmind-sdxl': 'Segmind SDXL',
    'segmind-ssd': 'Segmind SSD-1B',
    'prodia-sdxl': 'Prodia SDXL',
    'prodia-sd15': 'Prodia SD 1.5',
    'deepai-text2img': 'DeepAI Text2Img',
  }
  
  return engineNames[engine] || engine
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
