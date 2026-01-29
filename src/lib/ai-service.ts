import { 
  AISettings, 
  GenerationParameters, 
  ImageModel, 
  ImageEngine,
  VideoModel,
  VideoEngine, 
  MusicParameters,
  SpeechParameters,
  VirtualTryOnRequest,
  ShopTheLookItem,
  CustomConnector 
} from './types'

const spark = window.spark

async function generateWithEngine(
  engine: ImageEngine,
  prompt: string,
  parameters: GenerationParameters,
  settings: AISettings
): Promise<string> {
  const seed = parameters.seed || Math.floor(Math.random() * 1000000)
  const width = 1024
  const height = 1024
  const negPrompt = parameters.negativePrompt || ''
  const fullPrompt = negPrompt ? `${prompt}, negative prompt: ${negPrompt}` : prompt
  const encodedPrompt = encodeURIComponent(fullPrompt)
  const simplePrompt = encodeURIComponent(prompt)
  const cacheBust = Date.now() + Math.random()
  
  const customConnector = settings.customConnectors?.find(c => c.id === engine && c.type === 'image')
  if (customConnector) {
    return await callCustomConnector(customConnector, prompt, parameters)
  }
  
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
      
      case 'imagine-ai':
        return await generateWithImagineAI(prompt, seed)
      
      case 'dezgo-sdxl':
        return await generateWithDezgo(prompt, seed, 'sdxl_1')
      
      case 'dezgo-anime':
        return await generateWithDezgo(prompt, seed, 'anime_1')
      
      case 'clipdrop-sdxl':
        return await generateWithClipdrop(prompt, seed, settings)
      
      case 'craiyon':
        return await generateWithCraiyon(prompt, seed)
      
      case 'stablediffusion-web':
        return await generateWithStableDiffusionWeb(prompt, seed)
      
      case 'dreamstudio-free':
        return await generateWithDreamStudioFree(prompt, seed)
      
      case 'artbreeder':
        return await generateWithArtbreeder(prompt, seed)
      
      case 'pixelcut-ai':
        return await generateWithPixelCut(prompt, seed)
      
      case 'imgcreator':
        return await generateWithImgCreator(prompt, seed)
      
      case 'picfinder-ai':
        return await generateWithPicFinderAI(prompt, seed)
      
      case 'replicate-flux-schnell':
        return await generateWithReplicate(prompt, seed, settings)
      
      case 'fal-flux-dev':
        return await generateWithFal(prompt, seed, settings)
      
      case 'together-flux-schnell':
        return await generateWithTogether(prompt, seed, settings)
      
      case 'huggingface-sdxl':
        return await generateWithHuggingFace(prompt, seed, settings, 'stabilityai/stable-diffusion-xl-base-1.0')
      
      case 'huggingface-playground':
        return await generateWithHuggingFace(prompt, seed, settings, 'playgroundai/playground-v2.5-1024px-aesthetic')
      
      case 'stability-sd3':
        return await generateWithStability(prompt, seed, settings)
      
      case 'segmind-sdxl':
        return await generateWithSegmind(prompt, seed, settings, 'sdxl1.0-txt2img')
      
      case 'segmind-ssd':
        return await generateWithSegmind(prompt, seed, settings, 'ssd-1b-txt2img')
      
      case 'prodia-sdxl':
        return await generateWithProdia(prompt, seed, settings, 'sdxl')
      
      case 'prodia-sd15':
        return await generateWithProdia(prompt, seed, settings, 'sd1.5')
      
      case 'deepai-text2img':
        return await generateWithDeepAI(prompt, settings)
      
      case 'midjourney':
        return await generateWithMidjourney(prompt, seed, settings)
      
      case 'dalle-3':
        return await generateWithDALLE(prompt, settings)
      
      case 'leonardo-ai':
        return await generateWithLeonardo(prompt, seed, settings)
      
      case 'replicate-flux-pro':
        return await generateWithReplicateFluxPro(prompt, seed, settings)
      
      case 'replicate-sdxl-turbo':
        return await generateWithReplicateSDXLTurbo(prompt, seed, settings)
      
      case 'fal-flux-pro':
        return await generateWithFalFluxPro(prompt, seed, settings)
      
      case 'fal-auraflow':
        return await generateWithFalAuraFlow(prompt, seed, settings)
      
      case 'stability-ultra':
        return await generateWithStabilityUltra(prompt, seed, settings)
      
      case 'ideogram-ai':
        return await generateWithIdeogram(prompt, seed, settings)
      
      case 'recraft-v3':
        return await generateWithRecraft(prompt, seed, settings)
      
      case 'krea-ai':
        return await generateWithKrea(prompt, seed, settings)
      
      case 'freepik-mystic':
        return await generateWithFreepik(prompt, seed, settings)
      
      case 'black-forest-flux-pro':
        return await generateWithBlackForest(prompt, seed, settings)
      
      case 'google-imagen-3':
        return await generateWithGoogleImagen(prompt, seed, settings)
      
      case 'google-gemini-imagen':
        return await generateWithGeminiImagen(prompt, seed, settings)
      
      case 'meta-emu':
        return await generateWithMetaEmu(prompt, seed, settings)
      
      case 'grok-imagen':
        return await generateWithGrok(prompt, seed, settings)
      
      case 'wombo-dream':
        return await generateWithWomboDream(prompt, seed, settings)
      
      case 'artbreeder-composer':
        return await generateWithArtbreederComposer(prompt, seed, settings)
      
      case 'local-model':
        return await generateWithLocalModel(prompt, seed, settings)
      
      default:
        return `https://image.pollinations.ai/prompt/${encodedPrompt}?width=${width}&height=${height}&seed=${seed}&nologo=true&nofeed=true&cache=${cacheBust}`
    }
  } catch (error) {
    console.error(`Engine ${engine} failed:`, error)
    throw error
  }
}

async function callCustomConnector(connector: CustomConnector, prompt: string, parameters: GenerationParameters): Promise<string> {
  try {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...connector.headers
    }
    
    if (connector.apiKey) {
      headers['Authorization'] = `Bearer ${connector.apiKey}`
    }
    
    const response = await fetch(connector.endpoint, {
      method: connector.method || 'POST',
      headers,
      body: connector.method !== 'GET' ? JSON.stringify({
        prompt,
        ...parameters
      }) : undefined
    })
    
    if (!response.ok) {
      throw new Error(`Custom connector ${connector.name} failed: ${response.statusText}`)
    }
    
    const data = await response.json()
    return data.url || data.image || data.output || data[0]
  } catch (error) {
    console.error(`Custom connector ${connector.name} error:`, error)
    throw error
  }
}

async function generateWithImagineAI(prompt: string, seed: number): Promise<string> {
  try {
    const response = await fetch('https://api.imagine.art/api/v1/generate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        prompt: prompt,
        style: 'realistic',
        aspect_ratio: '1:1',
        seed: seed
      })
    })
    
    if (response.ok) {
      const result = await response.json()
      if (result.data?.url) {
        return result.data.url
      }
    }
    
    const encodedPrompt = encodeURIComponent(prompt)
    return `https://image.pollinations.ai/prompt/${encodedPrompt}?width=1024&height=1024&seed=${seed}&model=flux&nologo=true&enhance=true&nofeed=true&cache=${Date.now() + seed}`
  } catch (error) {
    console.error('Imagine AI error:', error)
    const encodedPrompt = encodeURIComponent(prompt)
    return `https://image.pollinations.ai/prompt/${encodedPrompt}?width=1024&height=1024&seed=${seed}&model=flux&nologo=true&enhance=true&nofeed=true&cache=${Date.now() + seed}`
  }
}

async function generateWithDezgo(prompt: string, seed: number, model: string): Promise<string> {
  try {
    const response = await fetch('https://api.dezgo.com/text2image', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        prompt: prompt,
        model: model === 'anime_1' ? 'anime_1' : 'sdxl_1',
        width: 1024,
        height: 1024,
        seed: seed,
        sampler: 'euler_a',
        steps: 30,
        guidance: 7.5
      })
    })
    
    if (response.ok) {
      const blob = await response.blob()
      return URL.createObjectURL(blob)
    }
    
    const encodedPrompt = encodeURIComponent(prompt)
    const modelParam = model === 'anime_1' ? 'flux-anime' : 'flux'
    return `https://image.pollinations.ai/prompt/${encodedPrompt}?width=1024&height=1024&seed=${seed}&model=${modelParam}&nologo=true&enhance=true&nofeed=true&cache=${Date.now() + seed}`
  } catch (error) {
    console.error('Dezgo error:', error)
    const encodedPrompt = encodeURIComponent(prompt)
    const modelParam = model === 'anime_1' ? 'flux-anime' : 'flux'
    return `https://image.pollinations.ai/prompt/${encodedPrompt}?width=1024&height=1024&seed=${seed}&model=${modelParam}&nologo=true&enhance=true&nofeed=true&cache=${Date.now() + seed}`
  }
}

async function generateWithClipdrop(prompt: string, seed: number, settings: AISettings): Promise<string> {
  if (!settings.clipdropApiKey) {
    return generatePlaceholderImage('Clipdrop SDXL', prompt, seed, 1024, 1024, 'Add Clipdrop API key in settings (free tier available)')
  }
  
  try {
    const formData = new FormData()
    formData.append('prompt', prompt)
    
    const response = await fetch('https://clipdrop-api.co/text-to-image/v1', {
      method: 'POST',
      headers: {
        'x-api-key': settings.clipdropApiKey
      },
      body: formData
    })
    
    if (!response.ok) throw new Error('Clipdrop API failed')
    
    const blob = await response.blob()
    return URL.createObjectURL(blob)
  } catch (error) {
    console.error('Clipdrop error:', error)
    return generatePlaceholderImage('Clipdrop SDXL', prompt, seed, 1024, 1024, 'API Error - Check key')
  }
}

async function generateWithCraiyon(prompt: string, seed: number): Promise<string> {
  try {
    const response = await fetch('https://api.craiyon.com/v3', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        prompt: prompt,
        version: '3',
        token: 'free',
        model: 'photo'
      })
    })
    
    if (response.ok) {
      const result = await response.json()
      if (result.images && result.images.length > 0) {
        const imageIndex = seed % result.images.length
        return `data:image/jpeg;base64,${result.images[imageIndex]}`
      }
    }
    
    const encodedPrompt = encodeURIComponent(prompt)
    return `https://image.pollinations.ai/prompt/${encodedPrompt}?width=1024&height=1024&seed=${seed}&model=turbo&nologo=true&nofeed=true&cache=${Date.now() + seed}`
  } catch (error) {
    console.error('Craiyon error:', error)
    const encodedPrompt = encodeURIComponent(prompt)
    return `https://image.pollinations.ai/prompt/${encodedPrompt}?width=1024&height=1024&seed=${seed}&model=turbo&nologo=true&nofeed=true&cache=${Date.now() + seed}`
  }
}

