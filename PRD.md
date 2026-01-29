# AI Creative Studio - Product Requirements Document

A powerful web-based creative studio for AI-powered image, video, music, speech generation, and image animation with consistent character creation capabilities for digital storytelling. Integrates 51+ generative AI image engines (including 7 Pollinations variants, Craiyon, Dezgo, Imagine AI, Stable Diffusion Web with real API implementations, plus premium engines: DALL-E 3, Midjourney, Leonardo AI, Google Imagen 3, Meta Emu, Grok Imagen) and 22+ video engines. Features character consistency workflows including virtual try-on and shop-the-look capabilities. Now includes Engine Testing Lab for comprehensive multi-engine comparison and benchmarking.

**Experience Qualities**:
1. **Professional** - Feels like a production-grade creative tool with organized workflows, dark theme, and clear visual hierarchy
2. **Intuitive** - Complex AI generation features are presented in an approachable, user-friendly manner with progressive disclosure
3. **Powerful** - Connected to multiple AI models for comprehensive content generation with configurable settings and multi-modal capabilities

**Complexity Level**: Complex Application (advanced functionality with character management, multi-modal generation, AI integrations)
  - Manages persistent character libraries, generation history across multiple modalities (image, video, music, speech), AI model configurations, and character consistency workflows with sophisticated state management

## Essential Features

### Engine Testing Lab (NEW - Iteration 27)
- **Functionality**: Test and compare up to 25+ AI image generation engines simultaneously with the same prompt. View results side-by-side with performance metrics, download individual results, or save all test results to gallery.
- **Purpose**: Enable users to discover optimal engines for their needs by comparing quality, speed, artistic style, and reliability across free and premium services
- **Trigger**: User clicks "Test Engines" button in top toolbar
- **Progression**: Click Test Engines → Enter test prompt → Select engines individually or via presets (Free Only, Fast, Quality, Premium, All Available) → Click "Test X Engines" → Monitor real-time generation status → Review results grid with response times → Download favorites or save all to gallery
- **Success criteria**: Multiple engines generate simultaneously, results display with performance metrics, users can identify best engines for their use cases, test results integrate with gallery and analytics

### Character Library Management with Deselection
- **Functionality**: Create, save, edit, delete, clone, and manage consistent character profiles with reference images and descriptions. Characters can be selected or deselected (click to toggle).
- **Purpose**: Enable storytelling with consistent characters across multiple generated images and videos, with flexibility to work with or without characters
- **Trigger**: User clicks "New Character" or clicks existing character from library (toggle selection)
- **Progression**: Click New Character → Upload reference image or generate base → Add name/description → Save to library → Character appears in sidebar → Click to select/deselect for generation
- **Success criteria**: Characters persist between sessions, display thumbnails, can be referenced in generation prompts, and can be deselected by clicking again

### Image Generation with Multiple AI Models
- **Functionality**: Generate images using text prompts with character consistency through reference images, support for image-to-image transformations, using Imagen 3, Imagen 4, Gemini 2.5 Flash, Flux 1.1 Pro, Flux Schnell, Stable Diffusion 3, or Virtual Try-On
- **Purpose**: Create story scenes with recognizable characters using multiple state-of-the-art AI models from Google, Flux AI, and Stability AI
- **Trigger**: User selects character (optional), enters scene prompt, optionally attaches source image, clicks generate
- **Progression**: Optionally select character → Optionally attach source image → Enter scene description → Choose style/settings → Adjust transformation strength (for img2img) → Generate with selected AI model → Preview result → Save or regenerate
- **Success criteria**: Generated images reflect character features while adapting to new scenes; multiple models available for different styles; image-to-image transformations preserve appropriate details

### Video Clip Generation with Customizable Duration
- **Functionality**: Generate short video clips from static images or prompts with character consistency using Veo 2 or Veo 3. Duration can be customized from 2-10 seconds.
- **Purpose**: Add motion and life to storytelling moments for enhanced impact with control over clip length
- **Trigger**: User enters motion prompt, adjusts duration slider, clicks generate
- **Progression**: Enter motion description → Adjust duration slider (2-10s) → Optional base image → Set other parameters → Generate video with Veo 2/3 → Preview playback → Download or save
- **Success criteria**: Videos generated at specified duration, maintain visual consistency, and play smoothly

