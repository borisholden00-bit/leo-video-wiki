# Series Bible — Asset Registry (`[ASSET REGISTRY]`)

Maintained by **Agent 02 (Art Director)**. All descriptions are **immutable** and written with **affirmative visuals only**. Create a separate entry for every state variant (e.g., `Hero_Base` vs. `Hero_Armored`).

---

## 1. Visual Style Lock
- **Style Preset:** *(e.g., stylized 3D daylight pastel / painterly anime / crisp cinematic realism)*
- **Lens & Surface Finish:** *(e.g., matte vinyl textures, soft rounded edges, crisp clean outlines)*
- **Default Turnaround Background:** Neutral flat mid-gray studio backdrop (`#8A8F98`), even shadowless illumination.

---

## 2. Canonical Asset Table & Scale Ratios

> Lock every asset's height relative to the primary hero (`1.0x`).

| Asset ID | Version | Type | State Variant | Scale vs. Hero | Exact Headcount Rule | Turnaround Sheet Path | Hex Palette |
|---|---|---|---|---|---|---|---|
| `HERO_Base` | `v1` | Character | Base | `1.0x` | 1 | `series-bible/assets/HERO_Base_turnaround.png` | `#HEX1, #HEX2, #HEX3` |
| `COMPANION_Base` | `v1` | Creature / Companion | Base | `0.25x` | 1 | `series-bible/assets/COMPANION_Base_turnaround.png` | `#HEX1, #HEX2` |
| `PROP_KeyItem` | `v1` | Prop | Intact | `0.35x` | 1 | `series-bible/assets/PROP_KeyItem_turnaround.png` | `#HEX1, #HEX2` |

*(Example v2.0 ratios for reference: `Pebble = 0.25x Leo's height`, `Fire Lion = 1.8x Leo's height`, `Diamond Golem = 6.0x Leo's height`.)*

---

## 3. Immutable Prompt Blocks (Copy Verbatim Into Shots)

### `HERO_Base` (`v1`)
- **Required Turnaround Views:** Front, 3/4 Profile, Side, Back
- **Exact Affirmative Descriptor:** *(e.g., "A young boy wearing a royal blue hoodie (#2563EB), dark charcoal joggers (#1F2937), bright white sneakers (#F9FAFB), short chestnut brown hair, warm peach skin tone.")*
- **Distinguishing Silhouette Anchors:** *(e.g., oversized hood drawstrings, left wrist silver band)*

### `COMPANION_Base` (`v1`)
- **Required Turnaround Views:** Front, 3/4 Profile, Side, Back
- **Exact Affirmative Descriptor:** *(Replace with locked affirmative description and hex colors.)*
- **State Variant Reference:** If transformed, add a new section such as `COMPANION_Evolved` (`v1`) rather than editing `COMPANION_Base`.