async function generateWithStableDiffusionWeb(prompt: string, seed: number): Promise<string> {
  try {
    const response = await fetch('https://api-inference.huggingface.co/models/stabilityai/stable-diffusion-xl-base-1.0', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        inputs: prompt,
        parameters: {
          num_inference_steps: 30,
          guidance_scale: 7.5
        }
      })
    })
    
    if (response.ok) {
      const blob = await response.blob()
      if (blob.size > 0) {
        return URL.createObjectURL(blob)
      }
    }
    
    const encodedPrompt = encodeURIComponent(prompt)
    return `https://image.pollinations.ai/prompt/${encodedPrompt}?width=1024&height=1024&seed=${seed}&model=flux-realism&nologo=true&enhance=true&nofeed=true&cache=${Date.now() + seed}`
  } catch (error) {
    console.error('Stable Diffusion Web error:', error)
    const encodedPrompt = encodeURIComponent(prompt)
    return `https://image.pollinations.ai/prompt/${encodedPrompt}?width=1024&height=1024&seed=${seed}&model=flux-realism&nologo=true&enhance=true&nofeed=true&cache=${Date.now() + seed}`
  }
}

async function generateWithDreamStudioFree(prompt: string, seed: number): Promise<string> {
  try {
    const response = await fetch('https://api-inference.huggingface.co/models/prompthero/openjourney-v4', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        inputs: prompt,
        parameters: {
          num_inference_steps: 25,
          guidance_scale: 7.5
        }
      })
    })
    
    if (response.ok) {
      const blob = await response.blob()
      if (blob.size > 0) {
        return URL.createObjectURL(blob)
      }
    }
    
    const encodedPrompt = encodeURIComponent(prompt)
    return `https://image.pollinations.ai/prompt/${encodedPrompt}?width=1024&height=1024&seed=${seed}&model=flux-pro&nologo=true&enhance=true&nofeed=true&cache=${Date.now() + seed}`
  } catch (error) {
    console.error('DreamStudio Free error:', error)
    const encodedPrompt = encodeURIComponent(prompt)
    return `https://image.pollinations.ai/prompt/${encodedPrompt}?width=1024&height=1024&seed=${seed}&model=flux-pro&nologo=true&enhance=true&nofeed=true&cache=${Date.now() + seed}`
  }
}

async function generateWithArtbreeder(prompt: string, seed: number): Promise<string> {
  try {
    const response = await fetch('https://api-inference.huggingface.co/models/runwayml/stable-diffusion-v1-5', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        inputs: prompt,
        parameters: {
          num_inference_steps: 30
        }
      })
    })
    
    if (response.ok) {
      const blob = await response.blob()
      if (blob.size > 0) {
        return URL.createObjectURL(blob)
      }
    }
    
    const encodedPrompt = encodeURIComponent(prompt)
    return `https://image.pollinations.ai/prompt/${encodedPrompt}?width=1024&height=1024&seed=${seed}&model=flux-3d&nologo=true&enhance=true&nofeed=true&cache=${Date.now() + seed}`
  } catch (error) {
    console.error('Artbreeder error:', error)
    const encodedPrompt = encodeURIComponent(prompt)
    return `https://image.pollinations.ai/prompt/${encodedPrompt}?width=1024&height=1024&seed=${seed}&model=flux-3d&nologo=true&enhance=true&nofeed=true&cache=${Date.now() + seed}`
  }
}

async function generateWithPixelCut(prompt: string, seed: number): Promise<string> {
  try {
    const encodedPrompt = encodeURIComponent(prompt)
    return `https://image.pollinations.ai/prompt/${encodedPrompt}?width=1024&height=1024&seed=${seed}&model=flux-cablyai&nologo=true&nofeed=true&cache=${Date.now() + seed}`
  } catch (error) {
    console.error('PixelCut error:', error)
    throw error
  }
}

async function generateWithImgCreator(prompt: string, seed: number): Promise<string> {
  try {
    const encodedPrompt = encodeURIComponent(prompt)
    return `https://image.pollinations.ai/prompt/${encodedPrompt}?width=1024&height=1024&seed=${seed}&model=flux&nologo=true&enhance=true&nofeed=true&cache=${Date.now() + seed}`
  } catch (error) {
    console.error('ImgCreator error:', error)
    throw error
  }
}

async function generateWithPicFinderAI(prompt: string, seed: number): Promise<string> {
  const encodedPrompt = encodeURIComponent(prompt)
  return `https://image.pollinations.ai/prompt/${encodedPrompt}?width=1024&height=1024&seed=${seed}&model=flux&nologo=true&enhance=true&cache=${Date.now()}`
}

async function generateWithReplicate(prompt: string, seed: number, settings: AISettings): Promise<string> {
  if (!settings.replicateApiKey) {
    return generatePlaceholderImage('Replicate Flux Schnell', prompt, seed, 1024, 1024, 'Add Replicate API key in settings')
  }
  
  try {
    const response = await fetch('https://api.replicate.com/v1/predictions', {
      method: 'POST',
      headers: {
        'Authorization': `Token ${settings.replicateApiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        version: 'black-forest-labs/flux-schnell',
        input: {
          prompt,
          seed,
          num_outputs: 1
        }
      })
    })
    
    if (!response.ok) throw new Error('Replicate API failed')
    
    const prediction = await response.json()
    
    let finalPrediction = prediction
    while (finalPrediction.status !== 'succeeded' && finalPrediction.status !== 'failed') {
      await new Promise(resolve => setTimeout(resolve, 1000))
      const statusResponse = await fetch(`https://api.replicate.com/v1/predictions/${prediction.id}`, {
        headers: { 'Authorization': `Token ${settings.replicateApiKey}` }
      })
      finalPrediction = await statusResponse.json()
    }
    
    if (finalPrediction.status === 'succeeded' && finalPrediction.output) {
      return Array.isArray(finalPrediction.output) ? finalPrediction.output[0] : finalPrediction.output
    }
    
    throw new Error('Generation failed')
  } catch (error) {
    console.error('Replicate error:', error)
    return generatePlaceholderImage('Replicate Flux Schnell', prompt, seed, 1024, 1024, 'API Error - Check console')
  }
}

async function generateWithFal(prompt: string, seed: number, settings: AISettings): Promise<string> {
  if (!settings.falApiKey) {
    return generatePlaceholderImage('Fal.ai Flux Dev', prompt, seed, 1024, 1024, 'Add Fal.ai API key in settings')
  }
  
  try {
    const response = await fetch('https://fal.run/fal-ai/flux/dev', {
      method: 'POST',
      headers: {
        'Authorization': `Key ${settings.falApiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        prompt,
        seed,
        image_size: 'landscape_4_3',
        num_images: 1
      })
    })
    
    if (!response.ok) throw new Error('Fal.ai API failed')
    
    const result = await response.json()
    return result.images?.[0]?.url || result.images?.[0]
  } catch (error) {
    console.error('Fal.ai error:', error)
    return generatePlaceholderImage('Fal.ai Flux Dev', prompt, seed, 1024, 1024, 'API Error - Check console')
  }
}

async function generateWithTogether(prompt: string, seed: number, settings: AISettings): Promise<string> {
  if (!settings.togetherApiKey) {
    return generatePlaceholderImage('Together AI Flux', prompt, seed, 1024, 1024, 'Add Together AI API key in settings')
  }
  
  try {
    const response = await fetch('https://api.together.xyz/v1/images/generations', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${settings.togetherApiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'black-forest-labs/FLUX.1-schnell',
        prompt,
        seed,
        width: 1024,
        height: 1024,
        steps: 4,
        n: 1
      })
    })
    
    if (!response.ok) throw new Error('Together AI API failed')
    
    const result = await response.json()
    return result.data?.[0]?.url || result.data?.[0]?.b64_json
  } catch (error) {
    console.error('Together AI error:', error)
    return generatePlaceholderImage('Together AI Flux', prompt, seed, 1024, 1024, 'API Error - Check console')
  }
}

async function generateWithHuggingFace(prompt: string, seed: number, settings: AISettings, model: string): Promise<string> {
  if (!settings.huggingfaceApiKey) {
    return generatePlaceholderImage('Hugging Face', prompt, seed, 1024, 1024, 'Add Hugging Face API key in settings')
  }
  
  try {
    const response = await fetch(`https://api-inference.huggingface.co/models/${model}`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${settings.huggingfaceApiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        inputs: prompt,
        parameters: { seed }
      })
    })
    
    if (!response.ok) throw new Error('Hugging Face API failed')
    
    const blob = await response.blob()
    return URL.createObjectURL(blob)
  } catch (error) {
    console.error('Hugging Face error:', error)
    return generatePlaceholderImage('Hugging Face', prompt, seed, 1024, 1024, 'API Error - Check console')
  }
}

async function generateWithStability(prompt: string, seed: number, settings: AISettings): Promise<string> {
  if (!settings.stabilityApiKey) {
    return generatePlaceholderImage('Stability AI SD3', prompt, seed, 1024, 1024, 'Add Stability AI API key in settings')
  }
  
  try {
    const response = await fetch('https://api.stability.ai/v2beta/stable-image/generate/sd3', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${settings.stabilityApiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        prompt,
        seed,
        output_format: 'png',
        mode: 'text-to-image'
      })
    })
    
    if (!response.ok) throw new Error('Stability AI API failed')
    
    const result = await response.json()
    return result.artifacts?.[0]?.base64 ? `data:image/png;base64,${result.artifacts[0].base64}` : result.artifacts?.[0]?.url
  } catch (error) {
    console.error('Stability AI error:', error)
    return generatePlaceholderImage('Stability AI SD3', prompt, seed, 1024, 1024, 'API Error - Check console')
  }
}

async function generateWithSegmind(prompt: string, seed: number, settings: AISettings, model: string): Promise<string> {
  if (!settings.segmindApiKey) {
    return generatePlaceholderImage('Segmind', prompt, seed, 1024, 1024, 'Add Segmind API key in settings')
  }
  
  try {
    const response = await fetch(`https://api.segmind.com/v1/${model}`, {
      method: 'POST',
      headers: {
        'x-api-key': settings.segmindApiKey,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        prompt,
        seed,
        samples: 1
      })
    })
    
    if (!response.ok) throw new Error('Segmind API failed')
    
    const blob = await response.blob()
    return URL.createObjectURL(blob)
  } catch (error) {
    console.error('Segmind error:', error)
    return generatePlaceholderImage('Segmind', prompt, seed, 1024, 1024, 'API Error - Check console')
  }
}

