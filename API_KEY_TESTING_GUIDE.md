# API Key Configuration & Engine Testing Guide

## Quick Start - Testing Without API Keys

You can start testing AI engines immediately with **free engines** that don't require any API keys:

### Free Engines (No Setup Required)
1. **Pollinations Flux** - High quality, no rate limits
2. **Pollinations Turbo** - Ultra-fast generation
3. **Pollinations Flux Realism** - Photorealistic results
4. **Pollinations Flux Anime** - Anime art style
5. **Pollinations Flux 3D** - 3D render style
6. **Pollinations Flux Pro** - Professional quality
7. **Imagine AI** - Free creative generation
8. **Dezgo SDXL** - Stable Diffusion XL
9. **Dezgo Anime** - Anime-focused model
10. **Craiyon** - Quick sketch generation

**To Test Free Engines:**
1. Click "Test Engines" in the top toolbar
2. Click "Free Only" preset button
3. Enter your test prompt
4. Click "Test 10 Engines" and compare results!

## Unlocking Premium Engines

Premium engines offer cutting-edge quality but require API keys. Here's how to configure them:

## OpenAI (DALL-E 3)

### Get Your API Key:
1. Visit https://platform.openai.com/api-keys
2. Sign up or log in
3. Click "Create new secret key"
4. Copy the key (starts with `sk-`)

### Configure in App:
1. Go to Settings → API Keys → Premium Engines
2. Paste key in "OpenAI API Key" field
3. Save settings

### Test It:
1. Open "Test Engines"
2. Select "dalle-3" from engine list
3. Generate and see OpenAI's quality!

**Cost:** ~$0.04 per 1024x1024 image

---

## Replicate (Flux Pro, SDXL Turbo, and more)

### Get Your API Key:
1. Visit https://replicate.com/account/api-tokens
2. Sign up for free account
3. Copy your API token

### Configure in App:
1. Settings → API Keys → AI Engines
2. Paste in "Replicate API Key" field
3. Save settings

### Enabled Engines:
- Replicate Flux Schnell (fast)
- Replicate Flux Pro (quality)
- Replicate SDXL Turbo (speed)

**Cost:** Pay-as-you-go, ~$0.003-0.03 per image depending on model

---

## Fal.ai (Fast Flux Models)

### Get Your API Key:
1. Visit https://fal.ai/dashboard/keys
2. Create free account
3. Generate API key

### Configure in App:
1. Settings → API Keys → AI Engines
2. Paste in "Fal API Key" field
3. Save settings

### Enabled Engines:
- Fal Flux Dev (fast development)
- Fal Flux Pro (production quality)
- Fal AuraFlow (alternative model)

**Cost:** Free tier available, then pay-as-you-go

---

## Leonardo AI

### Get Your API Key:
1. Visit https://app.leonardo.ai/settings
2. Sign up for account
3. Navigate to API settings
4. Generate API key

### Configure in App:
1. Settings → API Keys → Premium Engines
2. Paste in "Leonardo AI API Key" field
3. Save settings

**Cost:** Subscription-based with monthly credits

---

## Midjourney

### Get API Access:
1. Visit https://www.midjourneyapi.io/
2. Sign up for API access (third-party service)
3. Get your API key

### Configure in App:
1. Settings → API Keys → Premium Engines
2. Paste in "Midjourney API Key" field
3. Save settings

**Note:** Requires third-party API service subscription

---

## Together AI (Flux Schnell)

### Get Your API Key:
1. Visit https://api.together.xyz/settings/api-keys
2. Create account
3. Generate API key

### Configure in App:
1. Settings → API Keys → AI Engines
2. Paste in "Together AI API Key" field
3. Save settings

**Cost:** $5 free credit for new users, then pay-as-you-go

---

## Stability AI (SD3, Ultra)

### Get Your API Key:
1. Visit https://platform.stability.ai/account/keys
2. Create account
3. Generate API key

### Configure in App:
1. Settings → API Keys → AI Engines
2. Paste in "Stability AI API Key" field
3. Save settings

### Enabled Engines:
- Stability SD3 (latest Stable Diffusion)
- Stability Ultra (highest quality)

**Cost:** Credit-based system

---

## HuggingFace (SDXL Models)

### Get Your API Key:
1. Visit https://huggingface.co/settings/tokens
2. Create account
3. Generate "Read" access token

### Configure in App:
1. Settings → API Keys → AI Engines
2. Paste in "HuggingFace API Key" field
3. Save settings

### Enabled Engines:
- HuggingFace SDXL
- HuggingFace Playground v2.5

**Cost:** Free tier available with rate limits

---

## Google AI (Imagen 3, Gemini Imagen)

### Get Your API Key:
1. Visit https://makersuite.google.com/app/apikey
2. Create Google account
3. Generate API key

### Configure in App:
1. Settings → API Keys → Premium Engines
2. Paste in "Google AI API Key" field
3. Save settings

