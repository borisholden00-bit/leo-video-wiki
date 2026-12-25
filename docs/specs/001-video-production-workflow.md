# Spec 001: Minimal-Tool AI Video Production Workflow & Visual Wiki (v2.1)

- **Status:** Approved
- **Supersedes / Extends:** `ai-video-production-ruleset-workflow-v2-0.md` (v2.0)
- **Workspace:** `e:\Matthew`
- **Active Format Default:** `short_9x16` (configurable to `long_16x9` via `series-bible/project_config.json`)

---

## 1. Goal & Non-Goals

### Goal
Establish a strict, repeatable, **minimal-tool** AI video production pipeline backed by:
1. A standalone, zero-build-step interactive **Workflow Wiki** (`wiki/index.html`) featuring 4 rendered UML diagrams.
2. **7 specialized agent contracts** (`agents/`) preserving 100% of v2.0 rules while closing linear-workflow gaps via explicit **Visual QA Gates** and retry loops.
3. Reusable **Series Bible** (`series-bible/`) and **Episode Starter Templates** (`episodes/_template/`) supporting both `9:16` vertical short-form and `16:9` horizontal long-form presets.

### Non-Goals & Explicit Guardrails
- **NO local video generation:** Excluded explicitly due to reliability and quality failures in prior local tests. All Image-to-Video (I2V) synthesis executes via cloud API.
- **No multi-SaaS sprawl:** No mandatory subscriptions to CapCut, Premiere, Midjourney, or ElevenLabs.
- **No web build step or framework:** The wiki runs directly via `file:///` or any static HTTP server using plain HTML/CSS/JS + Mermaid.js.
- **No episode rendering in this scaffold:** This deliverable establishes governance, agents, templates, and documentation only.

---

## 2. Core Production Ruleset (v2.1 — 100% v2.0 Preserved)

### A. Script Fidelity & Pacing
- **Zero Script Drift:** Never rewrite, paraphrase, add, or delete spoken lines unless explicitly authorized. Map visuals 1:1 to exact spoken words.
- **Timing Calibration:** Calculate clip durations at **2.5 words per second (150 WPM)**. Segment shots into **3-to-5-second clips** aligned with natural breath pauses.
- **No Unrequested Filler:** Do not invent intro hooks, outro CTAs, transition clips, or extra B-roll scenes.

### B. Spatial Geography & Set Lock (Anti-Morphing)
- **Master Set Blueprint (`[WORLD MAP]`):** Define road/space width, lane markings or floor boundaries, weather, time of day, and **at least 3 permanent background landmarks** before prompting.
- **Landmark Inheritance:** Every shot prompt must include **at least 2 permanent landmarks** positioned relative to the camera angle so the street/set cannot morph across cuts.
- **Constant Lighting & Atmosphere:** Lock light sources, shadow direction, and color temperature across every cut in a scene using a Lighting Preset Card.

### C. Screen Direction & 180-Degree Axis Lock
- **Axis of Action:** Keep all cameras on the same side of the action line unless an explicit on-axis bridge shot is scripted.
- **Explicit Vector Trajectories:** Always state exact screen direction (e.g., *"moving from screen-left to screen-right"*) and orientation (e.g., *"passenger-side profile visible"*).
- **Cross-Cut Trajectory Matching:** Moving subjects must preserve their left-to-right or right-to-left vector across consecutive cuts.