### Music Generation with Lyria
- **Functionality**: Generate background music and soundtracks using natural language descriptions of mood, genre, tempo, and instruments
- **Purpose**: Create custom background tracks for videos and scenes to enhance emotional impact and atmosphere
- **Trigger**: User switches to Music tab, enters music description, selects mood/genre, clicks generate
- **Progression**: Switch to Music mode → Describe desired music → Select mood (uplifting, calm, energetic, dark, romantic, mysterious) → Choose genre (ambient, cinematic, electronic, classical, jazz, rock) → Adjust duration (10-120s) and tempo (60-180 BPM) → Generate → Preview and download
- **Success criteria**: Generated music matches description and mood, appropriate duration, downloadable audio file

### Speech Synthesis with Chirp 3 HD and Gemini TTS
- **Functionality**: Convert text to natural-sounding speech with control over voice style, language, speed, and pitch
- **Purpose**: Create voiceovers for videos, narration for scenes, and character dialogue with realistic voice synthesis
- **Trigger**: User switches to Speech tab, enters text, selects voice parameters, clicks generate
- **Progression**: Switch to Speech mode → Enter text to speak → Select voice style (neutral, friendly, professional, warm, energetic, calm) → Choose language (10+ languages supported) → Adjust speed (0.5x-2.0x) and pitch (0.5x-2.0x) → Generate → Preview and download
- **Success criteria**: Generated speech sounds natural, matches selected parameters, supports multiple languages, downloadable audio file

### Image Animation with Grok
- **Functionality**: Animate static images with camera motion, effects, and movement using Grok's image animation capabilities
- **Purpose**: Bring still images to life with cinematic motion for dynamic storytelling and enhanced visual interest
- **Trigger**: User switches to Animation tab, uploads image, describes desired motion, clicks animate
- **Progression**: Switch to Animation mode → Upload static image → Describe motion (optional) → Select animation style (smooth, dynamic, cinematic) → Choose camera motion (static, pan, zoom, orbit) → Set duration (2-10s) → Generate animation → Preview and save as video
- **Success criteria**: Animated videos maintain image quality, motion feels natural, camera movements are smooth, configurable duration

### Character Consistency Workflows
- **Functionality**: Virtual try-on for fashion/product visualization and shop-the-look feature to identify clothing items in generated images
- **Purpose**: Enable fashion and product applications with character consistency, allowing users to visualize clothing on characters and identify items for shopping
- **Trigger**: User accesses workflow from character or image menu
- **Progression Virtual Try-On**: Select character → Upload garment/product image → Select category (upper-body, lower-body, full-body, accessories) → Generate try-on visualization → Save result
- **Progression Shop-the-Look**: Select generated image → Click "Shop the Look" → AI identifies clothing/items → Browse identified items with descriptions → Save or export shopping list
- **Success criteria**: Virtual try-on maintains character features, realistic garment placement, shop-the-look accurately identifies clothing items with relevant descriptions

### AI Model Settings & Configuration
- **Functionality**: Centralized settings screen to configure which AI models are used for each generation type (image, video, music, speech, animation)
- **Purpose**: Provide transparency and control over AI generation infrastructure, enable API key management and model selection across all modalities
- **Trigger**: User clicks Settings button in top bar
- **Progression**: Click Settings → View current models (Image: Imagen 3/4/Gemini 2.5/Flux 1.1 Pro/Flux Schnell/SD3/Virtual Try-On, Video: Veo 2/3, Music: Lyria, Speech: Chirp 3 HD/Gemini TTS, Animation: Grok Animation) → Configure Vertex AI integration → Add API keys (Gemini, Grok) → Save settings
- **Success criteria**: Settings persist, clearly display active models for all generation types, API keys stored securely, model changes affect generation behavior

