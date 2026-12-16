# Engineering decisions — 2026-12-16

## Engine
Decision: browser-native HTML/SVG + Playwright + FFmpeg.
Alternatives: Remotion, Motion Canvas, Manim.
Reason: Remotion's current terms describe a proprietary license, not OSI open source. Motion Canvas is MIT but adds a separate scene runtime. Chromium gives native Arabic shaping and deterministic DOM/SVG rendering with a small dependency surface.
Trade-off: focused renderer, not a full nonlinear editor or 3D engine.

## Audio
Decision: optional edge-tts or user-supplied voice. Measure audio duration and extend composition; never trim narration.
Reason: Arabic neural voices without a paid API key. It is online and Microsoft's service/voice terms apply.

## Fonts
Decision: Noto Sans Arabic npm package, installed at build time. Avoid remote font CDN and committed binary assets.

## Demo concept
Decision: luminous protocol observatory with radial depth, fine particles and signal path. Alternatives: editorial kinetic typography, warm paper infographic, tactile product stage. The style ledger was empty; this demonstrates depth and systems storytelling. Automatic selection is allowed only for this first demo. Future requests must pass the three-concept gate.

## Export
Default 9:16, 1080x1920, 30 fps. CI demo uses 720x1280 at 24 fps to reduce runtime. Manifest overrides format.

## QA
Report automated-pass/fail separately. human_approval remains pending-human-qa because geometry checks cannot judge storytelling, pacing, pronunciation or suitability.
