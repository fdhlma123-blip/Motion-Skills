# Motion Skills — Arabic Motion Studio

Agent-operated Arabic RTL motion graphics. Browser-native SVG/HTML scenes render frame-by-frame in headless Chromium, FFmpeg encodes the MP4, optional edge-tts generates narration, and GitHub Actions performs cloud rendering.

Quick start (Node 22+ and FFmpeg):
    npm install
    npm run video -- --project projects/demo/project.json

Cloud: Actions → Arabic Motion Demo → Run workflow. Download arabic-motion-demo artifact.

Outputs: dist/<project-id>/video.mp4, render.json, contact-sheet.jpg, visual-qa.json and QA screenshots.

Limitations: edge-tts is an online service; font package installs at build time; automated QA is not human approval. This is a focused renderer, not a full nonlinear editor.