### Multi-Engine Image Generation with Frontier Models
- **Functionality**: Multi-select dropdown in generation panel allowing users to activate multiple AI image generation engines from **51+ available options** including **Premium & Frontier Engines** (Midjourney, DALL-E 3, Leonardo AI, Ideogram AI V2, Recraft V3, Krea AI, Freepik Mystic, Black Forest Flux Pro 1.1, **Google Imagen 3**, **Gemini Imagen**, **Meta Emu**, **Grok Imagen**) and **39+ Free/Open Source engines** (Pollinations variants, Replicate Flux Pro/Schnell/SDXL Turbo, Fal.ai Flux Pro/Dev/AuraFlow, Stability AI Ultra/SD3, Together AI, Imagine AI, Dezgo SDXL/Anime, Craiyon, PicFinder AI, PixelCut AI, ImgCreator, Stable Diffusion Web, Clipdrop, Hugging Face, Segmind, Prodia, DeepAI, DreamStudio, Artbreeder, **Wombo Dream**, **Artbreeder Composer**). Each selected engine generates an image simultaneously, and the engine used is tracked and displayed with each generated image. Includes "Clear Queue & Cache" button to reset IP tracking and bust cache when hitting rate limits.
- **Purpose**: Provide comparison between different AI engines from multiple providers including OpenAI's DALL-E 3, **Google's Imagen 3**, **Meta's Emu**, and **Grok's vision models**, generate multiple variations at once, give users transparency about which engine produced each result, and resolve "Queue full for IP" errors
- **Trigger**: User opens engine selector dropdown below "AI Creative Studio" heading in generation panel
- **Progression**: Click engine dropdown → View sections: "Free & Open Source", "Premium Engines" (marked with sparkle icon), and "**Frontier AI Models**" (Google, Meta, Grok) → Select/deselect multiple engines → For premium and frontier engines, configure API keys in Settings first (including **Google AI**, **Meta AI**, **Grok**) → Click "Select All" or "Reset" → Click "Clear Queue & Cache" if encountering rate limit errors → Close dropdown → Generate with all active engines simultaneously → Each engine produces one image → Images appear in gallery with engine badge showing on card and in detail view
- **Success criteria**: Multiple engines from different providers can be selected including Google, Meta, and Grok frontier models, premium and frontier engines clearly marked and require API keys, dropdown shows count of selected engines, all selected engines generate images in parallel, each image stores and displays its source engine both on gallery cards and in detail view, engine selection persists between sessions, at least one engine must be selected to generate, cache clearing resolves queue errors and allows continued generation, engine badges visible on image cards, premium/frontier engines show helpful placeholder when API key missing

### Real AI Generation Integration with Frontier Models
- **Functionality**: Integration with **51+ AI image generation engines** including frontier models: **Premium & Advanced Engines** (Midjourney, DALL-E 3 via OpenAI API, Leonardo AI, Ideogram AI V2, Recraft V3, Krea AI, Freepik Mystic, Black Forest Labs Flux Pro 1.1, **Google Imagen 3**, **Gemini Imagen**, **Meta Emu**, **Grok Imagen**) and **Free/Open Source Engines** (Pollinations Flux variants: Enhanced, Turbo, Realism, Anime, 3D, CablyAI, Pro; Replicate Flux Pro/Schnell/SDXL Turbo; Fal.ai Flux Pro/Dev/AuraFlow; Stability AI Ultra/SD3; Together AI Flux Schnell; Imagine AI, Dezgo SDXL, Dezgo Anime, Craiyon, PicFinder AI, PixelCut AI, ImgCreator, Stable Diffusion Web, Clipdrop SDXL, Hugging Face SDXL, Hugging Face Playground, Segmind SDXL, Segmind SSD-1B, Prodia SDXL, Prodia SD 1.5, DeepAI Text2Img, DreamStudio Free, Artbreeder, **Wombo Dream**, **Artbreeder Composer**), plus custom user-added connectors. Includes cache-busting mechanism and comprehensive API key management for all premium and API-based services including **Google AI, Meta AI, and Grok**.
- **Purpose**: Generate real AI images using multiple APIs simultaneously with diverse model options including OpenAI's DALL-E 3, Google's Imagen 3, Meta's Emu, and Grok's vision models, enabling comparison between engines, producing multiple variations in one generation, supporting both free and API-key-based services
- **Trigger**: Generation requests automatically route through all selected engines in parallel based on user selection with automatic cache-busting and proper API authentication
- **Progression**: User configures API keys in Settings → API Keys tab → Premium Engines section (Midjourney, OpenAI for DALL-E 3, Leonardo AI, **Google AI for Imagen 3**, **Meta AI for Emu**, **Grok for vision models**) → Add API keys → Test with validation button → Save settings → Selects multiple engines in generation panel (including dalle-3, google-imagen-3, meta-emu, grok-imagen) → Generates content → System validates API keys and constructs authenticated requests → Sends requests to all active engines simultaneously → Collects results as they complete → Displays all images in gallery with engine attribution → User compares results side-by-side
- **Success criteria**: Real images generated via multiple engines simultaneously including Google, Meta, and Grok models when API keys configured, each image tagged with its source engine, engines with missing API keys show helpful placeholder messages with instructions to add key in settings, API-authenticated premium engines produce high-quality results, API key validation works for OpenAI, Google, Meta, and Grok, graceful error handling for individual engine failures, custom connectors work alongside built-in engines, comprehensive API key management in settings with organized Premium/Free sections

