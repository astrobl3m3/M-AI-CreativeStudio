# Engine Testing Lab - Visual UI Guide

## Main Interface Layout

```
┌─────────────────────────────────────────────────────────────────────────┐
│  Engine Testing Lab                                                  [X]│
│  Test multiple AI engines simultaneously to compare quality and style   │
├─────────────────────────┬───────────────────────────────────────────────┤
│                         │                                               │
│  Left Panel (350px)     │         Right Panel (Results Grid)            │
│                         │                                               │
│  ┌───────────────────┐ │  ┌──────────────────────────────────────────┐ │
│  │  Test Prompt      │ │  │           Results                        │ │
│  │  ┌─────────────┐  │ │  │                                          │ │
│  │  │ "a beautiful│  │ │  │  ┌────────┐ ┌────────┐ ┌────────┐       │ │
│  │  │  landscape..." │ │  │  │ Result │ │ Result │ │ Result │       │ │
│  │  │             │  │ │  │  │   1    │ │   2    │ │   3    │       │ │
│  │  └─────────────┘  │ │  │  │  ✓ 2s  │ │  ✓ 3s  │ │  ⏱     │       │ │
│  └───────────────────┘ │  │  └────────┘ └────────┘ └────────┘       │ │
│                         │  │                                          │ │
│  [Test 5 Engines]       │  │  ┌────────┐ ┌────────┐ ┌────────┐       │ │
│                         │  │  │ Result │ │ Result │ │ Result │       │ │
│  ┌───────────────────┐ │  │  │   4    │ │   5    │ │   6    │       │ │
│  │ ✓ 3 Success       │ │  │  │  ✓ 4s  │ │  ✗     │ │  ✓ 5s  │       │ │
│  │ ✗ 1 Failed        │ │  │  └────────┘ └────────┘ └────────┘       │ │
│  │ ⏱ 1 Generating    │ │  │                                          │ │
│  └───────────────────┘ │  └──────────────────────────────────────────┘ │
│                         │                                               │
│  Quick Presets          │                                               │
│  [Free Only] [Fast]     │                                               │
│  [Quality] [Premium]    │                                               │
│  [Select All]           │                                               │
│                         │                                               │
│  Select Engines (5)     │                                               │
│  ┌───────────────────┐ │                                               │
│  │ [All][Free][Fast] │ │                                               │
│  │ [Quality][Premium]│ │                                               │
│  ├───────────────────┤ │                                               │
│  │ ☑ Pollinations    │ │                                               │
│  │   Flux            │ │                                               │
│  │ ☑ Pollinations    │ │                                               │
│  │   Realism         │ │                                               │
│  │ ☑ Imagine AI      │ │                                               │
│  │ ☐ DALL-E 3        │ │                                               │
│  │   [API Key Req]   │ │                                               │
│  │ ...               │ │                                               │
│  └───────────────────┘ │                                               │
│                         │                                               │
└─────────────────────────┴───────────────────────────────────────────────┘
```

## UI States

### 1. Initial State (No Results)
```
┌──────────────────────────────────────┐
│         Results                      │
│                                      │
│         ┌─────────┐                  │
│         │  🖼️     │                  │
│         │         │                  │
│         │         │                  │
│         └─────────┘                  │
│                                      │
│  Select engines and click           │
│  "Test" to see results              │
│                                      │
└──────────────────────────────────────┘
```

### 2. Generating State
```
┌──────────────────────────────────────┐
│  Engine: Pollinations Flux           │
│  ┌──────────────────────────────┐   │
│  │                              │   │
│  │          ⏱️                  │   │
│  │       (pulsing)              │   │
│  │                              │   │
│  └──────────────────────────────┘   │
└──────────────────────────────────────┘
```

### 3. Success State
```
┌──────────────────────────────────────┐
│  Pollinations Flux          ✅ 2.3s  │
│  ┌──────────────────────────────┐   │
│  │                              │   │
│  │   [Generated Image]          │   │
│  │                              │   │
│  │                      [⬇️]    │   │
│  └──────────────────────────────┘   │
└──────────────────────────────────────┘
```

