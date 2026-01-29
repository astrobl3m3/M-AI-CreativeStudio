# API Setup Guide - AI Creative Studio

This guide will help you configure API keys for premium AI image generation engines and set up custom connectors for your own AI services.

## Overview

AI Creative Studio supports multiple AI image generation engines. Some engines work without API keys (like Pollinations), while premium engines require you to provide your own API keys.

## Accessing Settings

1. Click the **Settings** (gear icon) button in the top-right corner of the app
2. Navigate to the **API Keys** tab
3. You'll see all available engines organized by category

## Premium Engines

### DALL-E 3 (OpenAI)

**What it is:** OpenAI's advanced image generation model, known for high-quality, photorealistic images.

**How to get an API key:**
1. Visit [https://platform.openai.com/api-keys](https://platform.openai.com/api-keys)
2. Sign in or create an OpenAI account
3. Click "Create new secret key"
4. Copy the key (starts with `sk-...`)
5. Paste it into the "DALL-E 3 (OpenAI)" field in settings
6. Click "Test" to verify the key works
7. Click "Save Settings"

**Cost:** Pay-as-you-go, approximately $0.04 per image (1024x1024)

---

### Midjourney

**What it is:** Premium AI art generation service known for artistic, stylized outputs.

**How to get an API key:**
1. Visit [https://www.midjourneyapi.io/](https://www.midjourneyapi.io/)
2. Sign up for API access (requires Midjourney subscription)
3. Get your API key from the dashboard
4. Paste it into the "Midjourney" field in settings
5. Click "Test" to verify
6. Click "Save Settings"

**Note:** Midjourney requires a paid subscription plan

---

### Leonardo AI

**What it is:** AI-powered creative suite with multiple models and styles.

**How to get an API key:**
1. Visit [https://app.leonardo.ai/settings](https://app.leonardo.ai/settings)
2. Sign in or create an account
3. Navigate to API settings
4. Generate an API key
5. Paste it into the "Leonardo AI" field in settings
6. Click "Test" to verify
7. Click "Save Settings"

**Cost:** Free tier available, paid plans for more generation credits

---

## Frontier Models

These are the latest cutting-edge AI models with the highest quality output.

### Ideogram AI
- **Get key at:** [https://ideogram.ai/api](https://ideogram.ai/api)
- **Best for:** Typography and text in images

### Recraft V3
- **Get key at:** [https://www.recraft.ai/docs](https://www.recraft.ai/docs)
- **Best for:** Realistic image generation

### Black Forest Labs (Flux Pro 1.1)
- **Get key at:** [https://api.bfl.ml/](https://api.bfl.ml/)
- **Best for:** Ultra high-quality images

### Google Imagen 3
- **Get key at:** [https://ai.google.dev/](https://ai.google.dev/)
- **Best for:** Google's latest image model

### Grok (xAI)
- **Get key at:** [https://x.ai/api](https://x.ai/api)
- **Best for:** xAI's image generation

---

## Open Source Engines (Free/Freemium)

These engines offer free tiers or are completely free to use.

### Replicate
- **Get key at:** [https://replicate.com/account/api-tokens](https://replicate.com/account/api-tokens)
- **Models:** Flux Schnell, Flux Pro, SDXL Turbo
- **Cost:** Free tier available, pay per prediction after

### Stability AI
- **Get key at:** [https://platform.stability.ai/account/keys](https://platform.stability.ai/account/keys)
- **Models:** Stable Diffusion 3, Ultra
- **Cost:** Credits system, free credits on signup

### Fal.ai
- **Get key at:** [https://fal.ai/dashboard/keys](https://fal.ai/dashboard/keys)
- **Models:** Flux Dev, Flux Pro, AuraFlow
- **Cost:** Pay-as-you-go, affordable pricing

### Together AI
- **Get key at:** [https://api.together.xyz/settings/api-keys](https://api.together.xyz/settings/api-keys)
- **Models:** Flux Schnell (fast inference)
- **Cost:** Competitive pay-per-use pricing

### Hugging Face
- **Get key at:** [https://huggingface.co/settings/tokens](https://huggingface.co/settings/tokens)
- **Models:** SDXL, Playground v2.5
- **Cost:** Free inference API (rate limited)

---

## Custom Connectors

Want to use your own AI service or a service not listed? Create a custom connector!

### How to Create a Custom Connector

1. Go to **Settings → Custom** tab
2. Click **"Add Custom Connector"**
3. Fill in the details:
   - **Name:** A friendly name for your connector (e.g., "My Stable Diffusion")
   - **Type:** Choose "Image" or "Video"
   - **Endpoint URL:** Your API endpoint (e.g., `https://myapi.com/generate`)
   - **API Key:** (Optional) Your authentication key
   - **Method:** GET or POST
   - **Custom Headers:** (Optional) Additional headers

4. Click **"Save"**
5. Your custom connector will now appear in the engine selection list!

### Example: Local Stable Diffusion WebUI

If you're running Stable Diffusion locally (Automatic1111/WebUI):

```
Name: My Local SD
Type: Image
Endpoint: http://127.0.0.1:7860/sdapi/v1/txt2img
Method: POST
API Key: (leave empty if no auth)
```

### Example: Custom API Service

```
Name: My Custom AI
Type: Image
Endpoint: https://api.myservice.com/v1/generate
Method: POST
API Key: your-api-key-here
Custom Headers:
  Content-Type: application/json
```

---

## Local Model Setup

Run AI models on your own machine without any API keys!

### How to Set Up Local Models

1. Go to **Settings → Local** tab
2. Enter your **Local Model Endpoint**
3. Select your **Model Type:**
   - Stable Diffusion 1.5
   - Stable Diffusion XL
   - Flux (Schnell/Dev)
   - Custom

4. Click **"Test Connection"** to verify
5. Click **"Save Settings"**

### Compatible Software

- **Automatic1111 WebUI:** `http://127.0.0.1:7860/sdapi/v1/txt2img`
- **ComfyUI:** `http://127.0.0.1:8188/prompt`
- **Ollama + SDXL:** `http://localhost:11434/api/generate`

### Benefits of Local Models
- ✅ Complete privacy - images never leave your machine
- ✅ No API costs or rate limits
- ✅ Full control over model selection and parameters
- ✅ Works offline without internet connection
- ✅ Customize and fine-tune your own models

---

## Engine Selection

After configuring your API keys:

1. Go to the main generation panel
2. Under **"Active Image Engines"** or **"Active Video Engines"**
3. Select which engines you want to use
4. You can select multiple engines to generate variations at once!

### Tips for Engine Selection

- **Free engines** (like Pollinations) work immediately without setup
- **API-based engines** will show a placeholder if the API key is not configured
- **Placeholder images** include instructions on how to get API keys
- Test one engine at a time to verify your API keys work

---

## Troubleshooting

### "API Error - Verify your API key"

1. Check that you copied the entire API key (including any prefixes like `sk-`)
2. Verify the key is still valid on the provider's website
3. Check if you have credits/quota remaining
4. Use the **"Test"** button to diagnose the issue

### Placeholder Images Instead of Real Content

This means the engine requires an API key that hasn't been configured yet. The placeholder will show which API key is needed and where to get it.

### "Too Many Requests" Error

Some free engines have rate limits. Solutions:
- Wait a few minutes before generating again
- Use different engines
- Upgrade to a paid API plan
- Use your own API keys instead of shared ones

### Engine Not Producing Results

1. Check that the engine is selected in the active engines list
2. Verify your API key is configured correctly
3. Try the "Test" button in settings
4. Check the browser console for error details (F12)

---

## Recommended Setup for Beginners

**Free Setup (No API Keys Needed):**
- Pollinations Flux Enhanced ✅
- Pollinations Flux Turbo ✅
- Pollinations Flux Realism ✅
- Pollinations Flux Anime ✅

**Budget Setup (~$10):**
- Add OpenAI API key → Get DALL-E 3
- Add Replicate API key → Get Flux Pro + Video models
- Add Hugging Face token (free) → Get SDXL and Playground

**Professional Setup:**
- All of the above, plus:
- Leonardo AI for style variety
- Midjourney for artistic outputs
- Stability AI for SD3 and video
- Ideogram AI for text rendering

**Privacy-Focused Setup:**
- Install Stable Diffusion locally
- Configure Local Model in settings
- Run everything on your own hardware

---

## Cost Optimization Tips

1. **Start with free engines** to test prompts
2. **Use API engines** only for final generation
3. **Batch generation** can be more cost-effective
4. **Monitor your usage** on each provider's dashboard
5. **Set spending limits** on OpenAI and other providers
6. **Use local models** for unlimited free generation

---

## Support & Resources

- **Pollinations AI:** [https://pollinations.ai/](https://pollinations.ai/)
- **OpenAI Platform:** [https://platform.openai.com/](https://platform.openai.com/)
- **Replicate Docs:** [https://replicate.com/docs](https://replicate.com/docs)
- **Stability AI Docs:** [https://platform.stability.ai/docs](https://platform.stability.ai/docs)

---

## Security Best Practices

⚠️ **Never share your API keys publicly**

- API keys are stored locally in your browser
- They are never sent to any server except the AI provider
- Clear your browser data if using a shared computer
- Regenerate keys if you suspect they've been compromised

---

Ready to create amazing AI art? Configure your API keys and start generating! 🎨✨