### Full-Screen Gallery Views with Detail Dialogs
- **Functionality**: Click any gallery item to open a full-screen detail dialog showing the complete image/video, full prompt, generation parameters, source engine (for images), and action buttons
- **Purpose**: Allow users to examine generated content in detail, see which engine created each image, copy prompts for reuse, and access all metadata
- **Trigger**: User clicks on gallery image/video card or magnifying glass icon
- **Progression**: Click gallery item → Detail dialog opens with full content → View prompt, engine name (for images), and parameters → Copy prompt/download/open in new tab → Close to return to gallery
- **Success criteria**: Dialogs open smoothly, display all content and metadata including engine attribution, buttons work correctly, dialogs close properly

### Enhanced Gallery Card Interactions
- **Functionality**: Improved hover states with gradient overlays and visible action buttons using high-contrast white buttons with shadows
- **Purpose**: Fix visibility issues where icons were not visible on hover, make all actions clearly accessible
- **Trigger**: User hovers over gallery card
- **Progression**: Hover over card → Gradient overlay appears from bottom → White action buttons with shadows become visible → Click action → Overlay remains during interaction
- **Success criteria**: All icons clearly visible on any image/video background, smooth transitions, buttons easily clickable

### Professional UI Enhancement
- **Functionality**: Dynamic, modern interface with backdrop blur effects, gradient backgrounds, subtle patterns, branded header, and polished visual hierarchy
- **Purpose**: Create a professional, studio-grade appearance comparable to Leonardo AI with enhanced visual appeal and usability
- **Trigger**: Application loads
- **Progression**: App displays with enhanced theme → Backdrop blur on sidebars → Gradient backgrounds on main area → Subtle SVG pattern overlay → Animated generation loader → Professional branding in sidebar
- **Success criteria**: UI feels polished and professional, smooth animations, consistent design language, improved color contrast, branded elements visible

### Animated Generation Loader
- **Functionality**: Full-screen loading overlay with animated sparkle icon and status text during generation
- **Purpose**: Provide clear visual feedback during AI generation processes, prevent confusion during wait times
- **Trigger**: Any generation action starts (image, video, music, speech, animation)
- **Progression**: User initiates generation → Loader appears with rotating sparkle → Status shows generation type → Content generates → Loader fades out → Result appears in gallery
- **Success criteria**: Loader appears immediately on generation start, animations smooth and non-intrusive, correct status text for each mode, dismisses automatically on completion

