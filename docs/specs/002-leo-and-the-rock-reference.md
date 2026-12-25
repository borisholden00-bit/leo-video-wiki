# Spec 002: *Leo and the Rock* — Series Reference Hub & Episode 1 Bible

- **Status:** Approved
- **Series Directory:** `series/leo-and-the-rock/`
- **Top-Level Templates Preserved:** `series-bible/` and `episodes/_template/` remain clean for future series
- **Source Analyzed:** `c:\Users\Boris\Downloads\episode-1-script-asset-bible.md`
- **Workflow Standard:** v2.1 ([001-video-production-workflow.md](001-video-production-workflow.md))

---

## 1. Goal & Non-Goals

### Goal
Establish a dedicated, reusable reference hub for **Leo and the Rock** containing:
1. A locked Series Bible (`series/leo-and-the-rock/bible/`) resolving Episode 1 visual, spatial, lighting, scale, and affirmative-phrasing gaps.
2. A v2.1-compliant Episode 1 blueprint (`series/leo-and-the-rock/episodes/ep-001/`) splitting macro beats into **9 single-action clips totaling exactly `28.0s`** with Keyframe-First prompts (`S01A`–`S03B`) and `PENDING_AUDIO_LOCK` stubs (`S04A`–`S05`).
3. An interactive **Leo & the Rock** reference section inside [wiki/index.html](../../wiki/index.html) featuring a Gap Audit Dashboard, Visual Asset Registry (hex swatches + proportional scale bars), Mermaid Top-Down World Map & 180° Axis, and 28.0s Sub-Shot Timeline.

### Non-Goals
- **No invented dialogue for Shots 4 & 5:** Kept strictly as `PENDING_AUDIO_LOCK` under Zero Script Drift until `Grayson Lakes Blvd.m4a` is imported and transcribed via `gemini-transcribe-1`.
- **No image or video rendering in this pass:** Documentation, schemas, and prompts only.
- **No local video generation:** Strictly disabled (`local_video_generation: false`).

---

## 2. Episode 1 Gap Audit Summary

| ID | Category | Status | Finding & Resolution |
|---|---|---|---|
| `GAP-01` | Script / Audio | `BLOCKING` | `Grayson Lakes Blvd.m4a` is missing from `episodes/ep-001/audio/`; `.SRT` timestamps exist only for Shot 3 (`11.8s–18.2s`). |
| `GAP-02` | Script / Dialogue | `PENDING_AUDIO_LOCK` | Shots 4 (`18.2s–23.5s`) and 5 (`23.5s–28.0s`) lack verbatim dialogue. Held as `PENDING_AUDIO_LOCK` (Zero Script Drift). |
| `GAP-03` | SFX Cues | `PENDING_AUDIO_LOCK` | SFX triggers locked only for Shot 3 (`13.2s` truck screech/jingle, `17.4s` boing). Shots 1, 2, 4, and 5 SFX cues queued post-audio import. |
| `GAP-04` | Timing & Action Rules | `RESOLVED_DEFAULT` | Source Prompts were 4.5s each (`13.5s` vs `18.2s` audio = **−4.7s deficit**) and Shot 3 had 2 distinct actions. Split into **9 single-action sub-shots totaling exact `28.0s`**. |
| `GAP-05` | Asset Registry | `RESOLVED_DEFAULT` | Added canonical IDs, exact hex codes, proportional scale ratios (`0.18x`–`6.0x`), Leo's scuffed slate-gray sneakers (`#6B7280`/`#F3F4F6`), turnaround paths, and stripped negative phrasing (`"zero accessories"`). |
| `GAP-06` | World Map & Lighting | `RESOLVED_DEFAULT` | Fixed contradictory shadow directions to one sun angle (`DAYLIGHT_ROBLOX_PASTEL`: `50°` upper-right-front → shadows screen-left-rear), added 3rd horizon landmark `LM_PARK_ARCHWAY`, and assigned N/S/E/W compass anchors. |
| `GAP-07` | Keyframe-First Prompts | `RESOLVED_DEFAULT` | Converted T2V-style prompts for `S01A`–`S03B` into v2.1 Start/End static PNG prompts (`gemini-nano-banana-3`) + motion-only Cloud I2V prompts (`gemini-omni-1.2-flash`), marking `S01B→S02A` as intentional Reveal Cut and `S03B` fleeing vector as `R→L`. |

---

## 3. Locked 9-Clip Sub-Shot Map (`28.0s` Exact Total)

| Sub-Shot | Timecode | Dur (s) | Status | Action / Line |
|---|---|---|---|---|
| `S01A` | `0.0–3.1s` | `3.1` | `LOCKED` | *"In my town, everyone gets a giant glowing pet..."* |
| `S01B` | `3.1–5.8s` | `2.7` | `LOCKED` | *"...except mine was a rock."* |
| `S02A` | `5.8–8.8s` | `3.0` | `LOCKED` | *"Everyone laughed."* (**Reveal Cut** to Rival & Fire Lion) |
| `S02B` | `8.8–11.8s` | `3.0` | `LOCKED` | *"Even my shoes got roasted."* |
| `S03A` | `11.8–15.8s` | `4.0` | `LOCKED (.SRT)` | *"Until one day, a runaway ice cream truck headed straight for the park!"* (Truck **L→R**) |
| `S03B` | `15.8–18.2s` | `2.4` | `LOCKED (.SRT)` | *"And every giant pet... RAN AWAY."* (Pets flee **R→L**) |
| `S04A` | `18.2–20.9s` | `2.7` | `PENDING_AUDIO_LOCK` | Provisional: Pebble glows icy-cyan & detaches from leash |
| `S04B` | `20.9–23.5s` | `2.6` | `PENDING_AUDIO_LOCK` | Provisional: Erupts into 20-ft `PEBBLE_Golem` |
| `S05` | `23.5–28.0s` | `4.5` | `PENDING_AUDIO_LOCK` | Provisional: Diamond Golem halts truck before `LM_PARK_ARCHWAY` |

---

## 4. Verification Criteria
- `series/leo-and-the-rock/bible/project_config.json` and `episodes/ep-001/04_prompts.json` parse cleanly with `local_video_generation: false`.
- Total shot duration sum in `04_prompts.json` equals exactly `28.0s`.
- Zero forbidden negative words (`no`, `not`, `without`, `don't`, `zero`) appear in any prompt string in `04_prompts.json`.
- Wiki **Leo & the Rock** section renders cleanly in Dark & Light modes with working Gap filters, hex swatches, scale ratio bars, Mermaid Top-Down World Map SVG (`umlLeoWorldMap`), zoom modal, and zero console errors.
