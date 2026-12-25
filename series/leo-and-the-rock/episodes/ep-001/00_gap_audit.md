# Episode 1 — Gap Audit & Readiness Ledger (`00_gap_audit.md`)

Updated after **Gate 0 Audio Lock** (`master_vo.m4a` trimmed to exact **`35.20s`**).

---

## Summary Counts
- **Blocking (Phase A):** `0` *(All Phase A blockers cleared!)*
- **Phase B Note (Cloud I2V):** `GEMINI_API_KEY` not yet configured locally (required later when moving past Gate A to Cloud I2V).
- **SFX Detail Pending:** `1` (Non-blocking for Keyframes; final SFX sync during Assembly).
- **Resolved:** `6`

---

## Detailed Gap Table

| ID | Category | Status | Finding | Resolution |
|---|---|---|---|---|
| `GAP-01` | Audio & `.SRT` | `RESOLVED` | Uploaded master audio was `37.01s` raw; original draft assumed `28.0s` & lacked full `.SRT`. | Staged `audio/master_vo_raw.m4a`, trimmed `0.65s` lead-in + tail to exact **`35.20s`** `audio/master_vo.m4a`, and wrote complete 15-cue `audio/captions.srt`. |
| `GAP-02` | Script Dialogue | `RESOLVED` | Missing Rival line, Shots 4–5 verbatim lines, cheering crowd & Outro CTA. | All 11 verbatim shots locked in `01_script_lock.md` (`S01A`–`S05C`, exact sum `35.20s`). |
| `GAP-03` | SFX Cues | `PENDING_AUDIO_LOCK` | Only `13.2s` / `17.4s` (raw timestamps) were specified in draft; shifted to trimmed timeline (`12.55s`, `16.75s`). | Add final SFX cues for Golem transform (`S04B`), truck halt impact (`S05A`), and crowd cheer (`S05B`) before Agent 07 Assembly. |
| `GAP-04` | Pacing & Dual-Action | `RESOLVED` | Macro shots exceeded `5.0s` & Shot 3 had 2 distinct actions. | Split into **11 single-action clips** (`2.40s–4.35s`, exact `35.20s` total). |
| `GAP-05` | Asset Registry | `RESOLVED` | Missing hex codes, scale ratios, Leo's shoes, crowd quartet, negative phrasing. | Locked **10 canonical assets** (including `BG_TownCrowd`) with hex codes, scale ratios, affirmative descriptors, and turnaround sheets. |
| `GAP-06` | World Map & Lighting | `RESOLVED` | Contradictory shadow directions & missing 3rd landmark. | Locked `DAYLIGHT_ROBLOX_PASTEL` (`50°` upper-right-front → shadows screen-left-rear) and East horizon `LM_PARK_ARCHWAY`. |
| `GAP-07` | Prompts & Continuity | `RESOLVED` | T2V-style prompts & unstated cut/flee vectors. | Converted all 11 shots (`S01A`–`S05C`) into Keyframe-First Start/End + motion-only prompts in `04_prompts.json`. |
