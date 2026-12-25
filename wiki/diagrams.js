/* Immutable Mermaid UML definitions & structured wiki data.
   Loaded as a classic script for full file:/// and HTTP compatibility. */

window.WORKFLOW_DIAGRAMS = {
  umlActivity: {
    id: "umlActivity",
    title: "UML 1 — End-to-End Swimlane Activity Diagram",
    subtitle: "Complete production flow from voiceover & script lock through Bible setup, Gate A Keyframe QA, Cloud I2V, Gate B Clip QA, and local FFmpeg assembly.",
    code: `flowchart TD
    subgraph USER["Lane 1: User & Audio Input"]
        U1["Record Master VO (.m4a or .wav)"]
        U2{"Approve Script Lock?"}
        U3["Review Final Episode (.mp4)"]
    end

    subgraph PREP["Lane 2: Pre-Production & Series Bible (Agents 01-04)"]
        A1["01 Showrunner: Lock Script at 2.5 WPS (3-5s shots)"]
        G_SRT["Gemini Cloud: gemini-transcribe-1 (.SRT)"]
        A2["02 Art Director: Asset Registry & Turnarounds"]
        A3["03 World Builder: World Map, 3+ Landmarks, 180 Axis"]
        A4["04 Continuity Supervisor: Vectors, 0.0s to End Handoffs (0 external tools)"]
    end

    subgraph GATEA["Lane 3: Keyframe-First & Gate A Loop"]
        A5A["05 Keyframe Engineer: Render Start & End PNGs (gemini-nano-banana-3)"]
        A6A["06 Visual QA Gatekeeper: Gate A Side-by-Side Inspection"]
        GA_DEC{"Gate A Verdict?"}
    end

    subgraph GATEB["Lane 4: Cloud I2V & Gate B Loop (NO Local Video Gen)"]
        A5B["05 Keyframe Engineer: Cloud Start/End I2V (gemini-omni-1.2-flash / Veo 3.1)"]
        A6B["06 Visual QA Gatekeeper: Gate B Silent Clip QA"]
        GB_DEC{"Gate B Verdict?"}
        OPT_I2V["Optional Cloud Adapter: Kling or Runway (User Approval)"]
    end

    subgraph MUX["Lane 5: Local Assembly (FFmpeg Only)"]
        A7["07 Assembly & Audio QA: Trim Tails, Mux VO, Burn Captions (Local FFmpeg)"]
        OUT["output/final_episode.mp4"]
    end

    U1 --> A1
    A1 --> G_SRT
    G_SRT --> A1
    A1 --> U2
    U2 -- "Revise" --> A1
    U2 -- "Approved" --> A2
    U2 -- "Approved" --> A3
    A2 --> A4
    A3 --> A4
    A4 --> A5A
    A5A --> A6A
    A6A --> GA_DEC
    GA_DEC -- "KEYFRAME_RETRY (max 3)" --> A5A
    GA_DEC -- "BIBLE_ESCALATION" --> A2
    GA_DEC -- "BIBLE_ESCALATION" --> A3
    GA_DEC -- "PASS" --> A5B
    A5B --> A6B
    A6B --> GB_DEC
    GB_DEC -- "I2V_RETRY (max 3)" --> A5B
    GB_DEC -- "ESCALATE (>3 fails)" --> OPT_I2V
    OPT_I2V --> A6B
    GB_DEC -- "PASS" --> A7
    A7 --> OUT
    OUT --> U3`
  },

  umlSequence: {
    id: "umlSequence",
    title: "UML 2 — Multi-Agent Sequence Diagram",
    subtitle: "Chronological artifact handoffs, API calls, and QA retry loops across the User, all 7 Antigravity agents, Gemini Cloud API, and Local FFmpeg.",
    code: `sequenceDiagram
    actor U as User
    participant A1 as 01 Showrunner
    participant A2 as 02 Art Director
    participant A3 as 03 World Builder
    participant A4 as 04 Continuity Sup
    participant A5 as 05 Keyframe Eng
    participant A6 as 06 Visual QA
    participant A7 as 07 Assembly QA
    participant GAPI as Gemini Cloud API
    participant FF as Local FFmpeg

    U->>A1: Master VO (.m4a/.wav) + brief
    A1->>GAPI: Transcribe audio (gemini-transcribe-1)
    GAPI-->>A1: captions.srt (word timestamps)
    A1-->>U: 01_script_lock.md (2.5 WPS, 3-5s shots)
    U-->>A1: Approve locked script

    par Build Series Bible & Spatial Map
        A1->>A2: Asset list from script
        A2->>GAPI: Generate turnaround sheets (nano-banana-3)
        GAPI-->>A2: Front/3-4/Side/Back PNGs
        A2-->>A4: asset_registry.md + turnarounds
    and
        A1->>A3: Scene locations from script
        A3-->>A4: 02_world_map.md (3+ landmarks, 180 axis)
    end

    Note over A4: Antigravity-only audit (0 external tools)
    A4->>A5: 03_continuity_log.md (vectors, 0.0s-End)

    rect rgb(30, 58, 95)
        Note over A5,A6: Gate A — Keyframe Verification Loop
        A5->>GAPI: Render Start & End PNGs (with turnaround refs)
        GAPI-->>A5: start.png + end.png
        A5->>A6: Inspect shot keyframes side-by-side
        alt Gate A FAIL (KEYFRAME_RETRY)
            A6-->>A5: Defect note & retry (max 3)
        else Gate A FAIL (BIBLE_ESCALATION)
            A6-->>A2: Fix ambiguous turnaround / asset v2
        else Gate A PASS
            A6-->>A5: Authorize Cloud I2V for shot
        end
    end

    rect rgb(55, 48, 92)
        Note over A5,A6: Gate B — Cloud I2V & Silent Clip QA Loop
        A5->>GAPI: Start/End I2V (gemini-omni-1.2-flash / Veo 3.1)
        GAPI-->>A5: Silent clip.mp4
        A5->>A6: Inspect vector, asset count, morphing
        alt Gate B FAIL (I2V_RETRY)
            A6-->>A5: Re-roll Cloud I2V (max 3)
        else Gate B PASS
            A6-->>A7: CLIP_APPROVED + trim_in/trim_out
        end
    end

    A7->>FF: Concat list.txt + master_vo + captions.srt
    FF-->>A7: output/final_episode.mp4
    A7-->>U: 06_assembly_plan.md + final delivery`
  },

  umlState: {
    id: "umlState",
    title: "UML 3 — Shot Lifecycle State Machine",
    subtitle: "Exact state transitions for every 3–5 second shot from initial script lock through QA retries, bible escalations, and final FFmpeg muxing.",
    code: `stateDiagram-v2
    [*] --> SCRIPT_LOCKED : Agent 01 locks 2.5 WPS beat

    SCRIPT_LOCKED --> CONTINUITY_LOCKED : Agent 04 validates axis & 0.0s-End
    CONTINUITY_LOCKED --> KEYFRAMES_DRAFT : Agent 05 renders Start/End PNGs

    KEYFRAMES_DRAFT --> GATE_A_QA : Send pair to Agent 06
    GATE_A_QA --> KEYFRAME_RETRY : Wardrobe, count, or landmark defect
    KEYFRAME_RETRY --> KEYFRAMES_DRAFT : Attempt <= 3 (patch prompt)

    GATE_A_QA --> BIBLE_ESCALATION : Source turnaround or zone flaw
    BIBLE_ESCALATION --> CONTINUITY_LOCKED : Agent 02/03 updates Bible v2

    GATE_A_QA --> KEYFRAMES_APPROVED : Gate A PASS

    KEYFRAMES_APPROVED --> I2V_RENDERING : Agent 05 calls Cloud I2V
    I2V_RENDERING --> GATE_B_QA : Silent clip.mp4 saved

    GATE_B_QA --> I2V_RETRY : Vector, dupe, or morph
    I2V_RETRY --> I2V_RENDERING : Attempt <= 3 (re-roll)

    GATE_B_QA --> ESCALATE_CLOUD_ADAPTER : Fails > 3 tries
    ESCALATE_CLOUD_ADAPTER --> GATE_B_QA : Kling/Runway render

    GATE_B_QA --> CLIP_APPROVED : Gate B PASS + trim window logged
    CLIP_APPROVED --> MUXED_FINAL : Agent 07 runs Local FFmpeg stitch
    MUXED_FINAL --> [*]`
  },

  umlArchitecture: {
    id: "umlArchitecture",
    title: "UML 4 — System Component & Tool Boundary Architecture",
    subtitle: "Minimal 3-tier tool stack separating internal Antigravity agents, the two core dependencies (Gemini Cloud API + Local FFmpeg), optional fallbacks, and the excluded local video gen layer.",
    code: `flowchart LR
    subgraph T1["Tier 1: Antigravity Internal (0 External Tools)"]
        AG1["01 Showrunner"]
        AG2["02 Art Director"]
        AG3["03 World Builder"]
        AG4["04 Continuity Supervisor"]
        AG5["05 Keyframe & Prompt Eng"]
        AG6["06 Visual QA Gatekeeper (Multimodal read_file)"]
        AG7["07 Assembly & Audio QA"]
        SB["Series Bible & Ruleset (Markdown + JSON)"]
    end

    subgraph T2["Tier 2: Minimal Core Dependencies (Only 2)"]
        subgraph GCLOUD["Gemini Cloud API Ecosystem"]
            M_IMG["Images: gemini-nano-banana-3"]
            M_SRT["Alignment: gemini-transcribe-1"]
            M_I2V["Cloud I2V: gemini-omni-1.2-flash / Veo 3.1"]
            M_OPT["Optional: gemini-3.8-flash-tts / lyria-4"]
        end
        FFMPEG["Local FFmpeg (Concat, Trim, Mux, Captions)"]
    end

    subgraph T3["Tier 3: User Input & Optional Fallbacks"]
        VO["User Recorded VO (.m4a / .wav — Primary)"]
        ALT_I2V["Optional Cloud I2V Fallback (Kling / Runway)"]
        NLE["Optional Manual NLE (CapCut / Premiere)"]
    end

    subgraph EXCLUDED["Explicitly Excluded"]
        LOCAL_VID["NO Local Video Generation (Disabled — Prior Reliability Failures)"]
    end

    VO --> AG1
    AG1 --> M_SRT
    AG1 -. "Backup only" .-> M_OPT
    AG2 --> M_IMG
    AG3 -. "Optional plate" .-> M_IMG
    AG4 --> SB
    AG5 --> M_IMG
    AG5 --> M_I2V
    AG5 -. "After 3 fails + approval" .-> ALT_I2V
    AG6 -. "Optional rubric" .-> GCLOUD
    AG7 --> FFMPEG
    AG7 -. "Optional polish" .-> NLE
    FFMPEG --> OUT["final_episode.mp4"]
    AG5 x--x|"Blocked"| LOCAL_VID`
  }
};