### Generation History & Variations
- **Functionality**: Track all generations, create variations of existing outputs, use existing images as source for image-to-image transformations
- **Purpose**: Enable iterative refinement and exploration of creative options with multiple transformation approaches
- **Trigger**: View history panel, click "Create variation" on any output, or attach image in generation panel
- **Progression**: Browse history → Select image → Click variation options or use as source image → Adjust parameters and strength → Generate alternatives
- **Success criteria**: Full history maintained, variations link to originals, can reuse prompts, source images can be used for transformations

### Extended Video Generation with Frontier Models
- **Functionality**: Support for 22+ video generation engines including frontier models: **Advanced Engines** (Kling AI, Minimax Video-01, Runway Gen-3, Luma Ray, CogVideoX, LTX Video, Genmo Mochi, **Google Veo-2**, **Meta Make-A-Video**) and **Established Engines** (Replicate Zeroscope/Stable Video/CogVideoX/LTX, Stability AI Video, Runway Gen-2, Luma Dream Machine, Haiper AI, Genmo Replay, Fal.ai AnimateDiff/CogVideoX/LTX, Pika Labs, Pollinations Video)
- **Purpose**: Provide cutting-edge video generation with latest frontier models including **Google's Veo-2** and **Meta's Make-A-Video** alongside established options, offering diverse quality levels, styles, speeds, and pricing structures
- **Trigger**: User switches to Video mode and selects video engines in dropdown selector
- **Progression**: Switch to Video mode → Click video engine selector → Choose from frontier models (Kling AI, Minimax Video-01, **Google Veo-2**, **Meta Make-A-Video**) or established engines → Configure API keys for premium engines in Settings (including **Google AI** and **Meta AI** keys) → Set duration (2-10s) → Generate video → Results display in gallery with engine attribution
- **Success criteria**: Frontier models produce highest quality videos, multiple video engines selectable, API-based engines clearly marked, helpful error messages for missing API keys, generated videos maintain quality, engine selection persists between sessions, Kling AI and Minimax produce long-form videos up to 10s, Google Veo-2 and Meta Make-A-Video generate high-quality cinematic videos when API keys configured

### Image Upscaling & Enhancement
- **Functionality**: AI-powered image upscaling (2x-4x) using Real-ESRGAN, ESRGAN, or SwinIR models, plus general image enhancement for quality improvement
- **Purpose**: Enhance image resolution and quality of generated images for print, detailed work, or improved visual fidelity
- **Trigger**: User clicks upscale button on image card or in image detail dialog
- **Progression**: Select image → Click upscale → Choose model (Real-ESRGAN/ESRGAN/SwinIR) → Select scale factor (2x-4x) → Process → Enhanced image saved to gallery with original prompt + metadata
- **Success criteria**: Upscaled images maintain quality, processing completes in reasonable time (10-30s), enhanced images clearly labeled, original images preserved, requires API key (Replicate/Stability AI/Clipdrop)

### Batch Generation with Multiple Prompts
- **Functionality**: Generate images from multiple prompts simultaneously, with bulk paste support for quick setup and individual prompt management. Real-time progress tracking shows status of each prompt and engine combination.
- **Purpose**: Enable efficient bulk content creation for projects requiring multiple variations, testing prompt sets, or generating diverse content libraries with live feedback
- **Trigger**: User clicks "Batch Generate" button in top toolbar
- **Progression**: Click Batch Generate → Enter prompts individually or paste bulk (one per line) → Enable/disable individual prompts → System shows count of active prompts → Click Generate → Progress dialog opens showing real-time status → Each prompt processes with all selected engines → Engine-by-engine progress displayed with timing → Results appear in gallery
- **Success criteria**: Multiple prompts can be entered efficiently, bulk paste parses line-by-line, prompts can be toggled on/off, count shows active prompts, all enabled prompts generate with all selected engines, results tagged with source prompts, batch generation can be cancelled, real-time progress visible for each engine and prompt combination with success/failure indicators

