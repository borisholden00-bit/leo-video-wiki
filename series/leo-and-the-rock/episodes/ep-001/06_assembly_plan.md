# Episode 1 — Assembly & Audio QA Plan (`06_assembly_plan.md`)

- **Format Preset:** `short_9x16` (`1080x1920 @ 30 fps`, H.264 `yuv420p`)
- **Master Audio:** `audio/master_vo.m4a` (`35.20s` trimmed exact, 48 kHz stereo AAC 192 kbps)
- **Captions:** `output/captions.ass` (15 synced bold cues above `260px` bottom safe margin; distinct gold highlight for Rival & Crowd)
- **Clean Master (no burned captions):** `output/final_ep001_clean.mp4`
- **Final Captioned Cut:** `output/final_ep001.mp4` (mirrored to `wiki/assets/leo/final_ep001.mp4`)

## Final Delivery Checklist (Agent 07)
- [x] All 11 clips (`S01A`–`S05C`) marked `PASS` in Gate B (`05_qa_report.md`).
- [x] Time-fitted & Lanczos-upscaled (`720×1280 24fps` → `1080×1920 30fps`) with exact `+0.45s` clone hold on `S05C` so `-shortest` preserves the complete `35.20s` voiceover.
- [x] Muxed with `master_vo.m4a` (`final_ep001_clean.mp4`).
- [x] Burned styled `.ASS` captions (`final_ep001.mp4`).
- [x] Final `ffprobe` & visual frame inspection queued.
