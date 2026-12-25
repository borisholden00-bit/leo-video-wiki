/* Leo and the Rock — Series Reference Data & Top-Down World Map UML
   Classic script (no ES modules, no local fetch) for file:/// compatibility. */

window.WORKFLOW_DIAGRAMS.umlLeoWorldMap = {
  id: "umlLeoWorldMap",
  title: "ZONE_MAIN_AVENUE — Top-Down Spatial Map & 180° Axis",
  subtitle: "Fixed N/S/E/W landmark anchors, locked South sidewalk camera hemisphere, single sun lighting vector (50° upper-right-front), L→R hazard truck vector, and R→L fleeing pets vector.",
  code: `flowchart TD
    subgraph NORTH["North Edge — Across Avenue (Screen-Left Midground)"]
        LM1["LM_MINT_STOREFRONT: Mint Awning (#6EE7B7) + Peach & Cream Buildings"]
        BG["BG_Bystanders: Distant Crowned & Green-Shirt Avatars"]
    end

    subgraph ROAD["Two-Lane Asphalt Roadway (West to East Axis)"]
        TRUCK["VEH_IceCreamTruck: Runaway Hazard (L -> R)"]
        PETS["PET_FireLion & PET_NeonTiger: Fleeing (R -> L)"]
        PARK["East Horizon: LM_PARK_ARCHWAY (Screen-Right Terminus)"]
    end

    subgraph SIDEWALK["South Sidewalk — Action Anchor (Center)"]
        RIVAL["RIVAL_Base + Fire Lion (Screen-Left Lane)"]
        LEO["LEO_Base (1.0x) + PEBBLE_Base (0.18x) — Center Anchor"]
        LM2["LM_LAMPS_TREES: Green Fluted Streetlamps & Voxel Trees"]
    end

    subgraph CAMERA["180° Locked Camera Hemisphere & Lighting"]
        CAM["Camera: South Sidewalk looking North-Northeast"]
        SUN["DAYLIGHT_ROBLOX_PASTEL: Sun 50 deg Upper-Right-Front -> Shadows Screen-Left-Rear (5600K)"]
    end

    TRUCK -- "S03A Vector (L -> R)" --> PARK
    PARK -. "S03B Flee Vector (R -> L)" .-> PETS
    CAM --> LEO
    LEO --- LM1
    LEO --- LM2
    CAM -. "Axis Locked" .-> RIVAL
    SUN -. "Single Shadow Direction" .-> LEO`
};

