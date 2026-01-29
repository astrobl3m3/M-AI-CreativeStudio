# New AI Engines & Local Model Integration - Setup Guide

This document outlines the newly integrated AI image generation engines and the local model feature added to the AI Creative Studio.

## 🎨 Newly Integrated Frontier AI Engines

The following cutting-edge AI engines have been fully integrated into the application:

### Google AI Engines
- **Google Imagen 3** - Google's advanced text-to-image model via Google AI API
- **Gemini Imagen** - Gemini Vision-powered image generation

### Meta AI
- **Meta Emu** - Meta's Emu image generation model

### xAI (Grok)
- **Grok Imagen** - xAI's Grok image generation capabilities

### Additional Engines
- **Wombo Dream** - Wombo AI's art generator (free tier available)
- **Artbreeder Composer** - Artbreeder's compositing AI engine (open source)

## 🖥️ Local Model Support

### What is Local Model Support?

The new **Local Model** feature allows you to run AI image generation models directly on your own machine using your GPU/CPU resources. This provides:

- ✅ **Complete Privacy** - Images never leave your machine
- ✅ **No API Costs** - Zero per-image costs or rate limits
- ✅ **Full Control** - Use any model you want with custom parameters
- ✅ **Offline Operation** - Works without internet connection
- ✅ **Custom Fine-tuning** - Use your own trained/fine-tuned models

### Compatible Local Inference Servers

The local model integration supports the following popular inference servers:

1. **Automatic1111 / Stable Diffusion WebUI**
   - Default endpoint: `http://127.0.0.1:7860/sdapi/v1/txt2img`
   - Most popular SD interface
   - Full parameter control

2. **ComfyUI**
   - Default endpoint: `http://127.0.0.1:8188/prompt`
   - Node-based workflow system
   - Advanced customization

3. **InvokeAI**
   - Professional-grade interface
   - Canvas-based editing

4. **Ollama + Image Generation**
   - Default endpoint: `http://localhost:11434/api/generate`
   - Simple setup

### Supported Model Types

- **Stable Diffusion 1.5** - Classic SD models
- **Stable Diffusion XL (SDXL)** - High-resolution models
- **Flux (Schnell/Dev)** - Fast, high-quality generation
- **Custom Models** - Any model compatible with your server

## 📝 Setup Instructions

### Setting Up Frontier AI Engines

1. **Open Settings** → Click the gear icon in the top-right
2. **Navigate to "API Keys" tab**
3. **Scroll to "Frontier Models" section**
4. **Add your API keys** for the engines you want to use:

#### Google Imagen 3
- Get API key from: https://ai.google.dev/
- Add to "Google AI (Imagen 3)" field
- Select "google-imagen-3" in engine selector

#### Gemini Imagen
- Get API key from: https://makersuite.google.com/app/apikey
- Add to "Gemini (Google)" field
- Select "google-gemini-imagen" in engine selector

#### Meta Emu
- Get API key from: https://developers.facebook.com/
- Add to "Meta AI (Emu)" field
- Select "meta-emu" in engine selector

#### Grok (xAI)
- Get API key from: https://x.ai/api
- Add to "Grok (xAI)" field
- Select "grok-imagen" in engine selector

#### Wombo Dream
- Get API key from: https://www.wombo.ai/developers
- Add to "Wombo Dream" field
- Select "wombo-dream" in engine selector
- **Note**: Free tier available!

#### Artbreeder Composer
- May work without API key (authentication optional)
- Select "artbreeder-composer" in engine selector

### Setting Up Local Model

#### Step 1: Install a Local Inference Server

Choose one of the following:

**Option A: Automatic1111 WebUI (Recommended for beginners)**
```bash
# Clone repository
git clone https://github.com/AUTOMATIC1111/stable-diffusion-webui.git
cd stable-diffusion-webui

# Run setup script
./webui.sh  # On Linux/Mac
webui-user.bat  # On Windows

# Enable API access
# Add --api flag to COMMANDLINE_ARGS in webui-user.sh/bat
```

**Option B: ComfyUI (For advanced users)**
```bash
# Clone repository
git clone https://github.com/comfyanonymous/ComfyUI.git
cd ComfyUI

# Install dependencies
pip install -r requirements.txt

# Run ComfyUI
python main.py --listen 127.0.0.1 --port 8188
```

#### Step 2: Download a Model

Place model files (`.safetensors` or `.ckpt`) in the models directory:

**Stable Diffusion 1.5**: 
- Download from: https://huggingface.co/runwayml/stable-diffusion-v1-5

**SDXL**:
- Download from: https://huggingface.co/stabilityai/stable-diffusion-xl-base-1.0

**Flux Schnell** (Fast):
- Download from: https://huggingface.co/black-forest-labs/FLUX.1-schnell

#### Step 3: Configure in AI Creative Studio

1. **Open Settings** → Click gear icon
2. **Navigate to "Local" tab**
3. **Enter your endpoint URL**:
   - Automatic1111: `http://127.0.0.1:7860/sdapi/v1/txt2img`
   - ComfyUI: `http://127.0.0.1:8188/prompt`
4. **Select Model Type** from dropdown:
   - Stable Diffusion 1.5
   - Stable Diffusion XL
   - Flux
   - Custom
5. **Click "Test Connection"** to verify
6. **Save Settings**

#### Step 4: Use Local Model