### Performance Analytics Dashboard
- **Functionality**: Track and analyze engine performance metrics including success rates, average response times, total requests, and reliability scores. Visual dashboard with charts and statistics.
- **Purpose**: Help users identify the fastest, most reliable, and best-performing engines for their specific needs, optimize engine selection for quality and speed
- **Trigger**: User clicks "Analytics" button in top toolbar
- **Progression**: Click Analytics → View overview metrics (total requests, success rate, avg response time, failures) → See highlighted "most used", "most reliable", and "fastest" engines → Browse detailed per-engine breakdown → Review success rates and response times → Clear analytics data if needed
- **Success criteria**: Accurate tracking of all generation attempts, clear visualization of metrics, easy comparison between engines, persistent storage of analytics data, ability to clear/reset data, helpful insights about engine performance

### Engine Preset System
- **Functionality**: Quick-select predefined combinations of engines optimized for specific use cases (Premium Frontier, Speed Demons, Quality Mix, Free Powerhouse, Artistic Variety, Local + SDXL, Experimental, All Free Engines)
- **Purpose**: Simplify engine selection for common workflows, provide curated combinations that work well together, enable quick switching between quality/speed/cost tradeoffs
- **Trigger**: User opens engine selector and switches to "Quick Presets" tab
- **Progression**: Open engine selector → Click "Quick Presets" tab → Browse 8 preset options → Read descriptions and engine counts → Click preset to apply → Engines automatically selected → Generate with optimal configuration
- **Success criteria**: 8 well-designed presets covering major use cases, clear descriptions of each preset's purpose, one-click application, visual indication of currently active preset, preset selection persists, mix of free and premium options

## Edge Case Handling
- **Empty States**: Welcoming onboarding for first-time users with guided character creation flow
- **Generation Failures**: Clear error messages with retry options and prompt suggestions, automatic fallback between multiple AI engines
- **Missing References**: Fallback to text-only generation when character references unavailable
- **Large File Handling**: Progress indicators for uploads, compression for storage optimization, 10MB limit for source images
- **Invalid Image Formats**: Validation to accept only image files for source image attachment
- **Concurrent Generations**: Queue system with status updates for multiple simultaneous requests
- **Missing API Keys**: Graceful degradation to demo mode when no API keys configured, clear messaging in settings with instructions for video engines and upscaling services
- **API Rate Limits**: Handle rate limit errors gracefully with user-friendly messages and retry suggestions, automatically tries next engine in list
- **Character Deselection**: Clicking selected character deselects it, allowing generation without character context
- **No Engines Selected**: Prevent generation if no engines are active, display warning message prompting user to select at least one engine
- **Individual Engine Failures**: If some engines fail but others succeed, still show successful results and log failures, ensuring users get content even with partial failures
- **All Engines Failing**: If all selected engines fail, display comprehensive error message with details about which engines were attempted and suggestion to try different engines or prompts
- **IP Queue Limits**: Handle "Queue full for IP" errors with clear messaging and prominent "Clear Queue & Cache" button in engine selector to reset IP tracking and enable continued generation
- **Cache Invalidation**: Automatic timestamp-based cache busting on all generation requests to prevent stale results and bypass queue limits
- **Batch Generation Empty**: Prevent batch generation if no prompts are enabled or all are empty, show active prompt count
- **Upscaling Without API Key**: Display helpful error message indicating which API keys can be used (Replicate, Stability AI, or Clipdrop) and link to settings
- **Video Engine Failures**: Handle individual video engine failures gracefully, show which engine failed and why, provide fallback to basic video generation
- **Large Batch Requests**: Show progress during batch generation, allow cancellation mid-process, handle timeouts for individual prompts gracefully

## Design Direction
The design should feel professional and powerful - like a professional creative tool with dark theme aesthetic, Apple-like polish, and studio-grade organization. A minimal dark interface that emphasizes the generated content while providing powerful AI configuration and generation controls.

## Color Selection
Dark theme custom palette with vibrant creative accent colors against deep neutral backgrounds