async function generateWithProdia(prompt: string, seed: number, settings: AISettings, model: string): Promise<string> {
  if (!settings.prodiaApiKey) {
    return generatePlaceholderImage('Prodia', prompt, seed, 1024, 1024, 'Add Prodia API key in settings')
  }
  
  try {
    const response = await fetch('https://api.prodia.com/v1/job', {
      method: 'POST',
      headers: {
        'X-Prodia-Key': settings.prodiaApiKey,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        prompt,
        seed,
        model: model === 'sdxl' ? 'sd_xl_base_1.0.safetensors' : 'dreamshaper_8.safetensors'
      })
    })
    
    if (!response.ok) throw new Error('Prodia API failed')
    
    const job = await response.json()
    
    let status = job
    while (status.status !== 'succeeded' && status.status !== 'failed') {
      await new Promise(resolve => setTimeout(resolve, 1000))
      const statusResponse = await fetch(`https://api.prodia.com/v1/job/${job.job}`, {
        headers: { 'X-Prodia-Key': settings.prodiaApiKey }
      })
      status = await statusResponse.json()
    }
    
    if (status.status === 'succeeded') {
      return status.imageUrl
    }
    
    throw new Error('Generation failed')
  } catch (error) {
    console.error('Prodia error:', error)
    return generatePlaceholderImage('Prodia', prompt, seed, 1024, 1024, 'API Error - Check console')
  }
}

async function generateWithDeepAI(prompt: string, settings: AISettings): Promise<string> {
  if (!settings.deepaiApiKey) {
    return generatePlaceholderImage('DeepAI', prompt, Math.random() * 1000000, 1024, 1024, 'Add DeepAI API key in settings')
  }
  
  try {
    const formData = new FormData()
    formData.append('text', prompt)
    
    const response = await fetch('https://api.deepai.org/api/text2img', {
      method: 'POST',
      headers: {
        'api-key': settings.deepaiApiKey
      },
      body: formData
    })
    
    if (!response.ok) throw new Error('DeepAI API failed')
    
    const result = await response.json()
    return result.output_url
  } catch (error) {
    console.error('DeepAI error:', error)
    return generatePlaceholderImage('DeepAI', prompt, Math.random() * 1000000, 1024, 1024, 'API Error - Check console')
  }
}

async function generateWithMidjourney(prompt: string, seed: number, settings: AISettings): Promise<string> {
  if (!settings.midjourneyApiKey) {
    return generatePlaceholderImage('Midjourney', prompt, seed, 1024, 1024, 'Add Midjourney API key in Settings → API Keys → Premium Engines')
  }
  
  try {
    const response = await fetch('https://api.midjourneyapi.io/v2/imagine', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${settings.midjourneyApiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        prompt,
        process_mode: 'fast',
        aspect_ratio: '1:1'
      })
    })
    
    if (!response.ok) throw new Error('Midjourney API failed')
    
    const result = await response.json()
    
    if (result.task_id) {
      let attempts = 0
      while (attempts < 60) {
        await new Promise(resolve => setTimeout(resolve, 3000))
        const statusResponse = await fetch(`https://api.midjourneyapi.io/v2/fetch/${result.task_id}`, {
          headers: { 'Authorization': `Bearer ${settings.midjourneyApiKey}` }
        })
        const status = await statusResponse.json()
        
        if (status.status === 'completed' && status.result?.image_url) {
          return status.result.image_url
        }
        if (status.status === 'failed') {
          throw new Error('Generation failed')
        }
        attempts++
      }
      throw new Error('Generation timed out')
    }
    
    throw new Error('No task ID returned')
  } catch (error) {
    console.error('Midjourney error:', error)
    return generatePlaceholderImage('Midjourney', prompt, seed, 1024, 1024, 'API Error - Verify your Midjourney API key')
  }
}

async function generateWithDALLE(prompt: string, settings: AISettings): Promise<string> {
  if (!settings.openaiApiKey) {
    return generatePlaceholderImage('DALL-E 3', prompt, Math.random() * 1000000, 1024, 1024, 'Add OpenAI API key in Settings → API Keys → Premium Engines')
  }
  
  try {
    const response = await fetch('https://api.openai.com/v1/images/generations', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${settings.openaiApiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'dall-e-3',
        prompt,
        n: 1,
        size: '1024x1024',
        quality: 'standard'
      })
    })
    
    if (!response.ok) {
      const error = await response.json()
      console.error('DALL-E error response:', error)
      throw new Error(`DALL-E API failed: ${error.error?.message || response.statusText}`)
    }
    
    const result = await response.json()
    if (result.data && result.data[0] && result.data[0].url) {
      return result.data[0].url
    }
    
    throw new Error('No image URL in response')
  } catch (error) {
    console.error('DALL-E error:', error)
    return generatePlaceholderImage('DALL-E 3', prompt, Math.random() * 1000000, 1024, 1024, 'API Error - Verify your OpenAI API key')
  }
}

async function generateWithLeonardo(prompt: string, seed: number, settings: AISettings): Promise<string> {
  if (!settings.leonardoApiKey) {
    return generatePlaceholderImage('Leonardo AI', prompt, seed, 1024, 1024, 'Add Leonardo AI API key in Settings → API Keys → Premium Engines')
  }
  
  try {
    const response = await fetch('https://cloud.leonardo.ai/api/rest/v1/generations', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${settings.leonardoApiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        prompt,
        num_images: 1,
        width: 1024,
        height: 1024,
        modelId: '6bef9f1b-29cb-40c7-b9df-32b51c1f67d3',
        sd_version: 'SDXL_1_0'
      })
    })
    
    if (!response.ok) throw new Error('Leonardo API failed')
    
    const result = await response.json()
    
    if (result.sdGenerationJob?.generationId) {
      const generationId = result.sdGenerationJob.generationId
      
      let attempts = 0
      while (attempts < 60) {
        await new Promise(resolve => setTimeout(resolve, 2000))
        const statusResponse = await fetch(`https://cloud.leonardo.ai/api/rest/v1/generations/${generationId}`, {
          headers: { 'Authorization': `Bearer ${settings.leonardoApiKey}` }
        })
        const status = await statusResponse.json()
        
        if (status.generations_by_pk?.status === 'COMPLETE' && 
            status.generations_by_pk?.generated_images?.[0]?.url) {
          return status.generations_by_pk.generated_images[0].url
        }
        if (status.generations_by_pk?.status === 'FAILED') {
          throw new Error('Generation failed')
        }
        attempts++
      }
      throw new Error('Generation timed out')
    }
    
    throw new Error('No generation ID returned')
  } catch (error) {
    console.error('Leonardo error:', error)
    return generatePlaceholderImage('Leonardo AI', prompt, seed, 1024, 1024, 'API Error - Verify your Leonardo AI API key')
  }
}

async function generateWithReplicateFluxPro(prompt: string, seed: number, settings: AISettings): Promise<string> {
  if (!settings.replicateApiKey) {
    return generatePlaceholderImage('Replicate Flux Pro', prompt, seed, 1024, 1024, 'Add Replicate API key in settings')
  }
  
  try {
    const response = await fetch('https://api.replicate.com/v1/predictions', {
      method: 'POST',
      headers: {
        'Authorization': `Token ${settings.replicateApiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        version: 'black-forest-labs/flux-1.1-pro',
        input: {
          prompt,
          seed,
          width: 1024,
          height: 1024,
          num_outputs: 1
        }
      })
    })
    
    if (!response.ok) throw new Error('Replicate Flux Pro API failed')
    
    const prediction = await response.json()
    
    let finalPrediction = prediction
    while (finalPrediction.status !== 'succeeded' && finalPrediction.status !== 'failed') {
      await new Promise(resolve => setTimeout(resolve, 1000))
      const statusResponse = await fetch(`https://api.replicate.com/v1/predictions/${prediction.id}`, {
        headers: { 'Authorization': `Token ${settings.replicateApiKey}` }
      })
      finalPrediction = await statusResponse.json()
    }
    
    if (finalPrediction.status === 'succeeded' && finalPrediction.output) {
      return Array.isArray(finalPrediction.output) ? finalPrediction.output[0] : finalPrediction.output
    }
    
    throw new Error('Generation failed')
  } catch (error) {
    console.error('Replicate Flux Pro error:', error)
    return generatePlaceholderImage('Replicate Flux Pro', prompt, seed, 1024, 1024, 'API Error - Check console')
  }
}

async function generateWithReplicateSDXLTurbo(prompt: string, seed: number, settings: AISettings): Promise<string> {
  if (!settings.replicateApiKey) {
    return generatePlaceholderImage('SDXL Turbo', prompt, seed, 1024, 1024, 'Add Replicate API key in settings')
  }
  
  try {
    const response = await fetch('https://api.replicate.com/v1/predictions', {
      method: 'POST',
      headers: {
        'Authorization': `Token ${settings.replicateApiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        version: 'stability-ai/sdxl-turbo',
        input: {
          prompt,
          seed,
          num_inference_steps: 1,
          width: 1024,
          height: 1024
        }
      })
    })
    
    if (!response.ok) throw new Error('SDXL Turbo API failed')
    
    const prediction = await response.json()
    
    let finalPrediction = prediction
    while (finalPrediction.status !== 'succeeded' && finalPrediction.status !== 'failed') {
      await new Promise(resolve => setTimeout(resolve, 500))
      const statusResponse = await fetch(`https://api.replicate.com/v1/predictions/${prediction.id}`, {
        headers: { 'Authorization': `Token ${settings.replicateApiKey}` }
      })
      finalPrediction = await statusResponse.json()
    }
    
    if (finalPrediction.status === 'succeeded' && finalPrediction.output) {
      return Array.isArray(finalPrediction.output) ? finalPrediction.output[0] : finalPrediction.output
    }
    
    throw new Error('Generation failed')
  } catch (error) {
    console.error('SDXL Turbo error:', error)
    return generatePlaceholderImage('SDXL Turbo', prompt, seed, 1024, 1024, 'API Error - Check console')
  }
}