### 4. Error State
```
┌──────────────────────────────────────┐
│  DALL-E 3                            │
│  ┌──────────────────────────────┐   │
│  │                              │   │
│  │          ❌                   │   │
│  │   Generation failed          │   │
│  │   API key required           │   │
│  │                              │   │
│  └──────────────────────────────┘   │
└──────────────────────────────────────┘
```

## Preset Buttons

```
┌─────────────────────────────────────────┐
│  Quick Presets                          │
│                                         │
│  ┌──────────┐  ┌──────────┐           │
│  │ 🌐 Free  │  │ ⚡ Fast  │           │
│  │  Only    │  │          │           │
│  └──────────┘  └──────────┘           │
│                                         │
│  ┌──────────┐  ┌──────────┐           │
│  │ ✨ Quality│  │ 💰 Premium│           │
│  │          │  │          │           │
│  └──────────┘  └──────────┘           │
│                                         │
│  ┌───────────────────────┐             │
│  │  📋 Select All        │             │
│  │     Available         │             │
│  └───────────────────────┘             │
└─────────────────────────────────────────┘
```

## Engine List with Tabs

```
┌─────────────────────────────────────────┐
│  Select Engines (5 selected)            │
│                                         │
│  [All][Free][Fast][Quality][Premium]   │
│  ━━━━                                   │
│                                         │
│  ┌─────────────────────────────────┐   │
│  │ ☑️ Pollinations Flux             │   │
│  │   High quality Flux model        │   │
│  │   [Free]                         │   │
│  ├─────────────────────────────────┤   │
│  │ ☑️ Pollinations Turbo            │   │
│  │   Ultra-fast generation          │   │
│  │   [Free]                         │   │
│  ├─────────────────────────────────┤   │
│  │ ☐ DALL-E 3                       │   │
│  │   OpenAI's flagship model        │   │
│  │   [API] ⚠️ API key required     │   │
│  ├─────────────────────────────────┤   │
│  │ ☑️ Imagine AI                    │   │
│  │   Free creative generation       │   │
│  │   [Free]                         │   │
│  └─────────────────────────────────┘   │
└─────────────────────────────────────────┘
```

## Statistics Display

```
┌─────────────────────────────────────────┐
│  Generation Statistics                  │
│                                         │
│  ┌──────┐  ┌──────┐  ┌──────┐         │
│  │  ✅  │  │  ❌  │  │  ⏱️  │         │
│  │   3  │  │   1  │  │   1  │         │
│  └──────┘  └──────┘  └──────┘         │
│  Success   Failed   Generating         │
└─────────────────────────────────────────┘
```

## Result Card Detail

```
┌─────────────────────────────────────────┐
│  Engine: Pollinations Flux Realism      │
├─────────────────────────────────────────┤
│                                         │
│          [Image Preview]                │
│               512x512                   │
│                                         │
│                              [⬇️ Down]  │
├─────────────────────────────────────────┤
│  Status: ✅ Success                     │
│  Response Time: 2.34s                   │
└─────────────────────────────────────────┘
```

## Button States

### Generate Button
```
Idle State:
┌──────────────────────────┐
│  ⚡ Test 5 Engines       │
└──────────────────────────┘

Generating State:
┌──────────────────────────┐
│  ⏱️ Testing 5 Engines... │
└──────────────────────────┘

Disabled State (no engines selected):
┌──────────────────────────┐
│  ⚡ Test 0 Engines       │  (grayed out)
└──────────────────────────┘
```

## User Flow Diagram