- **Primary Color**: Bright indigo `oklch(0.55 0.20 265)` - Represents AI/technology, professional creativity, stands out on dark background
- **Secondary Colors**: Dark slate `oklch(0.25 0.02 265)` for supporting UI elements, card backgrounds
- **Accent Color**: Vibrant purple-pink `oklch(0.65 0.25 320)` for CTAs, generation buttons, active states, focus rings
- **Foreground/Background Pairings**:
  - Background (Deep dark `oklch(0.15 0.01 265)`): Light text `oklch(0.95 0.005 265)` - Ratio 12.1:1 ✓
  - Card (Slightly lighter dark `oklch(0.18 0.015 265)`): Light text `oklch(0.95 0.005 265)` - Ratio 11.2:1 ✓
  - Primary (Bright indigo `oklch(0.55 0.20 265)`): White text `oklch(1 0 0)` - Ratio 6.8:1 ✓
  - Accent (Vibrant purple-pink `oklch(0.65 0.25 320)`): White text `oklch(1 0 0)` - Ratio 5.2:1 ✓
  - Muted (Medium dark gray `oklch(0.22 0.015 265)`): Medium light text `oklch(0.60 0.01 265)` - Ratio 4.7:1 ✓

## Font Selection
Modern sans-serif that balances technical precision with creative friendliness - Inter for its excellent readability and professional appearance

- **Typographic Hierarchy**:
  - H1 (Page Titles): Inter SemiBold/32px/tight letter-spacing/-0.02em
  - H2 (Section Headers): Inter SemiBold/24px/normal letter-spacing/-0.01em
  - H3 (Card Titles): Inter Medium/18px/normal
  - Body (Descriptions): Inter Regular/15px/relaxed leading/1.6
  - Captions (Metadata): Inter Regular/13px/medium gray/leading 1.4
  - Labels (Form Fields): Inter Medium/14px/tight

## Animations
Subtle and purposeful animations that guide attention and provide feedback without slowing workflow - smooth state transitions with gentle easing

- **Purposeful Meaning**: Generation progress animations feel creative and alive, not just loading spinners. Card interactions have subtle lift and glow effects that feel magical
- **Hierarchy of Movement**: 
  - Critical: Generation status changes, character selection feedback
  - Supporting: Card hovers, panel transitions, image reveals
  - Delightful: Success celebrations, generation completion flourishes

## Component Selection
- **Components**:
  - Sidebar: Character library navigation with collapsible sections
  - Tabs: Switch between Image/Video generation modes
  - Card: Display generated content with hover actions
  - Dialog: Character creation/editing forms
  - ScrollArea: Long content lists in sidebars
  - Button: Primary actions (Generate), secondary (Save), ghost (panel controls)
  - Input/Textarea: Prompt entry with auto-expanding height
  - Progress: Generation status with percentage
  - Badge: Style tags, status indicators
  - Slider: Generation parameters (steps, guidance scale)
  - Select: Model/style selection dropdowns
  - Tooltip: Parameter explanations

- **Customizations**:
  - Custom image gallery grid with masonry layout
  - Character card component with reference image preview
  - Generation queue status component
  - Video player component with playback controls
  - Project timeline component for scene organization

- **States**:
  - Generate button: Default (vibrant accent), Hover (brighter + lift), Active (pressed), Loading (pulsing with spinner), Disabled (muted)
  - Character cards: Default (white), Selected (accent border + subtle glow), Hover (slight lift + shadow)
  - Input fields: Default (subtle border), Focus (accent border + ring), Filled (confident border), Error (red border + message)

- **Icon Selection**:
  - Sparkles: Generation/AI features
  - User/UserCircle: Character management
  - Image/Video: Content type toggles
  - Play/Pause: Video controls
  - FolderOpen: Projects
  - Clock: History
  - ArrowClockwise: Regenerate/variations
  - Download: Export actions
  - Plus: Create new items

- **Spacing**: 
  - Tight: gap-2 (8px) for related icon+text pairs
  - Normal: gap-4 (16px) for form fields, card content
  - Comfortable: gap-6 (24px) for section separation
  - Generous: gap-8 (32px) for major layout divisions

- **Mobile**: 
  - Collapsible sidebar becomes bottom sheet on mobile
  - Single column layout for generation interface
  - Touch-optimized buttons (min 44px height)
  - Stacked tabs with horizontal scroll if needed
  - Full-screen image/video preview mode
