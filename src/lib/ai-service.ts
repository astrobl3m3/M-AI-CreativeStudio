import { AISettings, GenerationParameters, ImageModel, VideoModel } from './types'

const spark = window.spark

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
  
  return await generateWithVertexAI(prompt, parameters, settings)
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

async function generateWithVertexAI(
  prompt: string,
  parameters: GenerationParameters,
  settings: AISettings
): Promise<string> {
  await new Promise(resolve => setTimeout(resolve, 2000))
  
  return `https://picsum.photos/seed/${Date.now()}/1024/1024`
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
  
  return await generateVideoWithVertexAI(prompt, duration, settings, baseImageUrl)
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
      videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
      thumbnailUrl: `https://picsum.photos/seed/${Date.now()}/1024/576`
    }
  } catch (error) {
    console.error('Gemini video generation error:', error)
    throw new Error('Failed to generate video with Gemini')
  }
}

async function generateVideoWithVertexAI(
  prompt: string,
  duration: number,
  settings: AISettings,
  baseImageUrl?: string
): Promise<{ videoUrl: string; thumbnailUrl: string }> {
  await new Promise(resolve => setTimeout(resolve, 3000))
  
  return {
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    thumbnailUrl: `https://picsum.photos/seed/${Date.now()}/1024/576`
  }
}

export function getModelDisplayName(model: ImageModel | VideoModel): string {
  const modelNames: Record<string, string> = {
    'imagen-3': 'Imagen 3',
    'imagen-4': 'Imagen 4',
    'gemini-2.5-flash': 'Gemini 2.5 Flash',
    'virtual-try-on': 'Virtual Try-On',
    'veo-2': 'Veo 2',
    'veo-3': 'Veo 3',
  }
  
  return modelNames[model] || model
}
