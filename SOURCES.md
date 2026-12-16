# Sources, licenses, reuse record

Research checked 2026-12-16. No third-party source files were copied.

| Source | URL | License / terms | Why selected / reuse |
|---|---|---|---|
| Agent Skills spec | https://github.com/agentskills/agentskills | Apache-2.0 code; docs license as stated upstream | Portable skill folder, YAML metadata, progressive disclosure (ideas). |
| Remotion Arabic text skill | https://github.com/remotion-dev/remotion/tree/main/packages/skills/skills/remotion-markup | Remotion repository terms; no source copied | RTL, shaping, word-level animation guidance (ideas). |
| Remotion license | https://www.remotion.dev/docs/terms | Proprietary Remotion License; free tier subject to eligibility/conditions | Evaluated; not bundled as open-source engine. |
| Motion Canvas | https://github.com/motion-canvas/motion-canvas | MIT upstream; check dependencies individually | Evaluated alternative; no code copied. |
| edge-tts | https://github.com/rany2/edge-tts | LGPL-3.0-or-later main library; MIT only for SRT helper identified upstream | Optional CLI usage; no code copied. Microsoft voice/service terms are separate. |
| FFmpeg filters | https://ffmpeg.org/ffmpeg-filters.html | LGPL core; optional GPL components depend on build | Encoding and EBU R128 loudnorm invocation. |
| Noto Sans Arabic | https://github.com/google/fonts/tree/main/ofl/notosansarabic | SIL Open Font License 1.1 | Installed npm dependency; font binaries not committed. |
| Playwright | https://github.com/microsoft/playwright | Apache-2.0 | Headless Chromium rendering and geometry QA APIs. |
| GitHub Actions | https://docs.github.com/actions | GitHub product/service terms | Hosted runner and artifact workflow patterns. |

## Asset provenance
Demo uses original CSS/SVG primitives. No stock footage, music, third-party SFX, brand logos or external icon packs. No verified universally redistributable Arabic music/SFX pack was established, so none is included. Re-check exact dependency and asset licenses before vendoring.
