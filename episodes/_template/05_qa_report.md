# Episode `ep-XXX` — Visual QA Report (`05_qa_report.md`)

- **Producer / Agent:** Agent 06 (Visual QA Gatekeeper — Antigravity multimodal `read_file`)
- **Policy:** Max 3 retries at Gate A (`KEYFRAME_RETRY`) and max 3 retries at Gate B (`I2V_RETRY`) before escalation.

---

## Gate A — Static Keyframe QA (Side-by-Side Before Cloud I2V)

| Shot ID | Attempt | Asset & Wardrobe Match | Exact Count | Scale Ratio | ≥2 Landmarks & Lighting | 180° Axis & Handoff | Verdict | Routing / Notes |
|---|---|---|---|---|---|---|---|---|
| `S01` | `1` | [ ] | [ ] | [ ] | [ ] | [ ] | `PENDING` | — |

*Allowed verdicts:* `PASS` → Agent 05 Phase B (Cloud I2V) | `KEYFRAME_RETRY` → Agent 05 Phase A | `BIBLE_ESCALATION` → Agent 02 / Agent 03

---

## Gate B — Silent Clip QA (Before Local FFmpeg Assembly)

| Shot ID | Attempt | Vector Preserved | Zero Morphing / Dupes | Single Continuous Motion | Usable Trim (`in–out`) | Verdict | Routing / Notes |
|---|---|---|---|---|---|---|---|
| `S01` | `1` | [ ] | [ ] | [ ] | `0.00–4.00s` | `PENDING` | — |

*Allowed verdicts:* `PASS` → Approved for `list.txt` | `I2V_RETRY` → Agent 05 Phase B | `ESCALATE_CLOUD_ADAPTER` → Optional Kling/Runway (user approval)

---

## Retry & Defect Ledger
- *(Log shot ID, gate, attempt #, exact visual defect observed, and prompt/bible adjustment applied.)*