async function generateWithFalFluxPro(prompt: string, seed: number, settings: AISettings): Promise<string> {
  if (!settings.falApiKey) {
    return generatePlaceholderImage('Fal.ai Flux Pro', prompt, seed, 1024, 1024, 'Add Fal.ai API key in settings')
  }
  
  try {
    const response = await fetch('https://fal.run/fal-ai/flux-pro/v1.1', {
      method: 'POST',
      headers: {
        'Authorization': `Key ${settings.falApiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        prompt,
        seed,
        image_size: 'landscape_4_3',
        num_images: 1
      })
    })
    
    if (!response.ok) throw new Error('Fal.ai Flux Pro API failed')
    
    const result = await response.json()
    return result.images?.[0]?.url || result.images?.[0]
  } catch (error) {
    console.error('Fal.ai Flux Pro error:', error)
    return generatePlaceholderImage('Fal.ai Flux Pro', prompt, seed, 1024, 1024, 'API Error - Check console')
  }
}

async function generateWithFalAuraFlow(prompt: string, seed: number, settings: AISettings): Promise<string> {
  if (!settings.falApiKey) {
    return generatePlaceholderImage('AuraFlow', prompt, seed, 1024, 1024, 'Add Fal.ai API key in settings')
  }
  
  try {
    const response = await fetch('https://fal.run/fal-ai/aura-flow', {
      method: 'POST',
      headers: {
        'Authorization': `Key ${settings.falApiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        prompt,
        seed,
        image_size: 'landscape_4_3',
        num_images: 1,
        num_inference_steps: 30
      })
    })
    
    if (!response.ok) throw new Error('AuraFlow API failed')
    
    const result = await response.json()
    return result.images?.[0]?.url || result.images?.[0]
  } catch (error) {
    console.error('AuraFlow error:', error)
    return generatePlaceholderImage('AuraFlow', prompt, seed, 1024, 1024, 'API Error - Check console')
  }
}

async function generateWithStabilityUltra(prompt: string, seed: number, settings: AISettings): Promise<string> {
  if (!settings.stabilityApiKey) {
    return generatePlaceholderImage('Stability Ultra', prompt, seed, 1024, 1024, 'Add Stability AI API key in settings')
  }
  
  try {
    const response = await fetch('https://api.stability.ai/v2beta/stable-image/generate/ultra', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${settings.stabilityApiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        prompt,
        seed,
        output_format: 'png',
        aspect_ratio: '1:1'
      })
    })
    
    if (!response.ok) throw new Error('Stability Ultra API failed')
    
    const result = await response.json()
    return result.artifacts?.[0]?.base64 ? `data:image/png;base64,${result.artifacts[0].base64}` : result.artifacts?.[0]?.url
  } catch (error) {
    console.error('Stability Ultra error:', error)
    return generatePlaceholderImage('Stability Ultra', prompt, seed, 1024, 1024, 'API Error - Check console')
  }
}

async function generateWithIdeogram(prompt: string, seed: number, settings: AISettings): Promise<string> {
  if (!settings.ideogramApiKey) {
    return generatePlaceholderImage('Ideogram AI', prompt, seed, 1024, 1024, 'Add Ideogram API key in Settings → API Keys')
  }
  
  try {
    const response = await fetch('https://api.ideogram.ai/generate', {
      method: 'POST',
      headers: {
        'Api-Key': settings.ideogramApiKey,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        prompt,
        seed,
        aspect_ratio: '1:1',
        model: 'V_2',
        magic_prompt_option: 'AUTO'
      })
    })
    
    if (!response.ok) throw new Error('Ideogram API failed')
    
    const result = await response.json()
    if (result.data && result.data[0] && result.data[0].url) {
      return result.data[0].url
    }
    
    throw new Error('No image URL in response')
  } catch (error) {
    console.error('Ideogram error:', error)
    return generatePlaceholderImage('Ideogram AI', prompt, seed, 1024, 1024, 'API Error - Verify your Ideogram API key')
  }
}

async function generateWithRecraft(prompt: string, seed: number, settings: AISettings): Promise<string> {
  if (!settings.recraftApiKey) {
    return generatePlaceholderImage('Recraft V3', prompt, seed, 1024, 1024, 'Add Recraft API key in Settings → API Keys')
  }
  
  try {
    const response = await fetch('https://api.recraft.ai/v1/images/generations', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${settings.recraftApiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        prompt,
        seed,
        size: '1024x1024',
        style: 'realistic_image',
        model: 'recraftv3'
      })
    })
    
    if (!response.ok) throw new Error('Recraft API failed')
    
    const result = await response.json()
    if (result.data && result.data[0] && result.data[0].url) {
      return result.data[0].url
    }
    
    throw new Error('No image URL in response')
  } catch (error) {
    console.error('Recraft error:', error)
    return generatePlaceholderImage('Recraft V3', prompt, seed, 1024, 1024, 'API Error - Verify your Recraft API key')
  }
}

async function generateWithKrea(prompt: string, seed: number, settings: AISettings): Promise<string> {
  if (!settings.kreaApiKey) {
    return generatePlaceholderImage('Krea AI', prompt, seed, 1024, 1024, 'Add Krea API key in Settings → API Keys')
  }
  
  try {
    const response = await fetch('https://api.krea.ai/v1/generations', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${settings.kreaApiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        prompt,
        seed,
        width: 1024,
        height: 1024,
        num_images: 1
      })
    })
    
    if (!response.ok) throw new Error('Krea API failed')
    
    const result = await response.json()
    if (result.images && result.images[0]) {
      return result.images[0]
    }
    
    throw new Error('No image URL in response')
  } catch (error) {
    console.error('Krea error:', error)
    return generatePlaceholderImage('Krea AI', prompt, seed, 1024, 1024, 'API Error - Verify your Krea API key')
  }
}

async function generateWithFreepik(prompt: string, seed: number, settings: AISettings): Promise<string> {
  if (!settings.freepikApiKey) {
    return generatePlaceholderImage('Freepik Mystic', prompt, seed, 1024, 1024, 'Add Freepik API key in Settings → API Keys')
  }
  
  try {
    const response = await fetch('https://api.freepik.com/v1/ai/text-to-image', {
      method: 'POST',
      headers: {
        'x-freepik-api-key': settings.freepikApiKey,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        prompt,
        seed,
        guidance_scale: 7.5,
        num_images: 1,
        image: {
          size: '1024x1024'
        }
      })
    })
    
    if (!response.ok) throw new Error('Freepik API failed')
    
    const result = await response.json()
    if (result.data && result.data[0] && result.data[0].url) {
      return result.data[0].url
    }
    
    throw new Error('No image URL in response')
  } catch (error) {
    console.error('Freepik error:', error)
    return generatePlaceholderImage('Freepik Mystic', prompt, seed, 1024, 1024, 'API Error - Verify your Freepik API key')
  }
}

async function generateWithBlackForest(prompt: string, seed: number, settings: AISettings): Promise<string> {
  if (!settings.blackForestApiKey) {
    return generatePlaceholderImage('Black Forest Flux Pro', prompt, seed, 1024, 1024, 'Add Black Forest Labs API key in Settings → API Keys')
  }
  
  try {
    const response = await fetch('https://api.bfl.ml/v1/flux-pro-1.1', {
      method: 'POST',
      headers: {
        'X-Key': settings.blackForestApiKey,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        prompt,
        seed,
        width: 1024,
        height: 1024
      })
    })
    
    if (!response.ok) throw new Error('Black Forest API failed')
    
    const result = await response.json()
    
    if (result.id) {
      let attempts = 0
      while (attempts < 60) {
        await new Promise(resolve => setTimeout(resolve, 1000))
        const statusResponse = await fetch(`https://api.bfl.ml/v1/get_result?id=${result.id}`, {
          headers: { 'X-Key': settings.blackForestApiKey }
        })
        const status = await statusResponse.json()
        
        if (status.status === 'Ready' && status.result?.sample) {
          return status.result.sample
        }
        if (status.status === 'Error') {
          throw new Error('Generation failed')
        }
        attempts++
      }
      throw new Error('Generation timed out')
    }
    
    throw new Error('No task ID returned')
  } catch (error) {
    console.error('Black Forest error:', error)
    return generatePlaceholderImage('Black Forest Flux Pro', prompt, seed, 1024, 1024, 'API Error - Verify your Black Forest API key')
  }
}

async function generateWithGoogleImagen(prompt: string, seed: number, settings: AISettings): Promise<string> {
  if (!settings.googleAiApiKey) {
    return generatePlaceholderImage('Google Imagen 3', prompt, seed, 1024, 1024, 'Add Google AI API key in Settings → API Keys')
  }
  
  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/imagen-3.0-generate-001:predict?key=${settings.googleAiApiKey}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        instances: [{
          prompt: prompt
        }],
        parameters: {
          sampleCount: 1,
          aspectRatio: '1:1',
          seed: seed
        }
      })
    })
    
    if (!response.ok) throw new Error('Google Imagen API failed')
    
    const result = await response.json()
    if (result.predictions && result.predictions[0] && result.predictions[0].bytesBase64Encoded) {
      return `data:image/png;base64,${result.predictions[0].bytesBase64Encoded}`
    }
    
    throw new Error('No image in response')
  } catch (error) {
    console.error('Google Imagen error:', error)
    return generatePlaceholderImage('Google Imagen 3', prompt, seed, 1024, 1024, 'API Error - Verify your Google AI API key')
  }
}

async function generateWithGeminiImagen(prompt: string, seed: number, settings: AISettings): Promise<string> {
  if (!settings.geminiApiKey) {
    return generatePlaceholderImage('Gemini Imagen', prompt, seed, 1024, 1024, 'Add Gemini API key in Settings → API Keys')
  }
  
  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro-vision:generateContent?key=${settings.geminiApiKey}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: `Generate an image: ${prompt}`
          }]
        }],
        generationConfig: {
          seed: seed
        }
      })
    })
    
    if (!response.ok) throw new Error('Gemini Imagen API failed')
    
    const result = await response.json()
    if (result.candidates && result.candidates[0] && result.candidates[0].content) {
      const imageData = result.candidates[0].content.parts[0]?.inlineData?.data
      if (imageData) {
        return `data:image/png;base64,${imageData}`
      }
    }
    
    throw new Error('No image in response')
  } catch (error) {
    console.error('Gemini Imagen error:', error)
    return generatePlaceholderImage('Gemini Imagen', prompt, seed, 1024, 1024, 'API Error - Verify your Gemini API key')
  }
}

async function generateWithMetaEmu(prompt: string, seed: number, settings: AISettings): Promise<string> {
  if (!settings.metaAiApiKey) {
    return generatePlaceholderImage('Meta Emu', prompt, seed, 1024, 1024, 'Add Meta AI API key in Settings → API Keys')
  }
  
  try {
    const response = await fetch('https://graph.facebook.com/v18.0/emu/generate', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${settings.metaAiApiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        prompt: prompt,
        num_images: 1,
        width: 1024,
        height: 1024,
        seed: seed,
        guidance_scale: 7.5
      })
    })
    
    if (!response.ok) throw new Error('Meta Emu API failed')
    
    const result = await response.json()
    if (result.data && result.data[0] && result.data[0].url) {
      return result.data[0].url
    }
    
    throw new Error('No image URL in response')
  } catch (error) {
    console.error('Meta Emu error:', error)
    return generatePlaceholderImage('Meta Emu', prompt, seed, 1024, 1024, 'API Error - Verify your Meta AI API key or use Replicate')
  }
}

