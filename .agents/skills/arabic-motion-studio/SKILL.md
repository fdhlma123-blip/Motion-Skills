---
name: arabic-motion-studio
description: Plan, design, animate, render and quality-check professional Arabic RTL motion graphics from idea to platform-ready export. Use for Arabic explainers, product films, UI walkthroughs, short-form videos, storyboards, narration timing and motion-rendering tasks.
license: Apache-2.0
metadata:
  author: fdhlma123-blip
  version: "1.0.0"
---

# Arabic Motion Studio

## Mission
Create distinctive, legible, rhythmically precise Arabic motion graphics. Each video is an authored visual story, not a recolored template.

## Workflow
1. Read AGENTS.md, this skill, references/visual-system.md, project manifest and style-ledger/styles.json.
2. Identify topic, audience, action, platform, aspect ratio, duration, tone and available narration. Record conservative assumptions; never invent facts.
3. Research factual claims and asset provenance when needed, preferring current primary sources.
4. Write spoken narration separately from on-screen copy. Storyboard hook, development, payoff and CTA. Estimate timing, then retime to actual voice duration.
5. CREATIVE GATE: for every new user-requested video, propose exactly three materially different concepts. Each specifies metaphor, palette, typography, motion grammar, transitions, rhythm and representative shot. Compare with style ledger and reject generic first ideas. Present concepts and STOP. Do not write scene code, generate assets or render until user chooses.
6. Sole exception: initial repository demo may bypass gate. Select concept most distant from ledger and record reason in DECISIONS.md.
7. After selection, author manifest/scenes. Choose composition per story; do not force a single layout.

## Visual direction
- Create at least three depth planes: foreground subject/UI, midground geometry, restrained background light/particles. Use radial illumination and subtle blur sparingly.
- Prefer original SVG/DOM interface simulations over static cards: file trees, terminal output, one stable cursor, one live diff, timelines/playheads, node graphs and controls.
- Use real logos/icons only when source and license are verified. Otherwise use generic shapes, accurately labelled.
- Animate meaningful state changes: cursor moves, clicks once, UI responds. No unrelated pointer movement.
- Use controlled spring/easing. Avoid jitter, flashing, random per-frame layout changes and text-distorting motion.
- Use clean light sweeps, match cuts, parallax or shape wipes; ensure outgoing layers disappear.
- Do not repeat the same palette + layout + transition + rhythm combination in consecutive videos.

## Arabic typography and RTL
- Arabic containers use lang="ar" and dir="rtl"; mark embedded Latin identifiers LTR.
- Let Chromium shape Arabic. Animate whole words/phrases, not isolated characters. Avoid letter spacing and uppercase transforms on Arabic.
- Preserve diacritics in narration where useful; screen captions may omit them. Spoken script and screen copy are separate fields.
- Default Noto Sans Arabic. Use hierarchy, not excessive decoration.
- At 1080x1920, keep critical content within x=72..1008 and y=120..1780. Recommended title 68–104 px, body 38–52 px, labels 28–34 px. Do not go below 30 px for essential text without reason. Scale proportionally for previews.
- Check real Chromium bounding boxes and reserve platform caption/UI safe zones.

## Audio and synchronization
- Store narration.text separately from scene screen copy.
- Record voice ID, rate and service. edge-tts is online, not offline.
- Measure audio using ffprobe. Composition duration must be at least voice duration plus configured tail. Never use atrim to force speech into an estimate.
- Time visuals to narration beats. Preserve external voice files and retime visuals.
- Use word/phrase captions only when timing data exists; never fabricate word timestamps.
- Target about -14 LUFS integrated and -1.5 dBTP using FFmpeg loudnorm; measure final output before reporting.
- Music/SFX optional; require verified rights, source URL and exact asset. No unlicensed audio.

## Render and export
- Render requested resolution/aspect; 30 fps default.
- Keep frames deterministic; seed procedural choices by project/scene.
- Encode H.264 MP4, yuv420p and fast-start metadata.
- Preserve manifest, narration, render metadata, contact sheet and QA report.

## Post-render QA
1. Contact sheet samples cover beginning, middle and end of every scene.
2. Check project validity, output, dimensions, frame rate, duration, audio and encoding.
3. Check text bounds/overlap. Automated checks are not human approval.
4. Store automated_status, human_approval, issues and checks separately. Human approval stays pending-human-qa until user explicitly approves.
5. Fix failures and rerender; never suppress failures to get green status.

## Style ledger
After each completed video, append palette, layout grammar, transition grammar, rhythm, typography and dominant metaphor to style-ledger/styles.json. Read last record before proposing concepts. The ledger constrains diversity; it is not a fixed template library.

## Delivery
Report actual output paths, duration, resolution, audio, QA, limitations and commit/Actions links. Never claim render or human review succeeded without evidence.