window.LEO_SERIES_DATA = {
  lighting: {
    id: "DAYLIGHT_ROBLOX_PASTEL",
    time: "Late morning (10:45 AM)",
    keyLight: "Upper-right-front (50° elevation)",
    shadow: "Single direction — soft short shadows toward screen-left-rear",
    temp: "5600K Crisp Daylight",
    sky: "Clear pale pastel-blue (#BAE6FD) with blocky white clouds",
    snippet: "bright late-morning 5600K sunlight from upper-right-front at 50 degrees elevation casting short soft shadows consistently toward screen-left-rear, clear pale pastel-blue sky (#BAE6FD) with blocky white clouds"
  },
  gaps: [
    {
      id: "GAP-01",
      category: "Audio & .SRT",
      status: "resolved_default",
      statusLabel: "Resolved",
      title: "Master audio trimmed & full 15-cue .SRT created",
      detail: "Uploaded raw audio was 37.01s; trimmed 0.65s lead-in + silent tail.",
      resolution: "Saved exact 35.20s master_vo.m4a and 15-cue captions.srt in episodes/ep-001/audio/."
    },
    {
      id: "GAP-02",
      category: "Script Dialogue",
      status: "resolved_default",
      statusLabel: "Resolved",
      title: "All 11 verbatim shots locked (Gate 0 Approved)",
      detail: "Recovered Rival line, silent Golem impact beat, cheering crowd, and Outro CTA.",
      resolution: "Locked S01A–S05C verbatim in 01_script_lock.md (exact 35.20s)."
    },
    {
      id: "GAP-03",
      category: "SFX Cues",
      status: "pending_audio",
      statusLabel: "Pending Polish",
      title: "Additional SFX cues queued for Assembly",
      detail: "Truck screech (~14.2s) and boing (~20.8s) mapped to trimmed timeline.",
      resolution: "Add crystal transform rumble, truck halt thud, and crowd cheer swell during Agent 07."
    },
    {
      id: "GAP-04",
      category: "Timing & Pacing",
      status: "resolved_default",
      statusLabel: "Resolved",
      title: "Sub-shot split resolves timing deficit & dual actions",
      detail: "Original 4.5s prompts left audio short and combined actions in Shot 3.",
      resolution: "11 single-action clips (2.40s–4.35s) totaling exact 35.20s."
    },
    {
      id: "GAP-05",
      category: "Asset Registry",
      status: "resolved_default",
      statusLabel: "Resolved",
      title: "10 canonical 3D Roblox turnaround sheets QA-passed",
      detail: "Includes Leo's scuffed sneakers, hex palette, scale ratios, and new BG_TownCrowd.",
      resolution: "All 10 PNGs rendered, QA-passed (PEBBLE_Golem & PET_CrystalDragon v2 upgraded to pure 3D), awaiting Boris sign-off."
    },
    {
      id: "GAP-06",
      category: "World & Lighting",
      status: "resolved_default",
      statusLabel: "Resolved",
      title: "Single sun angle & 3rd East horizon landmark locked",
      detail: "Eliminated contradictory shadows in Episode 1 draft.",
      resolution: "Locked DAYLIGHT_ROBLOX_PASTEL (50 deg upper-right-front) and LM_PARK_ARCHWAY."
    },
    {
      id: "GAP-07",
      category: "Prompts & Continuity",
      status: "resolved_default",
      statusLabel: "Resolved",
      title: "Keyframe-First prompts ready for all 11 shots",
      detail: "Phase B Cloud I2V requires GEMINI_API_KEY configured locally later.",
      resolution: "Zero negative words verified across all 33 prompt strings in 04_prompts.json."
    }
  ],
  assets: [
    {
      id: "LEO_Base",
      name: "Leo (Hero Avatar)",
      type: "Character",
      scale: "1.0x",
      scaleNum: 1.0,
      headcount: "1",
      turnaround: "series/leo-and-the-rock/bible/assets/LEO_Base_turnaround.png",
      colors: [
        { name: "Head / Hands", hex: "#FACC15" },
        { name: "Torso", hex: "#2563EB" },
        { name: "Legs", hex: "#374151" },
        { name: "Sneakers", hex: "#6B7280" },
        { name: "Soles", hex: "#F3F4F6" },
        { name: "Leash", hex: "#DC2626" }
      ],
      prompt: "One solitary plain blocky Roblox avatar with a smooth bright yellow cylindrical head (#FACC15), clean solid bright blue torso (#2563EB), yellow C-clamp hands (#FACC15), dark charcoal-gray blocky legs (#374151), plain scuffed slate-gray blocky sneakers (#6B7280) with bright white flat soles (#F3F4F6), bare smooth plastic surfaces, holding one curved bright red leash (#DC2626)."
    },
    {
      id: "PEBBLE_Base",
      name: "Pebble (Base Form)",
      type: "Hero Pet",
      scale: "0.18x",
      scaleNum: 0.18,
      headcount: "1",
      turnaround: "series/leo-and-the-rock/bible/assets/PEBBLE_Base_turnaround.png",
      colors: [
        { name: "Stone", hex: "#9CA3AF" },
        { name: "Eyes", hex: "#FFFFFF" },
        { name: "Pupils", hex: "#111827" },
        { name: "Clasp", hex: "#DC2626" }
      ],
      prompt: "One single small rounded matte gray pebble (#9CA3AF) with two large bright white cartoon googly eyes (#FFFFFF) and solid black pupils (#111827), clipped snugly to one bright red leash clasp (#DC2626)."
    },
    {
      id: "PEBBLE_Golem",
      name: "Pebble (Diamond Golem)",
      type: "Hero Pet (Shot 4+)",
      scale: "6.0x (20 ft)",
      scaleNum: 6.0,
      headcount: "1",
      turnaround: "series/leo-and-the-rock/bible/assets/PEBBLE_Golem_turnaround.png",
      colors: [
        { name: "Crystal", hex: "#38BDF8" },
        { name: "Frost", hex: "#BAE6FD" },
        { name: "Core Seams", hex: "#F8FAFC" },
        { name: "Eyes", hex: "#FFFFFF" }
      ],
      prompt: "One towering 20-foot blocky faceted Diamond Golem built from translucent icy-cyan crystalline limbs (#38BDF8) and pale frost facets (#BAE6FD), glowing white core seams (#F8FAFC), and the exact same two large white cartoon googly eyes (#FFFFFF) with solid black pupils (#111827)."
    },
    {
      id: "RIVAL_Base",
      name: "Rival Avatar",
      type: "Character",
      scale: "1.05x",
      scaleNum: 1.05,
      headcount: "1",
      turnaround: "series/leo-and-the-rock/bible/assets/RIVAL_Base_turnaround.png",
      colors: [
        { name: "Jacket", hex: "#DC2626" },
        { name: "R Patch", hex: "#FFFFFF" },
        { name: "Cap", hex: "#B91C1C" },
        { name: "Shades", hex: "#111827" },
        { name: "Jeans", hex: "#3B82F6" }
      ],
      prompt: "One solitary blocky Roblox avatar wearing a bright red varsity jacket (#DC2626) with a crisp white letter R chest patch (#FFFFFF), crimson baseball cap (#B91C1C), dark glossy sunglasses (#111827), and medium blue blocky jeans (#3B82F6)."
    },
    {
      id: "PET_FireLion",
      name: "Giant Fire Lion",
      type: "Giant Pet",
      scale: "1.8x",
      scaleNum: 1.8,
      headcount: "1",
      turnaround: "series/leo-and-the-rock/bible/assets/PET_FireLion_turnaround.png",
      colors: [
        { name: "Body", hex: "#F97316" },
        { name: "Gold", hex: "#FBBF24" },
        { name: "Embers", hex: "#FDE047" }
      ],
      prompt: "One large blocky orange-and-gold lion (#F97316, #FBBF24) with glowing yellow-amber ember mane seams (#FDE047) and wide roaring jaws."
    },
    {
      id: "PET_NeonTiger",
      name: "Giant Neon-Blue Tiger",
      type: "Giant Pet",
      scale: "1.8x",
      scaleNum: 1.8,
      headcount: "1",
      turnaround: "series/leo-and-the-rock/bible/assets/PET_NeonTiger_turnaround.png",
      colors: [
        { name: "Cyan", hex: "#06B6D4" },
        { name: "Cobalt", hex: "#1D4ED8" },
        { name: "Neon Stripes", hex: "#67E8F9" }
      ],
      prompt: "One large blocky cyan-and-cobalt tiger (#06B6D4, #1D4ED8) with brightly glowing electric-cyan neon stripes (#67E8F9)."
    },
    {
      id: "PET_CrystalDragon",
      name: "Crystal Dragon",
      type: "Giant Pet",
      scale: "2.2x wingspan",
      scaleNum: 2.2,
      headcount: "1",
      turnaround: "series/leo-and-the-rock/bible/assets/PET_CrystalDragon_turnaround.png",
      colors: [
        { name: "Icy Blue", hex: "#7DD3FC" },
        { name: "Lavender", hex: "#C4B5FD" }
      ],
      prompt: "One floating blocky icy-blue (#7DD3FC) and pastel-lavender (#C4B5FD) dragon with wide translucent crystalline wings."
    },
    {
      id: "VEH_IceCreamTruck",
      name: "Runaway Ice Cream Truck",
      type: "Vehicle",
      scale: "2.4x tall × 4.5x long",
      scaleNum: 2.4,
      headcount: "1",
      turnaround: "series/leo-and-the-rock/bible/assets/VEH_IceCreamTruck_turnaround.png",
      colors: [
        { name: "Pink Body", hex: "#F9A8D4" },
        { name: "Cream", hex: "#FEF3C7" },
        { name: "Cone", hex: "#FDE68A" },
        { name: "Swirl", hex: "#F472B6" },
        { name: "Dust", hex: "#E5E7EB" }
      ],
      prompt: "One blocky pastel-pink (#F9A8D4) and warm cream (#FEF3C7) ice cream truck carrying a giant waffle-cone roof prop (#FDE68A, #F472B6), spinning rubber wheels, and trailing puffs of blocky light-gray dust clouds (#E5E7EB)."
    },
    {
      id: "BG_Bystanders",
      name: "Secondary Background Avatars",
      type: "Background Pair",
      scale: "1.0x",
      scaleNum: 1.0,
      headcount: "2 (1 each)",
      turnaround: "series/leo-and-the-rock/bible/assets/BG_Bystanders_turnaround.png",
      thumb: "assets/leo/BG_Bystanders_turnaround.png",
      colors: [
        { name: "Purple Jacket", hex: "#7C3AED" },
        { name: "Crown", hex: "#FACC15" },
        { name: "Red Cap", hex: "#DC2626" },
        { name: "Green Shirt", hex: "#22C55E" }
      ],
      prompt: "One distant blocky avatar wearing a golden crown (#FACC15) and purple jacket (#7C3AED), standing near one distant blocky avatar wearing a red cap (#DC2626) and green shirt (#22C55E) along the far sidewalk."
    },
    {
      id: "BG_TownCrowd",
      name: "Cheering Town Crowd (Quartet)",
      type: "Background Crowd (S05B)",
      scale: "1.0x",
      scaleNum: 1.0,
      headcount: "4 total",
      turnaround: "series/leo-and-the-rock/bible/assets/BG_TownCrowd_turnaround.png",
      thumb: "assets/leo/BG_TownCrowd_turnaround.png",
      colors: [
        { name: "Yellow Tee", hex: "#FDE047" },
        { name: "Teal Hoodie", hex: "#14B8A6" },
        { name: "Coral Jacket", hex: "#FB7185" },
        { name: "Lilac Sweater", hex: "#C084FC" }
      ],
      prompt: "Four joyful blocky Roblox town kid avatars cheering side by side: one wearing a sunny yellow tee (#FDE047), one wearing a bright teal hoodie (#14B8A6), one wearing a pastel coral jacket (#FB7185), and one wearing a soft lilac sweater (#C084FC), raising yellow C-clamp hands skyward in celebration."
    }
  ],
  shots: [
    { id: "S01A", timecode: "0.00–3.30s", dur: 3.3, status: "locked_srt", statusLabel: "GATE A PASS", line: "In my town, everyone gets a giant glowing pet.", vector: "Slow 6% push-in", sfx: "Pending polish", startThumb: "assets/leo/shots/S01A_start.png", endThumb: "assets/leo/shots/S01A_end.png", motion: "Smooth slow 6 percent dolly push-in straight toward Leo on the sidewalk while giant glowing pets drift gently in midground depth; steady level framing, natural idle posture, crisp locked daylight shadows." },
    { id: "S01B", timecode: "3.30–6.05s", dur: 2.75, status: "locked_srt", statusLabel: "GATE A PASS", line: "Except mine was a rock.", vector: "Tilt down to Pebble", sfx: "Pending polish", startThumb: "assets/leo/shots/S01B_start.png", endThumb: "assets/leo/shots/S01B_end.png", motion: "Single smooth downward camera tilt following the red leash straight onto the tiny matte gray pebble resting on the sidewalk; subtle googly-eye wobble settle, locked lighting and sidewalk geometry." },
    { id: "S02A", timecode: "6.05–9.25s", dur: 3.2, status: "locked_srt", statusLabel: "GATE A PASS", line: "Ha! Look at the pebble, he can't even do a trick.", vector: "Reveal Cut • Rival L", sfx: "Pending polish", startThumb: "assets/leo/shots/S02A_start.png", endThumb: "assets/leo/shots/S02A_end.png", motion: "Slow 7 percent dolly push-in along the sidewalk axis as the Rival raises his pointing arm laughing mockingly from screen-left and the Fire Lion expands a single roaring jaw movement; Leo bows head slightly keeping Pebble anchored." },
    { id: "S02B", timecode: "9.25–13.45s", dur: 4.2, status: "locked_srt", statusLabel: "GATE A PASS", line: "Everyone laughed. Even my shoes got roasted.", vector: "Low push-in on shoes", sfx: "Pending polish", startThumb: "assets/leo/shots/S02B_start.png", endThumb: "assets/leo/shots/S02B_end.png", motion: "Single steady 8 percent low-angle push-in straight toward Leo's scuffed sneakers and Pebble while subtle warm ember light flickers across the left edge of the concrete and sneakers." },
    { id: "S03A", timecode: "13.45–17.80s", dur: 4.35, status: "locked_srt", statusLabel: "GATE A PASS", line: "Till one day, a runaway ice cream truck headed straight for the park!", vector: "Truck L → R", sfx: "~14.2s screech + jingle", startThumb: "assets/leo/shots/S03A_start.png", endThumb: "assets/leo/shots/S03A_end.png", motion: "Single continuous speeding motion: runaway pastel ice cream truck races from screen-left to screen-right along the asphalt roadway toward the park archway with spinning wheels and trailing blocky dust clouds; subtle steady handheld tremor, Leo stays braced on sidewalk." },
    { id: "S03B", timecode: "17.80–21.70s", dur: 3.9, status: "locked_srt", statusLabel: "GATE A PASS", line: "And every giant pet... RAN AWAY.", vector: "Pets flee R → L", sfx: "~20.8s boing", startThumb: "assets/leo/shots/S03B_start.png", endThumb: "assets/leo/shots/S03B_end.png", motion: "Single rapid fleeing motion: Fire Lion and Neon Tiger bolt simultaneously from screen-right to screen-left kicking up dust puffs as they race off frame; steady sidewalk camera, Leo stands firm with Pebble." },
    { id: "S04A", timecode: "21.70–24.50s", dur: 2.8, status: "locked_srt", statusLabel: "GATE A PASS", line: "That's when Pebble's eyes started glowing.", vector: "Upward cyan lift", sfx: "Pending hum", startThumb: "assets/leo/shots/S04A_start.png", endThumb: "assets/leo/shots/S04A_end.png", motion: "Single upward magical lift: Pebble's googly eyes blaze bright icy-cyan, the red clasp pops open, and Pebble rises smoothly waist-high radiating swirling cyan crystal sparks; steady slight upward camera follow." },
    { id: "S04B", timecode: "24.50–27.40s", dur: 2.9, status: "locked_srt", statusLabel: "GATE A PASS", line: "Turns out... he wasn't a rock at all!", vector: "Low tilt-up Golem", sfx: "Pending rumble", startThumb: "assets/leo/shots/S04B_start.png", endThumb: "assets/leo/shots/S04B_end.png", motion: "Single dramatic upward crystal assembly and tilt-up camera reveal as icy-cyan facets lock into place forming the towering Diamond Golem planting both chunky feet solidly on the asphalt." },
    { id: "S05A", timecode: "27.40–29.80s", dur: 2.4, status: "locked", statusLabel: "GATE A PASS", line: "(Silent Golem impact & truck halt before park archway)", vector: "Heroic palm stop", sfx: "Pending thud", startThumb: "assets/leo/shots/S05A_start.png", endThumb: "assets/leo/shots/S05A_end.png", motion: "Single firm heroic stop motion: the Diamond Golem absorbs the ice cream truck's forward momentum smoothly in both crystalline palms bringing it to a gentle solid halt while blocky dust clouds puff upward around the tires; brief micro camera shake on contact." },
    { id: "S05B", timecode: "29.80–32.50s", dur: 2.7, status: "locked_srt", statusLabel: "GATE A PASS", line: "Go Pebble! Free ice cream for life!", vector: "Pan right crowd", sfx: "Pending cheer", startThumb: "assets/leo/shots/S05B_start.png", endThumb: "assets/leo/shots/S05B_end.png", motion: "Single joyful celebratory hop motion as the cheering town crowd jumps together waving arms skyward while the Diamond Golem nods happily behind the parked ice cream truck giving a giant crystal thumbs-up; gentle slight pan right." },
    { id: "S05C", timecode: "32.50–35.20s", dur: 2.7, status: "locked_srt", statusLabel: "GATE A PASS", line: "Now that everyone wants a pet rock, what would you pick?", vector: "5% outro pull-back", sfx: "Pending sting", startThumb: "assets/leo/shots/S05C_start.png", endThumb: "assets/leo/shots/S05C_end.png", motion: "Gentle smooth 5 percent camera pull-back framing Leo smiling proudly straight at the viewer while the towering Diamond Golem gently rests hands on hips beaming behind him; crisp locked daylight." }
  ]
};