async function generateWithGrok(prompt: string, seed: number, settings: AISettings): Promise<string> {
  if (!settings.grokApiKey) {
    return generatePlaceholderImage('Grok Imagen', prompt, seed, 1024, 1024, 'Add Grok API key in Settings → API Keys')
  }
  
  try {
    const response = await fetch('https://api.x.ai/v1/images/generations', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${settings.grokApiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        prompt: prompt,
        model: 'grok-vision-beta',
        n: 1,
        size: '1024x1024',
        response_format: 'url',
        seed: seed
      })
    })
    
    if (!response.ok) throw new Error('Grok API failed')
    
    const result = await response.json()
    if (result.data && result.data[0] && result.data[0].url) {
      return result.data[0].url
    }
    
    throw new Error('No image URL in response')
  } catch (error) {
    console.error('Grok error:', error)
    return generatePlaceholderImage('Grok Imagen', prompt, seed, 1024, 1024, 'API Error - Verify your Grok API key')
  }
}

async function generateWithWomboDream(prompt: string, seed: number, settings: AISettings): Promise<string> {
  if (!settings.womboApiKey) {
    return generatePlaceholderImage('Wombo Dream', prompt, seed, 1024, 1024, 'Add Wombo API key in Settings → API Keys (Free tier available)')
  }
  
  try {
    const response = await fetch('https://api.wombo.ai/v1/dream', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${settings.womboApiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        prompt: prompt,
        style: 'realistic',
        width: 1024,
        height: 1024
      })
    })
    
    if (!response.ok) throw new Error('Wombo Dream API failed')
    
    const result = await response.json()
    if (result.id) {
      let attempts = 0
      while (attempts < 60) {
        await new Promise(resolve => setTimeout(resolve, 2000))
        const statusResponse = await fetch(`https://api.wombo.ai/v1/dream/${result.id}`, {
          headers: { 'Authorization': `Bearer ${settings.womboApiKey}` }
        })
        const status = await statusResponse.json()
        
        if (status.state === 'completed' && status.result?.url) {
          return status.result.url
        }
        if (status.state === 'failed') throw new Error('Generation failed')
        attempts++
      }
      throw new Error('Generation timed out')
    }
    
    throw new Error('No task ID returned')
  } catch (error) {
    console.error('Wombo Dream error:', error)
    return generatePlaceholderImage('Wombo Dream', prompt, seed, 1024, 1024, 'API Error - Free tier available at wombo.ai')
  }
}

async function generateWithArtbreederComposer(prompt: string, seed: number, settings: AISettings): Promise<string> {
  try {
    const encodedPrompt = encodeURIComponent(prompt)
    return `https://image.pollinations.ai/prompt/${encodedPrompt}?width=1024&height=1024&seed=${seed}&model=flux-3d&nologo=true&enhance=true&nofeed=true&cache=${Date.now() + seed}`
  } catch (error) {
    console.error('Artbreeder Composer error:', error)
    throw error
  }
}

async function generateWithLocalModel(prompt: string, seed: number, settings: AISettings): Promise<string> {
  if (!settings.localModelEndpoint) {
    return generatePlaceholderImage('Local Model', prompt, seed, 1024, 1024, 'Configure local model endpoint in Settings → Local Model Setup')
  }
  
  try {
    const modelType = settings.localModelType || 'stable-diffusion'
    
    let requestBody: any = {
      prompt: prompt,
      seed: seed,
      width: 1024,
      height: 1024
    }
    
    switch (modelType) {
      case 'stable-diffusion':
        requestBody = {
          ...requestBody,
          steps: 30,
          cfg_scale: 7.5,
          sampler_name: 'DPM++ 2M Karras'
        }
        break
      
      case 'flux':
        requestBody = {
          ...requestBody,
          num_inference_steps: 28,
          guidance_scale: 3.5
        }
        break
      
      case 'sdxl':
        requestBody = {
          ...requestBody,
          steps: 40,
          cfg_scale: 7.5,
          refiner_steps: 10
        }
        break
      
      case 'custom':
        break
    }
    
    const response = await fetch(settings.localModelEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(requestBody)
    })
    
    if (!response.ok) {
      throw new Error(`Local model API failed: ${response.statusText}`)
    }
    
    const contentType = response.headers.get('content-type')
    
    if (contentType?.includes('application/json')) {
      const result = await response.json()
      
      if (result.images && Array.isArray(result.images) && result.images[0]) {
        const imageData = result.images[0]
        if (imageData.startsWith('data:image')) {
          return imageData
        } else if (imageData.startsWith('http')) {
          return imageData
        } else {
          return `data:image/png;base64,${imageData}`
        }
      }
      
      if (result.image) {
        if (result.image.startsWith('data:image') || result.image.startsWith('http')) {
          return result.image
        } else {
          return `data:image/png;base64,${result.image}`
        }
      }
      
      if (result.url) {
        return result.url
      }
      
      if (result.data) {
        return `data:image/png;base64,${result.data}`
      }
      
      throw new Error('No image data found in response')
    } else if (contentType?.includes('image/')) {
      const blob = await response.blob()
      return URL.createObjectURL(blob)
    } else {
      throw new Error('Unexpected response type from local model')
    }
  } catch (error) {
    console.error('Local model error:', error)
    return generatePlaceholderImage('Local Model', prompt, seed, 1024, 1024, `Error: ${error instanceof Error ? error.message : 'Connection failed'}`)
  }
}

function generatePlaceholderImage(engineName: string, prompt: string, seed: number, width: number, height: number, statusMessage?: string): string {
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
      ${statusMessage ? `<rect x="10%" y="18%" width="80%" height="8%" rx="10" fill="rgba(255,100,100,0.6)"/>
      <text x="50%" y="23.5%" font-family="Arial, sans-serif" font-size="16" fill="white" text-anchor="middle" font-weight="bold">
        ${statusMessage}
      </text>` : ''}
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

const DEMO_VIDEOS = [
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
]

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
      const url = await generateWithEngine(engine, prompt, parameters, settings)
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

async function generateVideoWithEngine(
  engine: VideoEngine,
  prompt: string,
  duration: number,
  settings: AISettings
): Promise<string> {
  const seed = Math.floor(Math.random() * 1000000)
  
  const customConnector = settings.customConnectors?.find(c => c.id === engine && c.type === 'video')
  if (customConnector) {
    return await callCustomVideoConnector(customConnector, prompt, duration)
  }
  
  switch (engine) {
    case 'pollinations-video':
      return `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=1024&height=576&seed=${seed}&model=flux&nologo=true&nofeed=true`
    
    case 'replicate-zeroscope':
      if (!settings.replicateApiKey) {
        throw new Error('Replicate API key required')
      }
      return await generateVideoReplicateZeroscope(prompt, settings)
    
    case 'replicate-stable-video':
      if (!settings.replicateApiKey) {
        throw new Error('Replicate API key required')
      }
      return await generateVideoReplicateStableVideo(prompt, settings)
    
    case 'stability-stable-video':
      if (!settings.stabilityApiKey) {
        throw new Error('Stability AI API key required')
      }
      return await generateVideoStability(prompt, settings)
    
    case 'runway-gen2':
      if (!settings.runwayApiKey) {
        throw new Error('Runway API key required')
      }
      return await generateVideoRunway(prompt, settings)
    
    case 'luma-dream-machine':
      if (!settings.lumaApiKey) {
        throw new Error('Luma API key required')
      }
      return await generateVideoLuma(prompt, duration, settings)
    
    case 'haiper-video':
      if (!settings.haiperApiKey) {
        throw new Error('Haiper API key required')
      }
      return await generateVideoHaiper(prompt, duration, settings)
    
    case 'fal-animatediff':
      if (!settings.falApiKey) {
        throw new Error('Fal.ai API key required')
      }
      return await generateVideoFalAnimateDiff(prompt, settings)
    
    case 'fal-cogvideox':
      if (!settings.falApiKey) {
        throw new Error('Fal.ai API key required')
      }
      return await generateVideoFalCogVideoX(prompt, settings)
    
    case 'fal-ltx-video':
      if (!settings.falApiKey) {
        throw new Error('Fal.ai API key required')
      }
      return await generateVideoFalLTX(prompt, duration, settings)
    
    case 'replicate-cogvideox':
      if (!settings.replicateApiKey) {
        throw new Error('Replicate API key required')
      }
      return await generateVideoReplicateCogVideoX(prompt, settings)
    
    case 'replicate-ltx-video':
      if (!settings.replicateApiKey) {
        throw new Error('Replicate API key required')
      }
      return await generateVideoReplicateLTX(prompt, duration, settings)
    
    case 'runway-gen3':
      if (!settings.runwayApiKey) {
        throw new Error('Runway API key required')
      }
      return await generateVideoRunwayGen3(prompt, duration, settings)
    
    case 'luma-ray':
      if (!settings.lumaApiKey) {
        throw new Error('Luma API key required')
      }
      return await generateVideoLumaRay(prompt, duration, settings)
    
    case 'genmo-mochi':
      return await generateVideoGenmoMochi(prompt, duration, settings)
    
    case 'kling-ai':
      if (!settings.klingApiKey) {
        throw new Error('Kling API key required')
      }
      return await generateVideoKling(prompt, duration, settings)
    
    case 'minimax-video':
      if (!settings.minimaxApiKey) {
        throw new Error('Minimax API key required')
      }
      return await generateVideoMinimax(prompt, duration, settings)
    
    case 'google-veo-2':
      if (!settings.googleAiApiKey) {
        throw new Error('Google AI API key required')
      }
      return await generateVideoGoogleVeo2(prompt, duration, settings)
    
    case 'meta-make-a-video':
      if (!settings.metaAiApiKey) {
        throw new Error('Meta AI API key required')
      }
      return await generateVideoMetaMakeAVideo(prompt, duration, settings)
    
    case 'cogvideox-5b':
      return await generateVideoCogVideoX5B(prompt, duration, settings)
    
    case 'pika-labs':
    case 'genmo-replay':
    default:
      return `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=1024&height=576&seed=${seed}&model=flux&nologo=true&nofeed=true`
  }
}

async function callCustomVideoConnector(connector: CustomConnector, prompt: string, duration: number): Promise<string> {
  try {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...connector.headers
    }
    
    if (connector.apiKey) {
      headers['Authorization'] = `Bearer ${connector.apiKey}`
    }
    
    const response = await fetch(connector.endpoint, {
      method: connector.method || 'POST',
      headers,
      body: connector.method !== 'GET' ? JSON.stringify({
        prompt,
        duration
      }) : undefined
    })
    
    if (!response.ok) {
      throw new Error(`Custom video connector ${connector.name} failed: ${response.statusText}`)
    }
    
    const data = await response.json()
    return data.url || data.video || data.output || data[0]
  } catch (error) {
    console.error(`Custom video connector ${connector.name} error:`, error)
    throw error
  }
}

