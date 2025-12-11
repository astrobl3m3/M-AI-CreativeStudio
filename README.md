# AI Creative Studio

A powerful web-based creative studio for AI-powered image, video, music, and speech generation with consistent character creation capabilities for digital storytelling.

## 🎨 Features

- **Character Library**: Create, manage, and reuse consistent characters across generations
- **Multi-Engine Image Generation**: Generate images using 21+ AI engines including **DALL-E 3**, Midjourney, Leonardo AI, Pollinations Flux, Stable Diffusion, and more
- **Video Generation**: Create short video clips using Veo 2/3 and Stable Video Diffusion
- **Music Generation**: Generate background music with Lyria
- **Speech Synthesis**: Convert text to speech with Chirp 3 HD and Gemini TTS
- **Image Animation**: Animate static images with Grok Animation
- **Image-to-Image**: Transform existing images with AI
- **Premium Engine Support**: Full integration with OpenAI DALL-E 3, Midjourney, and Leonardo AI
- **Dark Theme**: Professional dark interface optimized for creative work
- **Persistent Storage**: All characters, images, videos, music, and speech are saved locally

## 🚀 Getting Started

### API Key Configuration

This application supports both **free and premium AI engines**. Free engines work without API keys, while premium engines (DALL-E 3, Midjourney, Leonardo AI) require API keys for advanced features.

#### ⭐ Premium Option: DALL-E 3 by OpenAI (Recommended for Best Quality)

**DALL-E 3** is OpenAI's most advanced image generation model, offering exceptional quality and prompt adherence.

