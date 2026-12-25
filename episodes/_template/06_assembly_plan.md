# Episode `ep-XXX` — Assembly & Audio QA Plan (`06_assembly_plan.md`)

- **Producer / Agent:** Agent 07 (Assembly & Audio QA — Local `ffmpeg`)
- **Active Format Preset:** `short_9x16` (`1080x1920`, karaoke burn-in) *(or `long_16x9` `1920x1080`)*
- **Master Audio:** `audio/master_vo.m4a`
- **Captions:** `audio/captions.srt` *(optional styled `output/captions.ass`)*
- **Optional Music:** *(None or `audio/bg_music.mp3` generated via `lyria-4`)*

---

## 1. Concat List (`output/list.txt`)
```text
file '../shots/S01/clip.mp4'
file '../shots/S02/clip.mp4'
```

## 2. Local FFmpeg Assembly Commands

**A. Fast stream-copy mux (no re-encode, matching v2.0 ruleset):**
```bash
ffmpeg -f concat -safe 0 -i output/list.txt -i "audio/master_vo.m4a" -map 0:v -map 1:a -c:v copy -shortest output/final_episode.mp4
```

**B. Burn-in `.SRT`/`.ASS` captions + clean H.264 export:**
```bash
ffmpeg -f concat -safe 0 -i output/list.txt -i "audio/master_vo.m4a" -vf "subtitles=audio/captions.srt" -map 0:v -map 1:a -c:v libx264 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest output/final_episode.mp4
```

## 3. Final Delivery QA Checklist
- [ ] Every clip in `list.txt` is marked `PASS` in Gate B (`05_qa_report.md`).
- [ ] Silent tails and frozen end frames trimmed cleanly.
- [ ] `final_episode.mp4` duration matches `master_vo` within `±0.1s`.
- [ ] Zero black frames, seam glitches, or audio pops between cuts.
- [ ] Lipsync / visual beat hits match exact spoken words.
- [ ] SFX hits align within `±2 frames` of visual impact/dust cues.
- [ ] Captions sit inside safe margins for active preset (`9:16` / `16:9`).
