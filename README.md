# AI Creative Studio

A powerful web-based creative studio for AI-powered image and video generation with consistent character creation capabilities for digital storytelling.

## 🎨 Features

- **Character Library**: Create, manage, and reuse consistent characters across generations
- **Image Generation**: Generate images using FLUX and Stable Diffusion models
- **Video Generation**: Create short video clips using Stable Video Diffusion
- **Image-to-Image**: Transform existing images with AI
- **Dark Theme**: Professional dark interface optimized for creative work
- **Persistent Storage**: All characters, images, and videos are saved locally

## 🚀 Getting Started

### Required: API Key Configuration

This application uses real AI models and **requires at least one API key** to function. Without an API key, generation will fail.

#### Option 1: Replicate (Recommended)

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
- Stable Video Diffusion

#### Option 2: Hugging Face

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

#### Option 3: Segmind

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

## 📋 How to Use

### 1. Create a Character (Optional)

- Click **"New Character"** in the sidebar
- Upload a reference image or describe your character
- Add a name and description
- Save to your library
- Click the character to select it (click again to deselect)

### 2. Generate Images

- Select a character (optional)
- Switch to **Image** mode
- Enter your prompt describing the scene
- Optionally attach a source image for image-to-image transformation
- Adjust parameters (steps, guidance scale, etc.)
- Click **Generate**
- Wait for the generation to complete (10-60 seconds depending on model)

### 3. Generate Videos

- Switch to **Video** mode
- Enter your motion description
- Adjust duration slider (2-10 seconds)
- Optionally select a base image
- Click **Generate**
- Wait for video generation (can take 1-3 minutes)

## 🔧 Model Selection

In **Settings**, you can choose between different AI models:

### Image Models

- **FLUX Schnell (Fast)**: Quick 4-step generation, great for iteration
- **FLUX Pro (High Quality)**: Best quality, slower generation
- **Stable Diffusion XL**: Balanced speed and quality
- **FLUX Dev (Development)**: Creative and experimental results

### Video Models

- **Stable Video Diffusion**: Converts images to short videos with motion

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

- **API Keys Required**: You must add at least one API key for generation to work
- **Generation Time**: Images take 10-60 seconds, videos take 1-3 minutes
- **Rate Limits**: Free tiers have usage limits - check your provider's documentation
- **Video Length**: Videos are limited to 2-10 seconds
- **Internet Required**: All generation happens via API calls

## 🐛 Troubleshooting

### "No API key configured" Error

→ Add an API key in Settings (see Getting Started above)

### Generation Fails / Timeout

→ Check your API key is valid  
→ Ensure you have credits/quota remaining with your provider  
→ Try a different model (FLUX Schnell is fastest)

### "Rate limit exceeded"

→ You've hit your API provider's rate limit  
→ Wait a few minutes and try again  
→ Consider upgrading your plan for higher limits

### Prompts Not Being Followed

→ Increase guidance scale (try 10-15)  
→ Be more specific in your prompt  
→ Try a different model  
→ Reduce negative prompt complexity

## 📦 Technical Stack

- React + TypeScript
- Vite
- Tailwind CSS
- shadcn/ui components
- Spark KV (persistent storage)
- Replicate / Hugging Face / Segmind APIs

## 🔒 Privacy & Security

- API keys are stored locally in your browser (never sent to any server except the API provider)
- All generations and characters are stored locally
- No data is shared with third parties
- Clear your browser data to remove all stored content

## 📄 License

This project is part of the GitHub Spark platform.