**Quick Setup:**
1. Visit [OpenAI Platform](https://platform.openai.com/api-keys)
2. Sign up and configure billing (pay-as-you-go)
3. Create a new API key → Copy it (starts with `sk-proj-` or `sk-`)
4. In the app: **Settings** → **API Keys** → **Premium Engines** → **DALL-E 3 (OpenAI)**
5. Paste your key → Click **Test** → **Save Settings**
6. Enable **DALL-E 3** in the engine selector dropdown
7. Generate stunning images!

**Cost**: ~$0.04 per image (1024x1024 standard quality)

📖 **[Complete DALL-E 3 Setup Guide →](./DALLE3_SETUP.md)**

---

#### Free Option 1: Pollinations (No API Key Required)

Multiple free Pollinations Flux engines are enabled by default:
- Pollinations Flux Enhanced
- Pollinations Flux Turbo
- Pollinations Flux Realism
- Pollinations Flux Anime, 3D, and more

Simply select engines and start generating!

#### Free Option 2: Replicate

1. Visit [replicate.com](https://replicate.com)
2. Sign up for an account (free tier available)
3. Go to [Account → API Tokens](https://replicate.com/account/api-tokens)
4. Create a new token
5. Copy the token (starts with `r8_`)
6. In the app, click **Settings** → paste your key in **Replicate API Key**

**Models available with Replicate:**
- FLUX Schnell (fast, 4-step generation)
- FLUX Pro (highest quality)
- FLUX Dev (creative/experimental)
- Stable Diffusion XL
- Stable Video Diffusion (for video generation)

#### Free Option 3: Hugging Face

1. Visit [huggingface.co](https://huggingface.co)
2. Sign up for an account
3. Go to [Settings → Access Tokens](https://huggingface.co/settings/tokens)
4. Create a new token with "read" permissions
5. Copy the token (starts with `hf_`)
6. In the app, click **Settings** → paste your key in **Hugging Face API Key**

**Models available with Hugging Face:**
- FLUX.1-schnell
- FLUX.1-dev
- Stable Diffusion XL
- Playground v2.5

#### Additional Premium Engines

##### Midjourney
1. Get API key from [MidjourneyAPI.io](https://www.midjourneyapi.io/)
2. In Settings → API Keys → Premium Engines → Midjourney
3. Enable in engine selector

##### Leonardo AI
1. Get API key from [Leonardo AI Settings](https://app.leonardo.ai/settings)
2. In Settings → API Keys → Premium Engines → Leonardo AI
3. Enable in engine selector

#### Free API Services

##### Stability AI
1. Get free API key from [Stability AI Platform](https://platform.stability.ai/account/keys)
2. In Settings → API Keys → Stability AI
3. Enable Stability SD3 engine

##### Segmind

1. Visit [segmind.com](https://www.segmind.com)
2. Sign up for an account
3. Go to [API Keys](https://www.segmind.com/api-keys)
4. Create a new key
5. Copy the key (starts with `SG_`)
6. In the app, click **Settings** → paste your key in **Segmind API Key**

**Models available with Segmind:**
- flux-schnell (fastest)
- flux-pro
- flux-dev
- sdxl1.0-txt2img

## 🎯 Multi-Engine Comparison

One of AI Creative Studio's most powerful features is **simultaneous multi-engine generation**:

1. Open the **engine selector** dropdown in the generation panel
2. Select multiple engines (e.g., DALL-E 3 + Pollinations Flux + Stability SD3)
3. Click **Generate**
4. Compare results side-by-side!

Each engine generates an image with the same prompt, allowing you to:
- Compare quality differences
- Find the best engine for your style
- Get multiple variations in one click
- See which engine suits your project best

**Pro Tip**: Combine free and premium engines to balance cost and quality!

---

## 📋 How to Use

### 1. Create a Character (Optional)

- Click **"New Character"** in the sidebar
- Upload a reference image or describe your character
- Add a name and description
- Save to your library
- Click the character to select it (click again to deselect)

### 2. Select AI Engines

- Click the **engine selector** dropdown (shows "X Engines Selected")
- Choose from:
  - **Premium Engines** (marked with ✨): DALL-E 3, Midjourney, Leonardo AI
  - **Free Engines**: 18+ options including Pollinations, Hugging Face, Stability AI
  - **Custom Connectors**: Your own API endpoints
- Select one or multiple engines for comparison
- Close dropdown

### 3. Generate Images

- Select a character (optional)
- Switch to **Image** mode
- Enter your prompt describing the scene
- Optionally attach a source image for image-to-image transformation
- Adjust advanced parameters (optional)
- Click **Generate**
- Wait for generation (10-30 seconds per engine)
- View results with engine badges in gallery

### 4. Generate Videos

- Switch to **Video** mode
- Enter your motion description
- Adjust duration slider (2-10 seconds)
- Optionally select a base image
- Click **Generate**
- Wait for video generation (can take 1-3 minutes)

### 5. Generate Music

- Switch to **Music** mode
- Describe your desired music
- Select mood, genre, tempo, and duration
- Click **Generate**
- Preview and download audio

### 6. Generate Speech

- Switch to **Speech** mode
- Enter text to speak
- Select voice style, language, speed, and pitch
- Click **Generate**
- Preview and download audio

### 7. Animate Images

- Switch to **Animation** mode
- Upload a static image
- Describe desired motion
- Select animation style and camera motion
- Click **Animate**
- Preview animated video

---

## 🔧 Available AI Engines

### Premium Image Engines (Require API Keys)

- **DALL-E 3** ⭐: OpenAI's most advanced model, exceptional quality
- **Midjourney**: Artistic, aesthetic image generation
- **Leonardo AI**: Game assets, character design, consistent style

### Free Image Engines (No API Key Required)

**Pollinations Flux Variants** (7 models):
- Flux Enhanced, Turbo, Realism, Anime, 3D, CablyAI, Pro

**API-Based Free Engines** (with optional API keys):
- Replicate Flux Schnell
- Fal.ai Flux Dev
- Together AI Flux Schnell
- Hugging Face SDXL & Playground
- Stability AI SD3
- Segmind SDXL & SSD-1B
- Prodia SDXL & SD 1.5
- DeepAI Text2Img

### Video Models

- **Veo 2**: High-quality video generation
- **Veo 3**: Next-gen video (Beta)
- **Stable Video Diffusion**: Converts images to videos

### Audio Models

- **Lyria**: Music generation
- **Chirp 3 HD**: High-quality speech synthesis
- **Gemini TTS**: Natural text-to-speech

### Animation

- **Grok Animation**: Animate static images with camera motion

## 💡 Tips for Best Results

### Prompts

- Be specific and descriptive
- Include lighting, mood, and style details
- For characters: mention distinctive features from their reference
- Example: "Sarah standing in a futuristic city at sunset, dramatic lighting, cinematic"

### Parameters

- **Steps**: More steps = better quality but slower (try 4-8 for fast, 20-30 for quality)
- **Guidance Scale**: How closely to follow your prompt (7-12 is usually good)
- **Negative Prompt**: What to avoid (e.g., "blurry, low quality, distorted")
- **Seed**: Use the same seed for consistent results

### Image-to-Image

- Use **Strength** to control how much the AI changes the source image
- Lower strength (0.3-0.5): Minor modifications, preserves original
- Higher strength (0.7-0.9): Major transformation, uses original as inspiration

## 🎯 Current Limitations

- **Premium Engines**: DALL-E 3, Midjourney, and Leonardo AI require API keys and have per-image costs
- **Free Engines**: Work without API keys but may have rate limits
- **Generation Time**: Images take 10-60 seconds per engine, videos take 1-3 minutes
- **Rate Limits**: Each provider has different usage limits - check their documentation
- **Video Length**: Videos are limited to 2-10 seconds
- **Internet Required**: All generation happens via API calls
- **Costs**: Premium engines charge per generation (see provider pricing)

## 🐛 Troubleshooting

### DALL-E 3 Issues

**"Add OpenAI API key in Settings" placeholder**
→ Go to Settings → API Keys → DALL-E 3 (OpenAI) → Add your key  
→ Click Test to validate → Save Settings

**"OpenAI API key validation failed"**
→ Verify key format (starts with `sk-proj-` or `sk-`)  
→ Check billing is configured at [OpenAI Platform](https://platform.openai.com/account/billing)  
→ Ensure you have credits available

📖 **[Complete DALL-E 3 Troubleshooting Guide →](./DALLE3_SETUP.md#troubleshooting)**

### General Issues

**Generation Fails / Timeout**
→ Check your API key is valid  
→ Ensure you have credits/quota remaining with your provider  
→ Try a different engine  
→ Use free engines like Pollinations (no API key required)

**"Rate limit exceeded" or "Queue full for IP"**
→ Click **"Clear Queue & Cache"** button in engine selector  
→ Wait a few minutes and try again  
→ Try a different engine  
→ Consider using premium engines with API keys

**Prompts Not Being Followed**
→ Try DALL-E 3 for best prompt adherence  
→ Be more specific in your prompt  
→ Try a different engine  
→ Compare results across multiple engines

**Placeholder Images Instead of Real Content**
→ Some engines require API keys (check Settings → API Keys)  
→ Free engines like Pollinations work without keys  
→ Premium engines (DALL-E 3, Midjourney, Leonardo) require API keys

## 📖 Documentation

- **[DALL-E 3 Setup Guide](./DALLE3_SETUP.md)**: Complete guide for configuring OpenAI DALL-E 3
- **[PRD.md](./PRD.md)**: Full product requirements and feature documentation
- **[FIXES.md](./FIXES.md)**: Change log and bug fixes

## 📦 Technical Stack

- React + TypeScript
- Vite
- Tailwind CSS
- shadcn/ui components
- Spark KV (persistent storage)
- 21+ AI API integrations (OpenAI, Pollinations, Replicate, Hugging Face, Stability AI, and more)

## 🔒 Privacy & Security

- API keys are stored locally in your browser (never sent to any server except the API provider)
- All generations and characters are stored locally
- No data is shared with third parties
- Clear your browser data to remove all stored content

## 📄 License

This project is part of the GitHub Spark platform.