### D. Inter-Shot Physics & Momentum Handoffs
- **Start-State (`0.0s`) & End-State (`End`) Anchors:** Every prompt must define exact position, distance, and pose at `0.0s` (matching the previous shot's final frame), the single continuous physical action, and the exact end frame state.
- **Affirmative Visuals Only:** Never use negative phrasing (`"no"`, `"not"`, `"without"`, `"don't"`). Describe only what is physically visible in the frame.
- **One Action Per Clip:** Limit each 3–5 second clip to strictly one continuous physical motion.

### E. Series Bible & Multi-Episode Consistency
- **Character & Prop Turnaround Sheets:** Render static reference images for every recurring asset on a neutral background (**Front, 3/4 Profile, Side, and Back** views).
- **Scale Ratio Locks:** Lock relative proportions against the hero (e.g., *Pebble = 0.25x Leo's height; Fire Lion = 1.8x Leo's height; Diamond Golem = 6.0x Leo's height*).
- **State Variant Entries:** Track alternate forms as separate immutable registry entries (e.g., `Pebble_Base` vs. `Pebble_Golem_Form`).
- **Top-Down Zone Maps:** Assign **North / South / East / West** landmark anchors to every recurring location (*Main Avenue*, *Town Park*, *School Plaza*) so buildings, trees, and lamp styles remain fixed across episodes.
- **Lighting Preset Cards:** Store canonical time-of-day cards (`DAYLIGHT_SUNNY`, `GOLDEN_HOUR`, `TWILIGHT_NEON`) containing exact shadow angle, color temperature, and sky description.

### F. Visual QA Gates & Retry Loops *(New in v2.1)*
- **Gate A — Static Keyframe QA (Before I2V Credits Are Spent):** Inspect `start.png` and `end.png` side-by-side against the Asset Registry, World Map (≥2 landmarks), Lighting Preset, and previous shot's end frame. On failure, route back to Agent 5 (`KEYFRAME_RETRY`) or Agent 2/3 if the underlying reference asset/zone is flawed (`BIBLE_ESCALATION`).
- **Gate B — Silent Clip QA (Before Local Assembly):** Inspect rendered silent `.mp4` clip for exact asset count (zero duplicated avatars), preserved screen vector, zero morphing, and smooth `0.0s → End` momentum. On failure, re-roll cloud I2V (`I2V_RETRY`, max 3 attempts before escalating prompt simplification to Agent 4/5).

---

## 3. Format Presets (`series-bible/project_config.json`)

| Parameter | `short_9x16` (Default) | `long_16x9` (Preset) |
|---|---|---|
| Aspect Ratio | `9:16` vertical | `16:9` horizontal |
| Target Resolution | `1080x1920` (30 fps) | `1920x1080` (24 or 30 fps) |
| Pacing Target | 2.5 WPS (150 WPM) | 2.5 WPS (150 WPM), relaxed chapter pauses |
| Clip Length | 3–5 s (strict breath-aligned) | 3–5 s (batched per scene/chapter) |
| Typical Episode Length | 30–90 s (8–22 shots) | 3–12 min (chapter-batched shots) |
| Caption Style | Karaoke word-by-word `.SRT`/`.ASS` burn-in | Clean lower-third `.SRT` or burned-in optional |
| Primary Voiceover | User-recorded `.m4a`/`.wav` | User-recorded `.m4a`/`.wav` |
| Backup TTS | Gemini `gemini-3.8-flash-tts` | Gemini `gemini-3.8-flash-tts` |

---

## 4. Minimal 3-Tier Tool Boundary Matrix

| Tier | Category | Components | Role |
|---|---|---|---|
| **Tier 1** | **Antigravity Internal** (0 external tools) | 7 Agent Prompts, Continuity Supervisor, Ruleset Validation, Multimodal `read_file` Visual QA | Orchestration, prompt synthesis, spatial/vector verification, keyframe & clip QA |
| **Tier 2** | **Core Minimal Dependencies** (Only 2) | **1. Gemini Cloud API** (`gemini-nano-banana-3` images, `gemini-transcribe-1` `.SRT`, `gemini-omni-1.2-flash` / Veo 3.1 cloud I2V, optional `gemini-3.8-flash-tts` & `lyria-4`)<br>**2. Local `ffmpeg`** | Media synthesis, verbatim `.SRT` alignment, cloud I2V, local concat/mux/trim/caption burn-in |
| **Tier 3** | **User Input & Optional Fallbacks** | User VO Recording (primary), Optional Cloud I2V Adapter (Kling / Runway), Optional NLE (CapCut / Premiere) | Human narration input; swappable cloud fallback or manual final polish |
| **Excluded** | **Explicitly Disabled** | Local Video Generation (e.g., local diffusion/I2V models) | Disabled due to reliability and quality issues in prior tests |

---

## 5. Multi-Agent Contracts (7 Agents)

| # | Agent | Contract File | Tools | Primary Output |
|---|---|---|---|---|
| 1 | Showrunner / Script-Lock | `agents/01-showrunner.md` | Antigravity + Gemini `gemini-transcribe-1` (optional `gemini-3.8-flash-tts`) | `01_script_lock.md` |
| 2 | Art Director / Asset Registry | `agents/02-art-director.md` | Antigravity + Gemini `gemini-nano-banana-3` | `series-bible/asset_registry.md` + turnaround PNGs |
| 3 | World Builder / Spatial Layout | `agents/03-world-builder.md` | Antigravity (+ optional Gemini Image zone plate) | `02_world_map.md` |
| 4 | Continuity Supervisor | `agents/04-continuity-supervisor.md` | **Antigravity Only (0 external tools)** | `03_continuity_log.md` |
| 5 | Keyframe & Prompt Engineer | `agents/05-keyframe-prompt-engineer.md` | Antigravity + Gemini `gemini-nano-banana-3` + `gemini-omni-1.2-flash` / Veo 3.1 | `04_prompts.json`, `start.png`, `end.png`, `clip.mp4` |
| 6 | Visual QA Gatekeeper | `agents/06-visual-qa-gatekeeper.md` | Antigravity multimodal `read_file` (+ optional `gemini-decision-2`) | `05_qa_report.md` (Pass / Retry routing) |
| 7 | Assembly & Audio QA | `agents/07-assembly-audio-qa.md` | Antigravity + Local `ffmpeg` (+ optional `lyria-4`) | `06_assembly_plan.md`, `list.txt`, `final_episode.mp4` |

---

## 6. Workspace Layout & Data Contracts

```text
e:\Matthew\
├── README.md
├── docs/specs/001-video-production-workflow.md   # This spec (v2.1)
├── wiki/                                         # Zero-build interactive wiki + 4 UML diagrams
│   ├── index.html
│   ├── styles.css
│   ├── diagrams.js
│   └── app.js
├── agents/                                       # Reusable system prompts & contracts (01–07)
├── series-bible/                                 # Persistent cross-episode source of truth
│   ├── project_config.json                       # Active preset (9:16 / 16:9), tool locks
│   ├── asset_registry.md                         # Canonical assets, hex codes, scale ratios, variants
│   ├── world_zones.md                            # Top-down N/S/E/W zone maps
│   └── lighting_presets.md                       # DAYLIGHT_SUNNY, GOLDEN_HOUR, TWILIGHT_NEON
└── episodes/
    └── _template/                                # Copy to episodes/ep-001/ to start an episode
        ├── 01_script_lock.md                     # Verbatim 2.5 WPS shot table + SFX cues
        ├── 02_world_map.md                       # Episode scene map + 180° axis lock
        ├── 03_continuity_log.md                  # Vectors, landmarks, 0.0s -> End handoffs
        ├── 04_prompts.json                       # Start/End image + motion-only I2V prompts
        ├── 05_qa_report.md                       # Gate A & Gate B results + retry ledger
        ├── 06_assembly_plan.md                   # FFmpeg stitch, tail trim, caption & sync checklist
        ├── audio/                                # User VO (.m4a/.wav), .SRT, optional SFX/music
        ├── shots/                                # Per-shot folders (S01/start.png, end.png, clip.mp4)
        └── output/                               # list.txt, captions.ass, final_episode.mp4
```

---

## 7. Local FFmpeg Assembly Reference

Standard stitch & audio mux (from v2.0 ruleset):
```bash
ffmpeg -f concat -safe 0 -i output/list.txt -i "audio/master_vo.m4a" -map 0:v -map 1:a -c:v copy -shortest output/final_episode.mp4
```

With caption burn-in and `9:16` / `16:9` safe re-encode (when trimming silent tails or burning `.SRT`/`.ASS` karaoke captions):
```bash
ffmpeg -f concat -safe 0 -i output/list.txt -i "audio/master_vo.m4a" -vf "subtitles=audio/captions.srt" -map 0:v -map 1:a -c:v libx264 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest output/final_episode.mp4
```

---

## 8. Acceptance Criteria & Verification Plan
- **Complete v2.0 Fidelity:** Every rule from `ai-video-production-ruleset-workflow-v2-0.md` is represented across the spec, agent files, templates, and wiki.
- **Tool Guardrails Enforced:** User VO is marked primary, Gemini TTS optional, and **local video generation is explicitly excluded** in `project_config.json`, spec, agents, and UML 4.
- **Valid Structured Templates:** `series-bible/project_config.json` and `episodes/_template/04_prompts.json` parse as valid JSON.
- **Wiki Visual & Interactive Check:** Open `wiki/index.html` in the browser and verify zero console errors, all 4 Mermaid UML diagrams render as clean SVGs (no syntax errors), Dark/Light theme toggle re-renders diagrams properly, `9:16` / `16:9` switcher updates values live, Agent tier filters work, and the zoom/fullscreen modal works.