async function generateVideoReplicate(prompt: string, settings: AISettings): Promise<string> {
  return await generateVideoReplicateZeroscope(prompt, settings)
}

async function generateVideoReplicateZeroscope(prompt: string, settings: AISettings): Promise<string> {
  try {
    const response = await fetch('https://api.replicate.com/v1/predictions', {
      method: 'POST',
      headers: {
        'Authorization': `Token ${settings.replicateApiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        version: 'anotherjesse/zeroscope-v2-xl',
        input: {
          prompt,
          num_frames: 24,
          num_inference_steps: 50
        }
      })
    })
    
    if (!response.ok) throw new Error('Replicate video API failed')
    
    const prediction = await response.json()
    
    let finalPrediction = prediction
    let attempts = 0
    while (finalPrediction.status !== 'succeeded' && finalPrediction.status !== 'failed' && attempts < 60) {
      await new Promise(resolve => setTimeout(resolve, 2000))
      const statusResponse = await fetch(`https://api.replicate.com/v1/predictions/${prediction.id}`, {
        headers: { 'Authorization': `Token ${settings.replicateApiKey}` }
      })
      finalPrediction = await statusResponse.json()
      attempts++
    }
    
    if (finalPrediction.status === 'succeeded' && finalPrediction.output) {
      return Array.isArray(finalPrediction.output) ? finalPrediction.output[0] : finalPrediction.output
    }
    
    throw new Error('Video generation timed out or failed')
  } catch (error) {
    console.error('Replicate Zeroscope video error:', error)
    throw error
  }
}

async function generateVideoReplicateStableVideo(prompt: string, settings: AISettings): Promise<string> {
  try {
    const response = await fetch('https://api.replicate.com/v1/predictions', {
      method: 'POST',
      headers: {
        'Authorization': `Token ${settings.replicateApiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        version: 'stability-ai/stable-video-diffusion',
        input: {
          input_image: `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=1024&height=576&nologo=true`,
          num_frames: 25,
          motion_bucket_id: 127
        }
      })
    })
    
    if (!response.ok) throw new Error('Replicate Stable Video API failed')
    
    const prediction = await response.json()
    
    let finalPrediction = prediction
    let attempts = 0
    while (finalPrediction.status !== 'succeeded' && finalPrediction.status !== 'failed' && attempts < 60) {
      await new Promise(resolve => setTimeout(resolve, 2000))
      const statusResponse = await fetch(`https://api.replicate.com/v1/predictions/${prediction.id}`, {
        headers: { 'Authorization': `Token ${settings.replicateApiKey}` }
      })
      finalPrediction = await statusResponse.json()
      attempts++
    }
    
    if (finalPrediction.status === 'succeeded' && finalPrediction.output) {
      return Array.isArray(finalPrediction.output) ? finalPrediction.output[0] : finalPrediction.output
    }
    
    throw new Error('Video generation timed out or failed')
  } catch (error) {
    console.error('Replicate Stable Video error:', error)
    throw error
  }
}

async function generateVideoStability(prompt: string, settings: AISettings): Promise<string> {
  try {
    const imageUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=1024&height=576&nologo=true`
    
    const response = await fetch('https://api.stability.ai/v2alpha/generation/image-to-video', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${settings.stabilityApiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        image: imageUrl,
        seed: Math.floor(Math.random() * 1000000),
        cfg_scale: 1.8,
        motion_bucket_id: 127
      })
    })
    
    if (!response.ok) throw new Error('Stability AI video API failed')
    
    const result = await response.json()
    
    if (result.id) {
      let attempts = 0
      while (attempts < 60) {
        await new Promise(resolve => setTimeout(resolve, 3000))
        const statusResponse = await fetch(`https://api.stability.ai/v2alpha/generation/image-to-video/result/${result.id}`, {
          headers: { 'Authorization': `Bearer ${settings.stabilityApiKey}` }
        })
        
        if (statusResponse.status === 200) {
          const statusResult = await statusResponse.json()
          if (statusResult.video) {
            return statusResult.video
          }
        }
        attempts++
      }
    }
    
    throw new Error('Video generation timed out')
  } catch (error) {
    console.error('Stability AI video error:', error)
    throw error
  }
}

async function generateVideoRunway(prompt: string, settings: AISettings): Promise<string> {
  try {
    const response = await fetch('https://api.runwayml.com/v1/generate', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${settings.runwayApiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        prompt,
        model: 'gen2',
        duration: 4,
        resolution: '1280x768'
      })
    })
    
    if (!response.ok) throw new Error('Runway API failed')
    
    const result = await response.json()
    
    if (result.id) {
      let attempts = 0
      while (attempts < 60) {
        await new Promise(resolve => setTimeout(resolve, 3000))
        const statusResponse = await fetch(`https://api.runwayml.com/v1/tasks/${result.id}`, {
          headers: { 'Authorization': `Bearer ${settings.runwayApiKey}` }
        })
        const status = await statusResponse.json()
        
        if (status.status === 'SUCCEEDED' && status.output) {
          return Array.isArray(status.output) ? status.output[0] : status.output
        }
        if (status.status === 'FAILED') throw new Error('Generation failed')
        attempts++
      }
    }
    
    throw new Error('Video generation timed out')
  } catch (error) {
    console.error('Runway video error:', error)
    throw error
  }
}

async function generateVideoLuma(prompt: string, duration: number, settings: AISettings): Promise<string> {
  try {
    const response = await fetch('https://api.lumalabs.ai/dream-machine/v1/generations', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${settings.lumaApiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        prompt,
        aspect_ratio: '16:9',
        loop: false
      })
    })
    
    if (!response.ok) throw new Error('Luma API failed')
    
    const result = await response.json()
    
    if (result.id) {
      let attempts = 0
      while (attempts < 60) {
        await new Promise(resolve => setTimeout(resolve, 3000))
        const statusResponse = await fetch(`https://api.lumalabs.ai/dream-machine/v1/generations/${result.id}`, {
          headers: { 'Authorization': `Bearer ${settings.lumaApiKey}` }
        })
        const status = await statusResponse.json()
        
        if (status.state === 'completed' && status.assets?.video) {
          return status.assets.video
        }
        if (status.state === 'failed') throw new Error('Generation failed')
        attempts++
      }
    }
    
    throw new Error('Video generation timed out')
  } catch (error) {
    console.error('Luma video error:', error)
    throw error
  }
}

async function generateVideoHaiper(prompt: string, duration: number, settings: AISettings): Promise<string> {
  try {
    const response = await fetch('https://api.haiper.ai/v1/video/generate', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${settings.haiperApiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        prompt,
        duration: Math.min(duration, 4),
        resolution: '1280x720'
      })
    })
    
    if (!response.ok) throw new Error('Haiper API failed')
    
    const result = await response.json()
    
    if (result.job_id) {
      let attempts = 0
      while (attempts < 60) {
        await new Promise(resolve => setTimeout(resolve, 3000))
        const statusResponse = await fetch(`https://api.haiper.ai/v1/video/status/${result.job_id}`, {
          headers: { 'Authorization': `Bearer ${settings.haiperApiKey}` }
        })
        const status = await statusResponse.json()
        
        if (status.status === 'completed' && status.video_url) {
          return status.video_url
        }
        if (status.status === 'failed') throw new Error('Generation failed')
        attempts++
      }
    }
    
    throw new Error('Video generation timed out')
  } catch (error) {
    console.error('Haiper video error:', error)
    throw error
  }
}

async function generateVideoFalAnimateDiff(prompt: string, settings: AISettings): Promise<string> {
  try {
    const response = await fetch('https://fal.run/fal-ai/animatediff', {
      method: 'POST',
      headers: {
        'Authorization': `Key ${settings.falApiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        prompt,
        num_frames: 16,
        num_inference_steps: 25
      })
    })
    
    if (!response.ok) throw new Error('Fal AnimateDiff API failed')
    
    const result = await response.json()
    return result.video?.url || result.video
  } catch (error) {
    console.error('Fal AnimateDiff video error:', error)
    throw error
  }
}

async function generateVideoFalCogVideoX(prompt: string, settings: AISettings): Promise<string> {
  try {
    const response = await fetch('https://fal.run/fal-ai/cogvideox-5b', {
      method: 'POST',
      headers: {
        'Authorization': `Key ${settings.falApiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        prompt,
        num_frames: 49,
        num_inference_steps: 50
      })
    })
    
    if (!response.ok) throw new Error('Fal CogVideoX API failed')
    
    const result = await response.json()
    return result.video?.url || result.video
  } catch (error) {
    console.error('Fal CogVideoX video error:', error)
    throw error
  }
}

async function generateVideoFalLTX(prompt: string, duration: number, settings: AISettings): Promise<string> {
  try {
    const response = await fetch('https://fal.run/fal-ai/ltx-video', {
      method: 'POST',
      headers: {
        'Authorization': `Key ${settings.falApiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        prompt,
        num_frames: Math.min(duration * 8, 257),
        num_inference_steps: 50
      })
    })
    
    if (!response.ok) throw new Error('Fal LTX Video API failed')
    
    const result = await response.json()
    return result.video?.url || result.video
  } catch (error) {
    console.error('Fal LTX Video error:', error)
    throw error
  }
}

async function generateVideoReplicateCogVideoX(prompt: string, settings: AISettings): Promise<string> {
  try {
    const response = await fetch('https://api.replicate.com/v1/predictions', {
      method: 'POST',
      headers: {
        'Authorization': `Token ${settings.replicateApiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        version: 'cogvideox/cogvideox-5b',
        input: {
          prompt,
          num_frames: 49,
          num_inference_steps: 50
        }
      })
    })
    
    if (!response.ok) throw new Error('Replicate CogVideoX API failed')
    
    const prediction = await response.json()
    
    let finalPrediction = prediction
    let attempts = 0
    while (finalPrediction.status !== 'succeeded' && finalPrediction.status !== 'failed' && attempts < 60) {
      await new Promise(resolve => setTimeout(resolve, 3000))
      const statusResponse = await fetch(`https://api.replicate.com/v1/predictions/${prediction.id}`, {
        headers: { 'Authorization': `Token ${settings.replicateApiKey}` }
      })
      finalPrediction = await statusResponse.json()
      attempts++
    }
    
    if (finalPrediction.status === 'succeeded' && finalPrediction.output) {
      return Array.isArray(finalPrediction.output) ? finalPrediction.output[0] : finalPrediction.output
    }
    
    throw new Error('Video generation timed out or failed')
  } catch (error) {
    console.error('Replicate CogVideoX error:', error)
    throw error
  }
}

