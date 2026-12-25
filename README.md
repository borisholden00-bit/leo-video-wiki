# AI Video Production Workflow & Visual Wiki

A minimal-tool, anti-drift AI filmmaking pipeline built from the **Strict AI Filmmaking & Spatial Continuity Ruleset (v2.0 → v2.1)**.

## Quick Links
- **Interactive Visual Wiki (4 UML Diagrams):** Open [wiki/index.html](wiki/index.html) directly in any browser (zero build step required).
- **Formal Specification (v2.1):** [docs/specs/001-video-production-workflow.md](docs/specs/001-video-production-workflow.md)
- **Agent Contracts (01–07):** [agents/](agents/)
- **Series Bible Templates (Reusable):** [series-bible/](series-bible/)
- **Episode Starter Template (Reusable):** [episodes/_template/](episodes/_template/)

## Series Reference Hubs
- **Leo and the Rock:** [series/leo-and-the-rock/](series/leo-and-the-rock/) ([Spec 002](docs/specs/002-leo-and-the-rock-reference.md) • [Episode 1 Gap Audit](series/leo-and-the-rock/episodes/ep-001/00_gap_audit.md) • Also viewable interactively inside [wiki/index.html](wiki/index.html))

## Minimal Tool Stack
1. **Antigravity Agents (0 external tools):** All 7 roles, spatial/continuity enforcement, prompt engineering, and multimodal Visual QA (Gate A & Gate B).
2. **Gemini Cloud API:** Static turnaround sheets & Start/End keyframes (`gemini-nano-banana-3`), `.SRT` alignment (`gemini-transcribe-1`), optional backup TTS (`gemini-3.8-flash-tts`) & music (`lyria-4`), and **cloud Start/End-frame I2V** (`gemini-omni-1.2-flash` / Veo 3.1).
3. **Local `ffmpeg`:** Clip concatenation, silent-tail trims, master VO muxing, and `.SRT`/`.ASS` karaoke caption burn-in.
4. **Your Voiceover (Primary):** Record your own `.m4a`/`.wav` narration and drop it into `episodes/ep-XXX/audio/` — Gemini TTS is only a backup.

> **Explicit Exclusion:** Local video generation is disabled in this workflow due to reliability issues in prior local tests.

## Starting a New Episode
1. Configure your active format preset (`short_9x16` default or `long_16x9`) in `series-bible/project_config.json`.
2. Fill out or reuse your recurring assets, zones, and lighting presets in `series-bible/`.
3. Copy `episodes/_template/` to `episodes/ep-001/`.
4. Drop your recorded voiceover (`master_vo.m4a` or `.wav`) into `episodes/ep-001/audio/` and run Agents `01` → `07` in sequence, respecting **Gate A** (Keyframe QA) and **Gate B** (Silent Clip QA) before assembly.
