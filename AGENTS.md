# Agent operating guide

Read .agents/skills/arabic-motion-studio/SKILL.md before video work. Run npm install && npm run video -- --project projects/demo/project.json. Requires Node 22+ and FFmpeg; Actions supplies the cloud runner.

Rules:
- Every new user video: present exactly three materially different concepts, then STOP before scene-code authoring until the user chooses.
- The initial repository demo is the sole exception, documented in DECISIONS.md.
- Keep spoken narration separate from screen copy. Measure actual audio duration; never hard-trim speech.
- Arabic uses lang=ar and dir=rtl. Animate words/phrases, not isolated Arabic characters.
- Update style-ledger/styles.json after each completed video; avoid repeating the previous palette/layout/transition/rhythm.
- Document all external assets and licenses in SOURCES.md. No unlicensed music or SFX.
- Automated QA is not human approval; human_approval remains pending-human-qa.

Commands: npm install; npm run video -- --project projects/demo/project.json; npm run qa -- --project projects/demo/project.json; python scripts/generate_voiceover.py --project projects/demo/project.json; npm run validate.
No phone-local Node, browser or FFmpeg is required for cloud rendering.