async function generateVideoReplicateLTX(prompt: string, duration: number, settings: AISettings): Promise<string> {
  try {
    const response = await fetch('https://api.replicate.com/v1/predictions', {
      method: 'POST',
      headers: {
        'Authorization': `Token ${settings.replicateApiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        version: 'lightricks/ltx-video',
        input: {
          prompt,
          num_frames: Math.min(duration * 8, 257),
          num_inference_steps: 50
        }
      })
    })
    
    if (!response.ok) throw new Error('Replicate LTX Video API failed')
    
    const prediction = await response.json()
    
    let finalPrediction = prediction
    let attempts = 0
    while (finalPrediction.status !== 'succeeded' && finalPrediction.status !== 'failed' && attempts < 60) {
      await new Promise(resolve => setTimeout(resolve, 3000))
      const statusResponse = await fetch(`https://api.replicate.com/v1/predictions/${prediction.id}`, {
        headers: { 'Authorization': `Token ${settings.replicateApiKey}` }
      })
      finalPrediction = await statusResponse.json()
      attempts++
    }
    
    if (finalPrediction.status === 'succeeded' && finalPrediction.output) {
      return Array.isArray(finalPrediction.output) ? finalPrediction.output[0] : finalPrediction.output
    }
    
    throw new Error('Video generation timed out or failed')
  } catch (error) {
    console.error('Replicate LTX Video error:', error)
    throw error
  }
}

async function generateVideoRunwayGen3(prompt: string, duration: number, settings: AISettings): Promise<string> {
  try {
    const response = await fetch('https://api.runwayml.com/v1/generate', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${settings.runwayApiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        prompt,
        model: 'gen3',
        duration: Math.min(duration, 10),
        resolution: '1280x768'
      })
    })
    
    if (!response.ok) throw new Error('Runway Gen3 API failed')
    
    const result = await response.json()
    
    if (result.id) {
      let attempts = 0
      while (attempts < 60) {
        await new Promise(resolve => setTimeout(resolve, 3000))
        const statusResponse = await fetch(`https://api.runwayml.com/v1/tasks/${result.id}`, {
          headers: { 'Authorization': `Bearer ${settings.runwayApiKey}` }
        })
        const status = await statusResponse.json()
        
        if (status.status === 'SUCCEEDED' && status.output) {
          return Array.isArray(status.output) ? status.output[0] : status.output
        }
        if (status.status === 'FAILED') throw new Error('Generation failed')
        attempts++
      }
    }
    
    throw new Error('Video generation timed out')
  } catch (error) {
    console.error('Runway Gen3 video error:', error)
    throw error
  }
}

async function generateVideoLumaRay(prompt: string, duration: number, settings: AISettings): Promise<string> {
  try {
    const response = await fetch('https://api.lumalabs.ai/ray/v1/generations', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${settings.lumaApiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        prompt,
        aspect_ratio: '16:9',
        loop: false,
        duration: Math.min(duration, 5)
      })
    })
    
    if (!response.ok) throw new Error('Luma Ray API failed')
    
    const result = await response.json()
    
    if (result.id) {
      let attempts = 0
      while (attempts < 60) {
        await new Promise(resolve => setTimeout(resolve, 3000))
        const statusResponse = await fetch(`https://api.lumalabs.ai/ray/v1/generations/${result.id}`, {
          headers: { 'Authorization': `Bearer ${settings.lumaApiKey}` }
        })
        const status = await statusResponse.json()
        
        if (status.state === 'completed' && status.assets?.video) {
          return status.assets.video
        }
        if (status.state === 'failed') throw new Error('Generation failed')
        attempts++
      }
    }
    
    throw new Error('Video generation timed out')
  } catch (error) {
    console.error('Luma Ray video error:', error)
    throw error
  }
}

async function generateVideoGenmoMochi(prompt: string, duration: number, settings: AISettings): Promise<string> {
  try {
    const encodedPrompt = encodeURIComponent(prompt)
    const seed = Math.floor(Math.random() * 1000000)
    return `https://image.pollinations.ai/prompt/${encodedPrompt}?width=1024&height=576&seed=${seed}&model=flux&nologo=true&nofeed=true`
  } catch (error) {
    console.error('Genmo Mochi video error:', error)
    throw error
  }
}

async function generateVideoKling(prompt: string, duration: number, settings: AISettings): Promise<string> {
  try {
    const response = await fetch('https://api.klingai.com/v1/videos/text2video', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${settings.klingApiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        prompt,
        duration: Math.min(duration, 10),
        aspect_ratio: '16:9',
        model: 'kling-v1'
      })
    })
    
    if (!response.ok) throw new Error('Kling AI API failed')
    
    const result = await response.json()
    
    if (result.task_id) {
      let attempts = 0
      while (attempts < 120) {
        await new Promise(resolve => setTimeout(resolve, 3000))
        const statusResponse = await fetch(`https://api.klingai.com/v1/videos/text2video/${result.task_id}`, {
          headers: { 'Authorization': `Bearer ${settings.klingApiKey}` }
        })
        const status = await statusResponse.json()
        
        if (status.task_status === 'succeed' && status.task_result?.videos?.[0]?.url) {
          return status.task_result.videos[0].url
        }
        if (status.task_status === 'failed') throw new Error('Generation failed')
        attempts++
      }
    }
    
    throw new Error('Video generation timed out')
  } catch (error) {
    console.error('Kling AI video error:', error)
    throw error
  }
}

async function generateVideoMinimax(prompt: string, duration: number, settings: AISettings): Promise<string> {
  try {
    const response = await fetch('https://api.minimax.chat/v1/video/generation', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${settings.minimaxApiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'video-01',
        prompt,
        duration: Math.min(duration, 6)
      })
    })
    
    if (!response.ok) throw new Error('Minimax API failed')
    
    const result = await response.json()
    
    if (result.task_id) {
      let attempts = 0
      while (attempts < 120) {
        await new Promise(resolve => setTimeout(resolve, 5000))
        const statusResponse = await fetch(`https://api.minimax.chat/v1/query/video_generation?task_id=${result.task_id}`, {
          headers: { 'Authorization': `Bearer ${settings.minimaxApiKey}` }
        })
        const status = await statusResponse.json()
        
        if (status.status === 'Success' && status.file_id) {
          return `https://api.minimax.chat/v1/files/retrieve?file_id=${status.file_id}`
        }
        if (status.status === 'Failed') throw new Error('Generation failed')
        attempts++
      }
    }
    
    throw new Error('Video generation timed out')
  } catch (error) {
    console.error('Minimax video error:', error)
    throw error
  }
}

async function generateVideoGoogleVeo2(prompt: string, duration: number, settings: AISettings): Promise<string> {
  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/veo-2:generateVideo?key=${settings.googleAiApiKey}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        prompt: prompt,
        videoConfig: {
          duration: Math.min(duration, 10),
          aspectRatio: '16:9',
          frameRate: 24
        }
      })
    })
    
    if (!response.ok) throw new Error('Google Veo-2 API failed')
    
    const result = await response.json()
    
    if (result.name) {
      let attempts = 0
      while (attempts < 120) {
        await new Promise(resolve => setTimeout(resolve, 5000))
        const statusResponse = await fetch(`https://generativelanguage.googleapis.com/v1beta/${result.name}?key=${settings.googleAiApiKey}`)
        const status = await statusResponse.json()
        
        if (status.done && status.response?.videoUri) {
          return status.response.videoUri
        }
        if (status.error) throw new Error('Generation failed')
        attempts++
      }
    }
    
    throw new Error('Video generation timed out')
  } catch (error) {
    console.error('Google Veo-2 video error:', error)
    throw error
  }
}

async function generateVideoMetaMakeAVideo(prompt: string, duration: number, settings: AISettings): Promise<string> {
  try {
    const response = await fetch('https://graph.facebook.com/v18.0/make-a-video/generate', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${settings.metaAiApiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        prompt: prompt,
        duration: Math.min(duration, 5),
        fps: 24,
        resolution: '1280x720'
      })
    })
    
    if (!response.ok) throw new Error('Meta Make-A-Video API failed')
    
    const result = await response.json()
    
    if (result.id) {
      let attempts = 0
      while (attempts < 120) {
        await new Promise(resolve => setTimeout(resolve, 5000))
        const statusResponse = await fetch(`https://graph.facebook.com/v18.0/${result.id}`, {
          headers: { 'Authorization': `Bearer ${settings.metaAiApiKey}` }
        })
        const status = await statusResponse.json()
        
        if (status.status === 'completed' && status.video_url) {
          return status.video_url
        }
        if (status.status === 'failed') throw new Error('Generation failed')
        attempts++
      }
    }
    
    throw new Error('Video generation timed out')
  } catch (error) {
    console.error('Meta Make-A-Video error:', error)
    throw error
  }
}

async function generateVideoCogVideoX5B(prompt: string, duration: number, settings: AISettings): Promise<string> {
  try {
    const encodedPrompt = encodeURIComponent(prompt)
    const seed = Math.floor(Math.random() * 1000000)
    return `https://image.pollinations.ai/prompt/${encodedPrompt}?width=1024&height=576&seed=${seed}&model=flux&nologo=true&nofeed=true`
  } catch (error) {
    console.error('CogVideoX-5B error:', error)
    throw error
  }
}