window.WORKFLOW_AGENTS = [
  {
    id: "01",
    name: "Showrunner / Script-Lock",
    tier: "gemini",
    tierLabel: "Gemini API",
    file: "agents/01-showrunner.md",
    trigger: "Start of episode with user VO or approved brief.",
    inputs: "Master VO (.m4a/.wav primary), optional script text & .SRT.",
    outputs: "01_script_lock.md + captions.srt",
    tools: ["Antigravity", "gemini-transcribe-1", "Optional: gemini-3.8-flash-tts"],
    rules: [
      "Zero script drift — never rewrite, paraphrase, add, or delete words.",
      "Calibrate strictly at 2.5 WPS (150 WPM) into 3–5s breath-aligned clips.",
      "Zero unrequested intro hooks, outro CTAs, or B-roll filler."
    ],
    failureMode: "Rejects lines exceeding 5s without a breath split or missing audio lock."
  },
  {
    id: "02",
    name: "Art Director / Asset Registry",
    tier: "gemini",
    tierLabel: "Gemini API",
    file: "agents/02-art-director.md",
    trigger: "After Script Lock or when a new recurring asset/variant appears.",
    inputs: "01_script_lock.md, style preset, series-bible/asset_registry.md.",
    outputs: "Updated asset_registry.md + Front/3/4/Side/Back turnaround PNGs.",
    tools: ["Antigravity", "gemini-nano-banana-3"],
    rules: [
      "Lock exact adjectives, hex color codes, wardrobe, and headcounts.",
      "Define scale ratios relative to hero (e.g., 0.25x, 1.8x, 6.0x).",
      "Store state variants as separate immutable entries (Base vs. Evolved)."
    ],
    failureMode: "Handles BIBLE_ESCALATION by bumping version (v1 -> v2) and re-rendering turnaround."
  },
  {
    id: "03",
    name: "World Builder / Spatial Layout",
    tier: "gemini",
    tierLabel: "Gemini API",
    file: "agents/03-world-builder.md",
    trigger: "After Script Lock identifies episode scene locations.",
    inputs: "Scene locations, series-bible/world_zones.md, lighting_presets.md.",
    outputs: "02_world_map.md (top-down zone map + 180° axis + lighting card).",
    tools: ["Antigravity", "Optional: gemini-nano-banana-3 zone plate"],
    rules: [
      "Define road/space geometry, weather, and ≥3 permanent landmarks.",
      "Assign N/S/E/W compass anchors so locations persist across episodes.",
      "Lock one Lighting Preset Card (shadow angle, Kelvin, sky) per scene."
    ],
    failureMode: "Handles BIBLE_ESCALATION when landmarks shift or lack compass lock."
  },
  {
    id: "04",
    name: "Continuity Supervisor",
    tier: "internal",
    tierLabel: "Antigravity Only",
    file: "agents/04-continuity-supervisor.md",
    trigger: "After Agents 01, 02, and 03 finalize episode setup.",
    inputs: "01_script_lock.md, asset_registry.md, 02_world_map.md.",
    outputs: "03_continuity_log.md ([CONTINUITY & MOMENTUM LOG]).",
    tools: ["Antigravity Only (0 external tools)"],
    rules: [
      "Enforce 180° camera side and matching L→R / R→L vectors across cuts.",
      "Inherit ≥2 permanent landmarks per shot relative to camera angle.",
      "Lock 0.0s → End anchors, 1 continuous action/clip, affirmative phrasing only."
    ],
    failureMode: "Blocks Agent 05 if any negative word, axis flip, or dual action slips through."
  },
  {
    id: "05",
    name: "Keyframe & Prompt Engineer",
    tier: "gemini",
    tierLabel: "Gemini API",
    file: "agents/05-keyframe-prompt-engineer.md",
    trigger: "Phase A after Continuity Log; Phase B ONLY after Gate A PASS.",
    inputs: "03_continuity_log.md, turnaround PNGs, 02_world_map.md, project_config.json.",
    outputs: "04_prompts.json, start.png, end.png, silent clip.mp4.",
    tools: ["Antigravity", "gemini-nano-banana-3", "Cloud I2V: gemini-omni-1.2-flash / Veo 3.1"],
    rules: [
      "Keyframe-first: generate Start & End PNGs before spending I2V credits.",
      "Use motion-only prompts in Phase B (never re-describe static outfits).",
      "NO local video generation; optional Kling/Runway only after approval."
    ],
    failureMode: "Logs attempt # and defect fix on KEYFRAME_RETRY or I2V_RETRY."
  },
  {
    id: "06",
    name: "Visual QA Gatekeeper",
    tier: "internal",
    tierLabel: "Antigravity Only",
    file: "agents/06-visual-qa-gatekeeper.md",
    trigger: "Gate A (after Start/End PNGs) & Gate B (after silent clip.mp4).",
    inputs: "Keyframes or silent clips vs. 03_continuity_log.md & Asset Registry.",
    outputs: "05_qa_report.md (PASS / RETRY / ESCALATE verdicts + trim windows).",
    tools: ["Antigravity multimodal read_file", "Optional: gemini-decision-2"],
    rules: [
      "Gate A checks wardrobe, exact count, scale ratio, ≥2 landmarks, lighting, pose.",
      "Gate B checks vector lock, zero morphing/duplication, single motion, tail trims.",
      "Enforce max 3 retries before escalating to Bible v2 or optional cloud adapter."
    ],
    failureMode: "Prevents defective keyframes from burning I2V credits or reaching final cut."
  },
  {
    id: "07",
    name: "Assembly & Audio QA",
    tier: "ffmpeg",
    tierLabel: "Local FFmpeg",
    file: "agents/07-assembly-audio-qa.md",
    trigger: "Only after all episode shots are CLIP_APPROVED in Gate B.",
    inputs: "Approved silent clips, master_vo.m4a/.wav, captions.srt, optional SFX/music.",
    outputs: "06_assembly_plan.md, output/list.txt, output/final_episode.mp4.",
    tools: ["Antigravity", "Local FFmpeg", "Optional: lyria-4 music"],
    rules: [
      "Trim silent tails and frozen end frames logged by Gate B.",
      "Keep master VO verbatim (duration match within ±0.1s).",
      "Burn karaoke .SRT/.ASS (9:16) or attach clean lower-third .SRT (16:9)."
    ],
    failureMode: "Checks zero black frames, seam pops, lipsync, and SFX hits (±2 frames)."
  }
];