### Enabled Engines:
- Google Imagen 3 (flagship model)
- Google Gemini Imagen (Gemini-powered)

**Cost:** Free tier available, then usage-based

---

## Testing Your Configuration

### After Adding API Keys:

1. **Open Engine Testing Lab**
   - Click "Test Engines" button in top toolbar

2. **Select Your Configured Engines**
   - Premium engines with configured API keys will now be selectable
   - Engines without API keys show "API key required"

3. **Run a Test**
   - Select "Premium" or "Quality Mix" preset
   - Enter test prompt
   - Click "Test X Engines"
   - Compare quality and speed

4. **Verify Success**
   - ✅ Green checkmark = Engine working correctly
   - ❌ Red X = Check API key or account status
   - ⏱️ Blue clock = Still generating

### Recommended Testing Workflow:

1. **Start with Free Engines**
   - Test all free engines to understand quality baseline
   - No cost, no configuration needed

2. **Add One Premium Service**
   - Start with OpenAI or Replicate
   - Test quality improvement vs. free

3. **Compare Cost vs. Quality**
   - Use Engine Testing Lab to compare
   - Decide which premium services are worth the cost

4. **Configure Multiple Services**
   - Each has unique strengths
   - DALL-E 3: Best prompt understanding
   - Midjourney: Artistic quality
   - Flux Pro: Photorealism
   - Leonardo AI: Style consistency

## Batch Testing Strategy

### Test Prompt Suggestions:
```
Portrait Photography:
"a cinematic portrait of a woman with dramatic lighting, professional photography"

Landscape:
"a beautiful mountain landscape at sunset, highly detailed, 8k"

Character Design:
"a fantasy warrior character, full body, concept art style"

Product Photography:
"a luxury watch on a marble surface, commercial photography"

Abstract Art:
"abstract geometric patterns in vibrant colors, digital art"
```

### How to Batch Test:
1. Choose one test prompt
2. Select 5+ engines (mix free + premium)
3. Run test and compare results
4. Note which engines excel at which styles
5. Build your "go-to" engine list

## Cost Optimization Tips

1. **Use Free Engines First**
   - Try Pollinations Flux variants
   - Only use premium if free results insufficient

2. **Test Before Production**
   - Use Engine Testing Lab to find best engine
   - Then use that specific engine for final work

3. **Understand Pricing Models**
   - Per-image: OpenAI, Replicate
   - Subscription: Leonardo AI, Midjourney
   - Credits: Stability AI
   - Free tier: HuggingFace, Fal.ai, Together AI

4. **Monitor Analytics**
   - Check Analytics Dashboard
   - See success rates and response times
   - Optimize engine selection

## Troubleshooting

### "API key required" Message
- **Solution**: Add API key in Settings → API Keys

### Engine Returns Error
- **Check**: API key is correct and active
- **Check**: Account has credits/subscription active
- **Check**: API rate limits not exceeded

### All Premium Engines Fail
- **Solution**: Test one at a time to isolate issue
- **Check**: Internet connection
- **Check**: Each API key individually

### Slow Generation
- **Normal**: Premium engines can take 10-30 seconds
- **Tip**: Use "Fast" preset for quicker results
- **Tip**: Test fewer engines simultaneously

## Recommended Starting Configuration

### For Free Users:
```
Active Engines:
✓ Pollinations Flux
✓ Pollinations Flux Realism
✓ Pollinations Flux Anime
✓ Imagine AI
✓ Craiyon
```

### For Budget-Conscious Users (+$10/month):
```
Free Engines (above) +
✓ Together AI (Flux Schnell) - $5 free credit
✓ Replicate (Flux Schnell) - Pay per use
✓ HuggingFace SDXL - Free tier
```

### For Professional Users:
```
Budget Engines (above) +
✓ OpenAI DALL-E 3
✓ Replicate Flux Pro
✓ Stability SD3
```

### For Maximum Quality:
```
Professional Engines (above) +
✓ Midjourney
✓ Leonardo AI
✓ Google Imagen 3
```

## Next Steps

1. **Start Testing Free Engines Today**
   - No configuration needed
   - Build familiarity with Engine Testing Lab

2. **Choose One Premium Service**
   - Based on your budget and needs
   - Configure API key

3. **Run Comparison Tests**
   - Test free vs. premium
   - Evaluate if premium is worth cost

4. **Optimize Your Workflow**
   - Build preset of favorite engines
   - Use analytics to track performance

## Support & Resources

- **In-App Help**: Click "?" icon in Engine Testing Lab
- **Analytics Dashboard**: Monitor engine performance
- **Settings Dialog**: Manage all API keys in one place
- **Documentation**: See ITERATION_27_ENGINE_TESTING_LAB.md

---

**Remember**: Start with free engines, test thoroughly, then add premium services as needed. The Engine Testing Lab makes it easy to compare and find the perfect engines for your creative work!
