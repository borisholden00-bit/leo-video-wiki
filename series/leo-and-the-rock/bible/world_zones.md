# *Leo and the Rock* — Persistent World Zones (`[WORLD MAP]`)

Assigns fixed **N / S / E / W** cardinal landmark anchors so recurring street locations preserve exact building positions, curb furniture, and sightlines across Episode 1, Episode 2, and beyond.

---

## Zone 1: `ZONE_MAIN_AVENUE`
- **Geometry:** Wide sunlit pastel suburban avenue running West→East (diagonally from screen-left midground toward screen-right horizon); tan concrete sidewalk (`#E7D5B8`) with crisp expansion joints spanning lower/center frame; raised concrete curb and two-lane asphalt roadway (`#4B5563`) with faint white dashed divider.
- **Default Lighting Preset:** `DAYLIGHT_ROBLOX_PASTEL` (see `lighting_presets.md`)
- **Establishing Zone Plate (Pending):** `series/leo-and-the-rock/bible/assets/ZONE_MAIN_AVENUE_plate.png`

### Top-Down Cardinal Landmark Anchors (3 Permanent Landmarks Locked)

| Compass Side | Landmark ID | Screen Position (from Locked Camera) | Exact Affirmative Visual Description | Depth Role |
|---|---|---|---|---|
| **North** | `LM_MINT_STOREFRONT` | Screen-Left Midground | Pastel mint-green striped awning storefront (`#6EE7B7`) flanked by peach (`#FDBA74`) and cream (`#FEF3C7`) multi-story blocky buildings with arched windows | Background Anchor |
| **South / Curb** | `LM_LAMPS_TREES` | Center-Right Curb Line | Dark green fluted vintage streetlamps (`#166534`) alternating with blocky voxel-leaf green trees (`#22C55E`) along the raised sidewalk curb | Midground / Depth Anchor |
| **East (Horizon)** | `LM_PARK_ARCHWAY` | Screen-Right Horizon *(Added in Spec 002)* | Pastel stone and lush green voxel park entrance archway spanning the far end of the avenue, framing sunlit green park trees beyond | Horizon / Story Anchor |

### Default 180° Axis & Screen Vectors
- **Axis of Action:** West ↔ East along the asphalt roadway and sidewalk edge.
- **Locked Camera Hemisphere:** South sidewalk side looking North-Northeast across the avenue.
  - **Screen-Left:** Rival lane / approaching hazard entrance vector.
  - **Center:** Leo's sidewalk anchor position.
  - **Screen-Right:** Receding avenue horizon leading directly toward `LM_PARK_ARCHWAY`.
- **Episode 1 Vector Lock:**
  - Runaway `VEH_IceCreamTruck` moves **West → East (`screen-left to screen-right`)** toward `LM_PARK_ARCHWAY`.
  - Fleeing giant pets (`PET_FireLion`, `PET_NeonTiger`) bolt **East → West (`screen-right to screen-left`)** retreating away from the park entrance.