window.WORKFLOW_FILES = [
  { path: "README.md", role: "Quick-start guide and overview of the minimal tool stack.", tag: "Root" },
  { path: "docs/specs/001-video-production-workflow.md", role: "Formal v2.1 specification, ruleset, presets, and data contracts.", tag: "Spec" },
  { path: "wiki/index.html", role: "Zero-build standalone visual wiki with 4 interactive UML diagrams.", tag: "Wiki" },
  { path: "agents/01-showrunner.md", role: "Agent 01 contract: 2.5 WPS verbatim script lock + .SRT alignment.", tag: "Agent" },
  { path: "agents/02-art-director.md", role: "Agent 02 contract: Asset Registry, hex codes, scale ratios, turnarounds.", tag: "Agent" },
  { path: "agents/03-world-builder.md", role: "Agent 03 contract: N/S/E/W landmarks, 180° axis, lighting preset cards.", tag: "Agent" },
  { path: "agents/04-continuity-supervisor.md", role: "Agent 04 contract: Antigravity-only vectors & 0.0s → End handoffs.", tag: "Agent" },
  { path: "agents/05-keyframe-prompt-engineer.md", role: "Agent 05 contract: Start/End PNGs + motion-only Cloud I2V (no local gen).", tag: "Agent" },
  { path: "agents/06-visual-qa-gatekeeper.md", role: "Agent 06 contract: Gate A & Gate B multimodal QA with retry routing.", tag: "Agent" },
  { path: "agents/07-assembly-audio-qa.md", role: "Agent 07 contract: Local FFmpeg stitch, tail trims, VO mux & captions.", tag: "Agent" },
  { path: "series-bible/project_config.json", role: "Active format preset (short_9x16 / long_16x9) and tool guardrails.", tag: "Bible" },
  { path: "series-bible/asset_registry.md", role: "Immutable recurring characters, props, scale ratios & state variants.", tag: "Bible" },
  { path: "series-bible/world_zones.md", role: "Persistent top-down zone maps with N/S/E/W landmark anchors.", tag: "Bible" },
  { path: "series-bible/lighting_presets.md", role: "Canonical DAYLIGHT_SUNNY, GOLDEN_HOUR & TWILIGHT_NEON cards.", tag: "Bible" },
  { path: "episodes/_template/01_script_lock.md", role: "Copyable verbatim shot timing table & SFX cue sheet.", tag: "Template" },
  { path: "episodes/_template/02_world_map.md", role: "Episode scene blueprint, depth layers & 180° axis declaration.", tag: "Template" },
  { path: "episodes/_template/03_continuity_log.md", role: "Continuity & momentum handoff ledger + pre-flight audit.", tag: "Template" },
  { path: "episodes/_template/04_prompts.json", role: "Structured JSON schema for paired keyframes & Cloud I2V prompts.", tag: "Template" },
  { path: "episodes/_template/05_qa_report.md", role: "Gate A & Gate B inspection tables + retry defect ledger.", tag: "Template" },
  { path: "episodes/_template/06_assembly_plan.md", role: "Local FFmpeg stitch commands, list.txt & delivery QA checklist.", tag: "Template" }
];

