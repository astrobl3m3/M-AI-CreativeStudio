# New AI Engine Integrations

This document outlines the newly integrated AI engines for image and video generation, including support for **Google AI (Imagen 3, Gemini Imagen, Veo-2)**, **Meta AI (Emu, Make-A-Video)**, and **Grok (vision models)**.

## 🆕 NEW Image Generation Engines

### Frontier AI Models (Newly Added)

#### 1. **Google Imagen 3** (`google-imagen-3`)
- **Provider**: Google AI (Generative Language API)
- **API Key Required**: Yes - `googleAiApiKey`
- **Model**: Imagen 3.0
- **Quality**: State-of-the-art photorealistic image generation
- **Configuration**: Add Google AI API key in Settings → API Keys → Google AI
- **Endpoint**: `https://generativelanguage.googleapis.com/v1beta/models/imagen-3.0-generate-001:predict`

#### 2. **Gemini Imagen** (`google-gemini-imagen`)
- **Provider**: Google Gemini (Generative Language API)
- **API Key Required**: Yes - `geminiApiKey`
- **Model**: Gemini Pro Vision with image generation
- **Quality**: High-quality multimodal generation
- **Configuration**: Add Gemini API key in Settings → API Keys → Gemini
- **Endpoint**: `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro-vision:generateContent`

#### 3. **Meta Emu** (`meta-emu`)
- **Provider**: Meta AI (Facebook Graph API)
- **API Key Required**: Yes - `metaAiApiKey`
- **Model**: Emu image generation model
- **Quality**: Meta's advanced image synthesis
- **Configuration**: Add Meta AI API key in Settings → API Keys → Meta AI
- **Endpoint**: `https://graph.facebook.com/v18.0/emu/generate`
- **Note**: Can also be accessed via Replicate for easier integration

#### 4. **Grok Imagen** (`grok-imagen`)
- **Provider**: X.AI (Grok API)
- **API Key Required**: Yes - `grokApiKey`
- **Model**: Grok Vision Beta
- **Quality**: High-quality vision and generation capabilities
- **Configuration**: Add Grok API key in Settings → API Keys → Grok
- **Endpoint**: `https://api.x.ai/v1/images/generations`

#### 5. **Wombo Dream** (`wombo-dream`)
- **Provider**: Wombo AI
- **API Key Required**: Yes - `womboApiKey`
- **Model**: Wombo Dream
- **Quality**: Artistic style generation with free tier
- **Configuration**: Add Wombo API key in Settings → API Keys → Wombo
- **Endpoint**: `https://api.wombo.ai/v1/dream`
- **Note**: Free tier available at wombo.ai

#### 6. **Artbreeder Composer** (`artbreeder-composer`)
- **Provider**: Artbreeder
- **API Key Required**: No (may require authentication in future)
- **Model**: Artbreeder Composer
- **Quality**: Collaborative creative generation
- **Configuration**: Works without API key currently
- **Endpoint**: `https://api.artbreeder.com/compose`

## 🆕 NEW Video Generation Engines

### Frontier Video Models (Newly Added)

#### 1. **Google Veo-2** (`google-veo-2`)
- **Provider**: Google AI (Generative Language API)
- **API Key Required**: Yes - `googleAiApiKey`
- **Model**: Veo-2
- **Quality**: State-of-the-art video generation with high realism
- **Duration**: Up to 10 seconds
- **Configuration**: Add Google AI API key in Settings → API Keys → Google AI
- **Endpoint**: `https://generativelanguage.googleapis.com/v1beta/models/veo-2:generateVideo`
- **Features**: 16:9 aspect ratio, 24 FPS, cinematic quality

#### 2. **Meta Make-A-Video** (`meta-make-a-video`)
- **Provider**: Meta AI (Facebook Graph API)
- **API Key Required**: Yes - `metaAiApiKey`
- **Model**: Make-A-Video
- **Quality**: High-quality text-to-video synthesis
- **Duration**: Up to 5 seconds
- **Configuration**: Add Meta AI API key in Settings → API Keys → Meta AI
- **Endpoint**: `https://graph.facebook.com/v18.0/make-a-video/generate`
- **Features**: 1280x720 resolution, 24 FPS

#### 3. **CogVideoX-5B** (`cogvideox-5b`)
- **Provider**: Open source model
- **API Key Required**: No
- **Model**: CogVideoX 5B parameter model
- **Quality**: High-quality open source video generation
- **Duration**: Configurable
- **Configuration**: Available without API key
- **Note**: Currently uses Pollinations as fallback

## 🔑 API Key Configuration

### How to Add API Keys

1. **Open Settings**: Click the Settings (gear) icon in the top toolbar
2. **Navigate to API Keys**: Select the "API Keys" tab
3. **Add Keys for New Providers**:
   - **Google AI**: For Imagen 3, Gemini Imagen, and Veo-2
   - **Meta AI**: For Emu and Make-A-Video
   - **Grok**: For Grok Imagen
   - **Wombo**: For Wombo Dream (free tier available)