```
Start
  ↓
Click "Test Engines" (🧪 flask icon in toolbar)
  ↓
Dialog Opens
  ↓
┌─────────────────────────────────┐
│  1. Enter Test Prompt           │
│     (or use default)            │
└─────────────────────────────────┘
  ↓
┌─────────────────────────────────┐
│  2. Select Engines              │
│     • Click preset (Free Only)  │
│     • Or select individually    │
└─────────────────────────────────┘
  ↓
┌─────────────────────────────────┐
│  3. Click "Test X Engines"      │
└─────────────────────────────────┘
  ↓
┌─────────────────────────────────┐
│  4. Watch Real-Time Progress    │
│     • ⏱️ = Generating            │
│     • ✅ = Success               │
│     • ❌ = Failed                │
└─────────────────────────────────┘
  ↓
┌─────────────────────────────────┐
│  5. Review Results              │
│     • Compare quality           │
│     • Check response times      │
│     • Identify favorites        │
└─────────────────────────────────┘
  ↓
┌─────────────────────────────────┐
│  6. Download or Save            │
│     • Individual downloads      │
│     • Auto-saved to gallery     │
└─────────────────────────────────┘
  ↓
Done! Results in Gallery
```

## Interaction Patterns

### Selecting Engines

**Individual Selection:**
```
Click checkbox → Engine selected → Count updates
Click again → Engine deselected → Count updates
```

**Preset Selection:**
```
Click "Free Only" → All free engines selected
Click "Fast" → All fast engines selected
Click "Premium" → All premium engines (with keys) selected
```

### During Generation

**Status Updates:**
```
Initial: All marked as "Generating" (⏱️)
  ↓
As each completes:
  → Success: ✅ + image + response time
  → Error: ❌ + error message
```

### After Generation

**Result Interaction:**
```
Hover over result → Download button appears
Click download → Image saves locally
All results → Auto-saved to gallery
```

## Color Coding

### Status Colors
```
⏱️  Generating   → Blue (pulsing animation)
✅  Success      → Green
❌  Error        → Red
⏸️  Pending      → Gray
```

### Engine Categories
```
🌐  Free         → No badge or outline badge
⚡  Fast         → Lightning badge
✨  Quality      → Star badge
💰  Premium      → Currency badge + API indicator
```

## Responsive Behavior

### Desktop (> 1400px)
```
Results Grid: 3 columns
Engine List: Full sidebar
All controls visible
```

### Laptop (1024px - 1400px)
```
Results Grid: 2 columns
Engine List: Full sidebar
All controls visible
```

### Tablet (768px - 1024px)
```
Results Grid: 2 columns
Engine List: Scrollable
Compact controls
```

## Keyboard Shortcuts (Future)

```
Ctrl/Cmd + Enter  → Start testing
Ctrl/Cmd + A      → Select all engines
Ctrl/Cmd + D      → Deselect all
Ctrl/Cmd + 1-5    → Quick presets
Escape            → Close dialog
```

## Accessibility

### ARIA Labels
```
<button aria-label="Test 5 engines with current prompt">
<div role="status" aria-live="polite">Testing engines...</div>
<img alt="Result from Pollinations Flux engine">
```

### Focus Management
```
1. Dialog opens → Focus on prompt textarea
2. Tab → Navigate presets
3. Tab → Navigate engine list
4. Tab → Test button
5. During generation → Focus maintained
6. Results ready → Screen reader announces count
```

## Visual States Summary

| State | Icon | Color | Animation |
|-------|------|-------|-----------|
| Idle | - | Gray | None |
| Generating | ⏱️ | Blue | Pulse |
| Success | ✅ | Green | Fade in |
| Error | ❌ | Red | Shake |
| Disabled | - | Gray | Opacity 40% |

## Tips Displayed in UI

```
💡 Tip: Start with "Free Only" to test without API keys
💡 Tip: Use "Fast" preset for quick iterations
💡 Tip: Compare free vs premium to optimize costs
💡 Tip: Check Analytics for engine success rates
💡 Tip: All test results auto-saved to gallery
```

---

This visual guide helps developers and users understand the complete UI flow and interaction patterns of the Engine Testing Lab.