window.FORMAT_PRESETS = {
  short_9x16: {
    key: "short_9x16",
    label: "9:16 Short-Form (Default)",
    aspect: "9:16 Vertical",
    resolution: "1080×1920 @ 30 fps",
    duration: "30–90 s (8–22 shots)",
    batching: "Single Episode",
    captions: "Karaoke word-by-word (.SRT / .ASS burn-in)",
    safeMargin: "260 px bottom safe margin",
    ffmpegCmd: 'ffmpeg -f concat -safe 0 -i output/list.txt -i "audio/master_vo.m4a" -vf "subtitles=audio/captions.srt:force_style=\'Alignment=2,MarginV=120,FontSize=20\'" -map 0:v -map 1:a -c:v libx264 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest output/final_episode.mp4',
    configSnippet: `{
  "active_preset": "short_9x16",
  "aspect_ratio": "9:16",
  "width": 1080,
  "height": 1920,
  "fps": 30,
  "caption_style": "karaoke_word_by_word",
  "caption_burn_in": true,
  "primary_vo_source": "user_recorded",
  "local_video_generation": false
}`
  },
  long_16x9: {
    key: "long_16x9",
    label: "16:9 Long-Form (Preset)",
    aspect: "16:9 Horizontal",
    resolution: "1920×1080 @ 24 fps",
    duration: "3–12 min (chapter-batched)",
    batching: "By Chapter / Scene",
    captions: "Clean lower-third .SRT (soft or burned-in)",
    safeMargin: "72 px bottom safe margin",
    ffmpegCmd: 'ffmpeg -f concat -safe 0 -i output/list.txt -i "audio/master_vo.m4a" -i "audio/captions.srt" -map 0:v -map 1:a -map 2:s -c:v libx264 -pix_fmt yuv420p -c:a aac -b:a 192k -c:s mov_text -shortest output/final_episode.mp4',
    configSnippet: `{
  "active_preset": "long_16x9",
  "aspect_ratio": "16:9",
  "width": 1920,
  "height": 1080,
  "fps": 24,
  "caption_style": "clean_lower_third",
  "caption_burn_in": false,
  "primary_vo_source": "user_recorded",
  "local_video_generation": false
}`
  }
};