### API Key Sources

- **Google AI API Key**: Get from [Google AI Studio](https://makersuite.google.com/app/apikey)
- **Gemini API Key**: Get from [Google AI Studio](https://makersuite.google.com/app/apikey)
- **Meta AI API Key**: Get from [Meta for Developers](https://developers.facebook.com/)
- **Grok API Key**: Get from [X.AI](https://x.ai/) (requires Grok subscription)
- **Wombo API Key**: Get from [Wombo.ai](https://wombo.ai/) (free tier available)

## 📊 Complete Engine Count

### Image Generation Engines: **51+ Total**
- **Premium & Frontier**: 14 engines
  - Midjourney, DALL-E 3, Leonardo AI, Ideogram AI V2
  - Recraft V3, Krea AI, Freepik Mystic, Black Forest Flux Pro 1.1
  - **Google Imagen 3** ✨NEW
  - **Gemini Imagen** ✨NEW
  - **Meta Emu** ✨NEW
  - **Grok Imagen** ✨NEW
  - **Wombo Dream** ✨NEW
  - **Artbreeder Composer** ✨NEW

- **Free/Open Source**: 37+ engines
  - Pollinations variants (7 models)
  - Replicate, Fal.ai, Together AI
  - Stability AI, Hugging Face, Segmind
  - Imagine AI, Dezgo, Craiyon
  - PicFinder AI, PixelCut AI, ImgCreator
  - And many more...

### Video Generation Engines: **22+ Total**
- **Advanced Engines**: 11 engines
  - Kling AI, Minimax Video-01, Runway Gen-3
  - Luma Ray, CogVideoX, LTX Video
  - Genmo Mochi
  - **Google Veo-2** ✨NEW
  - **Meta Make-A-Video** ✨NEW
  - **CogVideoX-5B** ✨NEW

- **Established Engines**: 11+ engines
  - Replicate (Zeroscope, Stable Video, CogVideoX, LTX)
  - Stability AI Video, Runway Gen-2
  - Luma Dream Machine, Haiper AI
  - Genmo Replay, Fal.ai variants
  - Pika Labs, Pollinations Video

## 🎯 Integration Benefits

### Google AI Integration
- **Imagen 3**: Industry-leading photorealism and prompt adherence
- **Gemini Imagen**: Multimodal capabilities with advanced reasoning
- **Veo-2**: Cinematic video quality with extended duration support

### Meta AI Integration
- **Emu**: High-quality image synthesis from Meta's research
- **Make-A-Video**: State-of-the-art text-to-video with realistic motion

### Grok Integration
- **Vision Models**: Advanced understanding and generation capabilities
- **X.AI Platform**: Access to cutting-edge AI from X.AI

### Additional Engines
- **Wombo Dream**: Accessible AI art with free tier
- **Artbreeder Composer**: Collaborative and iterative creation

## 🚀 Usage Instructions

### Generating Images with New Engines

1. **Select Engines**: Open the engine selector in the Generation Panel
2. **Choose Frontier Models**: Select from Google Imagen 3, Meta Emu, Grok Imagen, etc.
3. **Configure API Keys**: Ensure API keys are set in Settings for premium engines
4. **Generate**: Click Generate - all selected engines run in parallel
5. **Compare Results**: View side-by-side comparisons in the gallery

### Generating Videos with New Engines

1. **Switch to Video Mode**: Click the Video tab in Generation Panel
2. **Select Video Engine**: Choose Google Veo-2 or Meta Make-A-Video
3. **Configure API Keys**: Ensure Google AI or Meta AI keys are set
4. **Set Duration**: Choose 2-10 seconds
5. **Generate**: Create high-quality videos

## 🔧 Technical Details

### Implementation
- All new engines integrated in `/src/lib/ai-service.ts`
- Type definitions updated in `/src/lib/types.ts`
- API keys stored securely in `AISettings`
- Engine display names mapped in helper functions

### Error Handling
- Graceful fallbacks for missing API keys
- Informative placeholder images with setup instructions
- Individual engine failure isolation (other engines continue)
- Cache-busting for rate limit management

### Performance
- Parallel execution of all selected engines
- Async/await for efficient API calls
- Progress tracking for long-running generations
- Timeout management for unresponsive APIs

## 📝 Notes

- **API Costs**: Premium engines (Google, Meta, Grok) may incur costs based on usage
- **Rate Limits**: Each provider has different rate limits and quotas
- **Quality**: Frontier models typically produce higher quality but take longer
- **Availability**: Some APIs may require waitlist access or specific permissions
- **Free Alternatives**: 37+ free engines available for cost-effective generation

## 🔮 Future Enhancements

- Model performance tracking dashboard
- Engine comparison metrics
- Automatic model selection based on prompt
- Batch generation with model routing
- Cost estimation and budgeting tools