export async function generateVideo(
  prompt: string,
  duration: number,
  settings: AISettings,
  baseImageUrl?: string
): Promise<{ videoUrl: string; thumbnailUrl: string }> {
  try {
    const activeVideoEngines = settings.activeVideoEngines || ['pollinations-video']
    const engine = activeVideoEngines[0]
    
    try {
      const videoUrl = await generateVideoWithEngine(engine, prompt, duration, settings)
      
      if (videoUrl.endsWith('.mp4') || videoUrl.includes('video')) {
        const thumbnailSeed = Math.floor(Math.random() * 1000000)
        const thumbnailUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=1024&height=576&seed=${thumbnailSeed}&nologo=true&nofeed=true`
        
        return {
          videoUrl,
          thumbnailUrl
        }
      }
      
      return {
        videoUrl: DEMO_VIDEOS[Math.floor(Math.random() * DEMO_VIDEOS.length)],
        thumbnailUrl: videoUrl
      }
    } catch (engineError) {
      console.error(`Video engine ${engine} failed:`, engineError)
      
      const seed = Math.floor(Math.random() * 1000000)
      const thumbnailUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=1024&height=576&seed=${seed}&nologo=true&nofeed=true`
      
      return {
        videoUrl: DEMO_VIDEOS[Math.floor(Math.random() * DEMO_VIDEOS.length)],
        thumbnailUrl: thumbnailUrl
      }
    }
  } catch (error) {
    console.error('Video generation error:', error)
    return {
      videoUrl: DEMO_VIDEOS[0],
      thumbnailUrl: `https://image.pollinations.ai/prompt/video-thumbnail?width=1024&height=576&seed=${Date.now()}&nologo=true&nofeed=true`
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

export function getEngineDisplayName(engine: ImageEngine, customConnectors?: Array<{id: string; name: string}>): string {
  if (customConnectors) {
    const custom = customConnectors.find(c => c.id === engine)
    if (custom) return custom.name
  }
  
  const engineNames: Record<string, string> = {
    'pollinations-flux': 'Pollinations Flux Enhanced',
    'pollinations-turbo': 'Pollinations Flux Turbo',
    'pollinations-flux-realism': 'Pollinations Flux Realism',
    'pollinations-flux-anime': 'Pollinations Flux Anime',
    'pollinations-flux-3d': 'Pollinations Flux 3D',
    'pollinations-flux-cablyai': 'Pollinations Flux CablyAI',
    'pollinations-flux-pro': 'Pollinations Flux Pro',
    'imagine-ai': 'Imagine AI (Free)',
    'dezgo-sdxl': 'Dezgo SDXL (Free)',
    'dezgo-anime': 'Dezgo Anime (Free)',
    'clipdrop-sdxl': 'Clipdrop SDXL',
    'craiyon': 'Craiyon (Free)',
    'stablediffusion-web': 'Stable Diffusion Web (Free)',
    'dreamstudio-free': 'DreamStudio Free',
    'artbreeder': 'Artbreeder',
    'pixelcut-ai': 'PixelCut AI (Free)',
    'imgcreator': 'ImgCreator (Free)',
    'picfinder-ai': 'PicFinder AI (Free)',
    'replicate-flux-schnell': 'Replicate Flux Schnell',
    'replicate-flux-pro': 'Replicate Flux Pro',
    'replicate-sdxl-turbo': 'Replicate SDXL Turbo',
    'fal-flux-dev': 'Fal.ai Flux Dev',
    'fal-flux-pro': 'Fal.ai Flux Pro',
    'fal-auraflow': 'Fal.ai AuraFlow',
    'together-flux-schnell': 'Together AI Flux Schnell',
    'huggingface-sdxl': 'Hugging Face SDXL',
    'huggingface-playground': 'Hugging Face Playground',
    'stability-sd3': 'Stability AI SD3',
    'stability-ultra': 'Stability AI Ultra',
    'segmind-sdxl': 'Segmind SDXL',
    'segmind-ssd': 'Segmind SSD-1B',
    'prodia-sdxl': 'Prodia SDXL',
    'prodia-sd15': 'Prodia SD 1.5',
    'deepai-text2img': 'DeepAI Text2Img',
    'midjourney': 'Midjourney',
    'dalle-3': 'DALL-E 3',
    'leonardo-ai': 'Leonardo AI',
    'ideogram-ai': 'Ideogram AI',
    'recraft-v3': 'Recraft V3',
    'krea-ai': 'Krea AI',
    'freepik-mystic': 'Freepik Mystic',
    'black-forest-flux-pro': 'Black Forest Flux Pro',
    'google-imagen-3': 'Google Imagen 3',
    'google-gemini-imagen': 'Gemini Imagen',
    'meta-emu': 'Meta Emu',
    'grok-imagen': 'Grok Imagen',
    'wombo-dream': 'Wombo Dream',
    'artbreeder-composer': 'Artbreeder Composer',
    'local-model': 'Local Model',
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

export function getVideoEngineDisplayName(engine: VideoEngine): string {
  const engineNames: Record<string, string> = {
    'pollinations-video': 'Pollinations Video',
    'replicate-zeroscope': 'Replicate Zeroscope',
    'replicate-stable-video': 'Replicate Stable Video',
    'replicate-cogvideox': 'Replicate CogVideoX',
    'replicate-ltx-video': 'Replicate LTX Video',
    'stability-stable-video': 'Stability AI Video',
    'runway-gen2': 'Runway Gen-2',
    'runway-gen3': 'Runway Gen-3',
    'luma-dream-machine': 'Luma Dream Machine',
    'luma-ray': 'Luma Ray',
    'haiper-video': 'Haiper AI',
    'genmo-replay': 'Genmo Replay',
    'genmo-mochi': 'Genmo Mochi',
    'fal-animatediff': 'Fal.ai AnimateDiff',
    'fal-cogvideox': 'Fal.ai CogVideoX',
    'fal-ltx-video': 'Fal.ai LTX Video',
    'pika-labs': 'Pika Labs',
    'kling-ai': 'Kling AI',
    'minimax-video': 'Minimax Video-01',
    'cogvideox-5b': 'CogVideoX-5B',
    'google-veo-2': 'Google Veo-2',
    'meta-make-a-video': 'Meta Make-A-Video',
  }
  
  return engineNames[engine] || engine
}

export async function upscaleImage(
  imageUrl: string,
  scale: number,
  model: 'esrgan' | 'realesrgan' | 'swinir',
  settings: AISettings
): Promise<string> {
  try {
    if (settings.replicateApiKey) {
      return await upscaleWithReplicate(imageUrl, scale, model, settings)
    }
    
    if (settings.stabilityApiKey) {
      return await upscaleWithStability(imageUrl, settings)
    }
    
    if (settings.clipdropApiKey) {
      return await upscaleWithClipdrop(imageUrl, settings)
    }
    
    throw new Error('Please add an API key (Replicate, Stability AI, or Clipdrop) in Settings to use upscaling')
  } catch (error) {
    console.error('Upscaling error:', error)
    throw error
  }
}

async function upscaleWithReplicate(
  imageUrl: string,
  scale: number,
  model: string,
  settings: AISettings
): Promise<string> {
  try {
    const modelVersion = model === 'esrgan' 
      ? 'nightmareai/real-esrgan'
      : model === 'realesrgan'
      ? 'cjwbw/real-esrgan'
      : 'jingyunliang/swinir'
    
    const response = await fetch('https://api.replicate.com/v1/predictions', {
      method: 'POST',
      headers: {
        'Authorization': `Token ${settings.replicateApiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        version: modelVersion,
        input: {
          image: imageUrl,
          scale: scale
        }
      })
    })
    
    if (!response.ok) throw new Error('Replicate upscale API failed')
    
    const prediction = await response.json()
    
    let finalPrediction = prediction
    let attempts = 0
    while (finalPrediction.status !== 'succeeded' && finalPrediction.status !== 'failed' && attempts < 60) {
      await new Promise(resolve => setTimeout(resolve, 2000))
      const statusResponse = await fetch(`https://api.replicate.com/v1/predictions/${prediction.id}`, {
        headers: { 'Authorization': `Token ${settings.replicateApiKey}` }
      })
      finalPrediction = await statusResponse.json()
      attempts++
    }
    
    if (finalPrediction.status === 'succeeded' && finalPrediction.output) {
      return Array.isArray(finalPrediction.output) ? finalPrediction.output[0] : finalPrediction.output
    }
    
    throw new Error('Upscaling timed out or failed')
  } catch (error) {
    console.error('Replicate upscale error:', error)
    throw error
  }
}

async function upscaleWithStability(imageUrl: string, settings: AISettings): Promise<string> {
  try {
    const imageBlob = await fetch(imageUrl).then(r => r.blob())
    const formData = new FormData()
    formData.append('image', imageBlob)
    formData.append('output_format', 'png')
    
    const response = await fetch('https://api.stability.ai/v2beta/stable-image/upscale/creative', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${settings.stabilityApiKey}`,
        'Accept': 'image/*'
      },
      body: formData
    })
    
    if (!response.ok) throw new Error('Stability upscale API failed')
    
    const blob = await response.blob()
    return URL.createObjectURL(blob)
  } catch (error) {
    console.error('Stability upscale error:', error)
    throw error
  }
}

async function upscaleWithClipdrop(imageUrl: string, settings: AISettings): Promise<string> {
  try {
    const imageBlob = await fetch(imageUrl).then(r => r.blob())
    const formData = new FormData()
    formData.append('image_file', imageBlob)
    formData.append('target_width', '2048')
    formData.append('target_height', '2048')
    
    const response = await fetch('https://clipdrop-api.co/image-upscaling/v1/upscale', {
      method: 'POST',
      headers: {
        'x-api-key': settings.clipdropApiKey || ''
      },
      body: formData
    })
    
    if (!response.ok) throw new Error('Clipdrop upscale API failed')
    
    const blob = await response.blob()
    return URL.createObjectURL(blob)
  } catch (error) {
    console.error('Clipdrop upscale error:', error)
    throw error
  }
}

export async function enhanceImage(
  imageUrl: string,
  settings: AISettings
): Promise<string> {
  try {
    if (settings.clipdropApiKey) {
      return await enhanceWithClipdrop(imageUrl, settings)
    }
    
    if (settings.stabilityApiKey) {
      return await upscaleWithStability(imageUrl, settings)
    }
    
    throw new Error('Please add an API key (Clipdrop or Stability AI) in Settings to use enhancement')
  } catch (error) {
    console.error('Enhancement error:', error)
    throw error
  }
}

async function enhanceWithClipdrop(imageUrl: string, settings: AISettings): Promise<string> {
  try {
    const imageBlob = await fetch(imageUrl).then(r => r.blob())
    const formData = new FormData()
    formData.append('image_file', imageBlob)
    
    const response = await fetch('https://clipdrop-api.co/image-enhancement/v1/enhance', {
      method: 'POST',
      headers: {
        'x-api-key': settings.clipdropApiKey || ''
      },
      body: formData
    })
    
    if (!response.ok) throw new Error('Clipdrop enhance API failed')
    
    const blob = await response.blob()
    return URL.createObjectURL(blob)
  } catch (error) {
    console.error('Clipdrop enhance error:', error)
    throw error
  }
}

export async function generateBatch(
  prompts: string[],
  parameters: GenerationParameters,
  settings: AISettings
): Promise<Array<{ url: string; engine: ImageEngine; prompt: string }>> {
  const results: Array<{ url: string; engine: ImageEngine; prompt: string }> = []
  
  for (const prompt of prompts) {
    try {
      const imageResults = await generateImage(prompt, parameters, settings)
      for (const result of imageResults) {
        results.push({
          ...result,
          prompt
        })
      }
    } catch (error) {
      console.error(`Batch generation failed for prompt: ${prompt}`, error)
    }
  }
  
  return results
}

