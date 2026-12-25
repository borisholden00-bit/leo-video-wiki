# Series Bible — Persistent World Zones (`[WORLD MAP]`)

Maintained by **Agent 03 (World Builder)**. Assign **N / S / E / W landmark anchors** to every recurring location so Episode 1, Episode 2, and beyond preserve identical geography.

---

## Zone 1: `ZONE_MAIN_AVENUE` *(Template Example)*
- **Dimensions / Geometry:** Two-lane asphalt avenue, 10m wide, crisp dashed yellow center stripe, concrete sidewalks 2m wide on both sides.
- **Default Lighting Preset:** `DAYLIGHT_SUNNY` (see `lighting_presets.md`)
- **Establishing Zone Plate (Optional):** `series-bible/assets/ZONE_MAIN_AVENUE_plate.png`

### Top-Down Cardinal Landmark Anchors (Minimum 3 Permanent Landmarks)

| Compass Side | Landmark ID | Exact Affirmative Visual Description | Depth Role |
|---|---|---|---|
| **North** | `LM_BAKERY_TEAL` | Two-story corner bakery with striped teal awning (`#0D9488`), warm brick facade, brass doorbell signage | Background Anchor |
| **East** | `LM_CLOCK_TOWER` | Tall cream limestone clock tower with copper dome visible above the treeline at the avenue terminus | Horizon Anchor |
| **South** | `LM_PARK_FENCE` | Low sage-green wrought-iron park fence lined with trimmed round maple trees | Foreground / Edge Anchor |
| **West** | `LM_BUS_STOP` | Clear glass bus shelter with bright amber steel frame (`#F59E0B`) and wooden bench | Midground Anchor |

### Default 180° Axis Rule
- **Primary Action Line:** East–West along the center lane of Main Avenue.
- **Default Camera Hemisphere:** South sidewalk looking North (keeps `LM_BAKERY_TEAL` behind subjects, `LM_CLOCK_TOWER` to screen-right, `LM_BUS_STOP` to screen-left).