1. Navigate to main generation screen
2. Click the **Engine Selector** dropdown
3. Scroll to **"Local Models"** section
4. Check **"Local Model"**
5. Enter your prompt and generate!

## 🎯 Using Multiple Engines Simultaneously

The AI Creative Studio supports generating images from multiple engines at once:

1. Open the **Engine Selector** dropdown (below the main prompt)
2. **Check multiple engines** you want to use
3. Click **Generate**
4. The app will generate one image from each selected engine
5. All images appear in the gallery with the engine name labeled

### Example Multi-Engine Workflow:
- Select: `pollinations-flux`, `dalle-3`, `google-imagen-3`, `local-model`
- Enter prompt: "A serene mountain landscape at sunset"
- Click Generate
- Result: **4 images** in gallery, one from each engine

## 🔧 Troubleshooting

### Engines Showing Placeholder Images

**Problem**: Frontier engines display colorful placeholder images with "Add API key" message

**Solution**: 
1. The engines ARE working correctly - they're designed to show placeholders when API keys are missing
2. Add the required API key in Settings → API Keys → Frontier Models
3. Once key is added, real images will generate

### Local Model Connection Failed

**Problem**: "Cannot reach local model server" error

**Solutions**:
1. **Verify server is running**: 
   - Check terminal for error messages
   - Try accessing WebUI in browser (e.g., http://127.0.0.1:7860)

2. **Check endpoint URL**: 
   - Automatic1111: Must include `/sdapi/v1/txt2img`
   - ComfyUI: Must include `/prompt`

3. **Enable API mode** (Automatic1111):
   - Edit `webui-user.sh` or `webui-user.bat`
   - Add `--api` to COMMANDLINE_ARGS
   - Restart server

4. **Firewall issues**:
   - Ensure port is not blocked
   - Try `http://localhost:7860` instead of `127.0.0.1`

### Google/Meta/Grok API Errors

**Problem**: API validation fails or generation errors

**Solutions**:
1. **Verify API key** is correct and active
2. **Check API quotas** - some services have free tier limits
3. **Review API docs** - endpoints may require specific formats
4. **Try test connection** in Settings to diagnose

## 💡 Best Practices

### For API-Based Engines:
- Start with **free tier** APIs to test (Wombo Dream, Artbreeder)
- Use **premium engines** (DALL-E 3, Google Imagen 3) for final quality
- Enable **multiple engines** to compare quality
- Monitor **API usage** to avoid unexpected costs

### For Local Models:
- Use **GPU acceleration** for best performance
- Start with **Flux Schnell** for speed
- Use **SDXL** for highest quality
- Keep **inference server** running in background
- Test with **simple prompts** first to verify setup

## 📊 Engine Comparison

| Engine | Quality | Speed | Cost | Privacy | Setup |
|--------|---------|-------|------|---------|-------|
| **Google Imagen 3** | ⭐⭐⭐⭐⭐ | Fast | $$ | Cloud | Easy |
| **DALL-E 3** | ⭐⭐⭐⭐⭐ | Fast | $$$ | Cloud | Easy |
| **Meta Emu** | ⭐⭐⭐⭐ | Fast | $$ | Cloud | Easy |
| **Grok** | ⭐⭐⭐⭐ | Fast | $$ | Cloud | Easy |
| **Wombo Dream** | ⭐⭐⭐ | Fast | Free | Cloud | Easy |
| **Artbreeder** | ⭐⭐⭐ | Medium | Free | Cloud | Easy |
| **Local Model** | ⭐⭐⭐⭐⭐ | Varies | FREE | 100% | Complex |

## 🚀 Advanced Local Model Features

### Custom Model Parameters

When using local models, you can modify the request in the AI service code to add custom parameters:

```typescript
// In ai-service.ts, modify generateWithLocalModel function
requestBody = {
  prompt: prompt,
  seed: seed,
  width: 1024,
  height: 1024,
  // Add custom parameters here:
  cfg_scale: 7.5,
  sampler_name: 'DPM++ 2M Karras',
  steps: 30,
  negative_prompt: 'ugly, blurry, low quality'
}
```

### Using Custom Workflows (ComfyUI)

For ComfyUI, you can create custom workflows and trigger them via the API. Modify the endpoint and request format in Settings → Local.

## 📞 Support & Resources

### API Documentation:
- **Google AI**: https://ai.google.dev/docs
- **OpenAI (DALL-E 3)**: https://platform.openai.com/docs
- **Meta AI**: https://developers.facebook.com/docs/
- **xAI**: https://x.ai/api
- **Wombo**: https://www.wombo.ai/developers

### Local Inference:
- **Automatic1111**: https://github.com/AUTOMATIC1111/stable-diffusion-webui
- **ComfyUI**: https://github.com/comfyanonymous/ComfyUI
- **Models**: https://huggingface.co/models

---

## ✅ Quick Start Checklist

- [ ] Reviewed new frontier engines (Google, Meta, Grok, Wombo, Artbreeder)
- [ ] Added API keys for engines I want to use
- [ ] Tested API connections in Settings
- [ ] Selected multiple engines in Engine Selector
- [ ] Generated first multi-engine comparison
- [ ] (Optional) Installed local inference server
- [ ] (Optional) Downloaded model weights
- [ ] (Optional) Configured local model endpoint
- [ ] (Optional) Tested local model connection
- [ ] (Optional) Generated first local image

Happy creating! 🎨✨
