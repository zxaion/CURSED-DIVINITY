# PHASE 8 — CANON RESOLUTION & STORY ARCHITECTURE INTEGRATION

**Date:** 2026-12-20  
**Repository:** `zxaion/CURSED-DIVINITY`  
**Branch:** `main`  
**Starting revision:** `4689e32c3ce413887cc2788455429a4f161429f2`  
**Status:** Documentation integration completed; creator-dependent canon decisions remain OPEN.

## 1. Phase objective and decision boundary

PHASE 8 integrates the approved premise, existing source documents, and PHASE 7 planning architecture into a controlled canon reference. The objective is to make it clear which statements may be used as established story facts, which are working proposals, and which decisions still require the creator.

This phase does **not** invent definitive answers for the Broken Moon, the Eternal Soul Stone, NULL GENESIS, Amaya's Lunar Authority, the First Creator, the Celestial Fracture, realm-crossing rules, faction command structures, or the ending. It does not approve the proposed saga ranges or the 245–310 estimate as a final length.

The creator's explicit scope clarification remains controlling: **Chapters 001–200 are only the initial planning tranche. The comic continues beyond Chapter 200.**

## 2. Source-of-truth hierarchy

Use this order when documents appear to disagree:

1. **Latest explicit creator decision** recorded in the conversation and then entered into the relevant source document.
2. **CANON_RULES.md** for status labels, approval rules, and continuity policy.
3. **Domain source files** for the current approved/working definition of a subject: Story Bible, character profiles, cosmology, realms, Eidolon, artifacts, factions, timeline, and saga documents.
4. **PROJECT_CONTEXT.md and CURRENT_STATE.md** as compact handoff summaries; these must reflect source documents and must not silently overrule them.
5. **Audit reports, proposed blueprints, roadmaps, and brainstorm material** as analysis/planning aids. They do not independently establish canon.

A repeated statement does not become canon merely because it appears in multiple files. Its status is inherited from its source and explicit approval history.

## 3. Integrated status register

### 3.1 Established premise and owner-approved direction

| Subject | Current established direction | Boundary |
|---|---|---|
| Series identity | SEVEN SAGA; long-running vertical WEBTOON | Repository name remains CURSED-DIVINITY |
| Setting | Modern Earth with a hidden supernatural society | Detailed realm rules remain proposed/open |
| Central relationship | Akira Kurogane and older sister Amaya Kurogane; sibling bond is the emotional spine | Family history and parents' fate remain open |
| Inciting premise | Amaya is abducted by forces serving Astaroth; Akira seeks to find and rescue her | Exact clue mechanism and event causality remain open |
| Astaroth premise | Cursed fallen angel; seeks the Eternal Soul Stone as part of a destructive revenge campaign against the First Creator/created order | Historical grievance, curse mechanism, Stone truth, and operational details remain open |
| Akira progression | Begins weak and earns capability through training, setbacks, meaningful costs, and choices | Detailed power mechanics remain open |
| Amaya's role | Older sister, genuine Tsukuyomi descendant, captive whose divine power gradually awakens | Ability mechanics and exact lineage history remain open |
| Power taxonomy | Six Eidolon paths, seven Divine Origins, and six realms are separate classification layers | Relationships between exceptional powers and Origins remain open |
| Seven-saga architecture | The seven named sagas remain the complete-series macro architecture | Saga boundaries, lengths, and chapter ranges remain open |
| Series length | Long-running; continues beyond Chapter 200 | No approved final chapter count or fixed ceiling |
| Ending direction | Emotional bittersweet | Specific ending proposal remains unapproved |
| Production | English master first; Indonesian localization is a separate edition with plot equivalence | Chapter 001 remains DRAFT pending creator review |

### 3.2 Working proposals — do not promote by repetition

| Subject | Source state | Required handling |
|---|---|---|
| First Creator and Primordial Silence cosmology | PROPOSED lore; ontology and intent open | Distinguish myth, character belief, and verified truth |
| Seven Origins' ontology | PROPOSED personifications/custodians of principles | Do not assume exact hierarchy, sentience, or creation order |
| Celestial Fracture | Proposed primordial conflict; details open | Do not treat any faction's account as objective history without corroboration |
| NULL GENESIS | Anomalous ability outside ordinary Eidolon paths; source and mechanics open | Not an eighth Origin or universal solution |
| Origin transformations | Seven-form concept approved; mechanics and progression open | Only SOLARIUS and TSUKUYOMI are planned in the initial 001–200 tranche |
| Amaya's Lunar Authority | Bloodline-linked Divine expression | No unrestricted authority or automatic Stone control |
| Eternal Soul Stone | Central artifact; potential functions and additional vessel condition are proposals | Separate original function, actual capability, Astaroth's intended use, and Astaroth's beliefs |
| Moonveil Pendant | Proposed Tsukuyomi trace and family clue | Exact physical/energy mechanism remains open |
| Six realms | Proposed framework | Travel, time behavior, ecology, and jurisdiction remain open |
| Veil Accord | Proposed concealment/crossing pact | Authors, governance, enforcement, penalties, and failure remain open |
| Factions | Working concepts | Leadership, jurisdiction, resources, ranks, and internal divisions remain open |
| Supporting cast | Current roster is PROPOSED | Names/roles and individual arcs require creator review |
| Akira's working age/height | Age 17 in profile; height 182 cm explicitly PROPOSED | Do not treat height as locked; confirm age before chronology lock |
| Amaya's working age | Age 21 in profile, explicitly working pending verification | Confirm alongside family and chronology decisions |
| Saga length estimate | 245–310 episodes in planning docs | Indicative only, not a target ceiling or final count |
| Proposed ending | Realms stabilized at a cost; Amaya's authority diminished; Akira loses NULL GENESIS/memories | One possible ending only; not canon |

### 3.3 Production status

| Deliverable | Status |
|---|---|
| Chapter 001 | 50-panel script draft; not creator-approved; no final approved artwork recorded |
| Chapters 002–030 | No complete production scripts established in the audited repository state |
| Chapters 001–200 roadmap | 200 planning beats, not 200 approved scripts |
| Chapters 201+ | Future story territory; not yet mapped into chapter ranges |
| Seven saga outlines | Macro-level framework exists; detailed boundaries and transitions remain open |

## 4. Cross-document integration findings

### Finding 8.1 — The seven-saga architecture and five roadmap blocks are different layers

**Disposition: clarified; no range assigned.**

The seven saga names describe the macro architecture of the complete series. The five blocks in `chapter_roadmap_001-200.md` are provisional groupings inside the initial tranche. Block V's lunar/TSUKUYOMI material cannot be assigned to Saga VI until the missing dramatic work and dependencies for Sagas IV and V are designed. The existing roadmap remains intact as a planning artifact.

### Finding 8.2 — The power taxonomy is consistent, but the interfaces are not specified

**Disposition: taxonomy retained; mechanics remain open.**

The repository consistently distinguishes:
- Six Eidolon paths.
- Seven Divine Origins.
- Six realms.
- NULL GENESIS as an anomaly outside the ordinary Eidolon path list.
- Amaya's Lunar Authority as a bloodline-linked Divine expression.
- Seven Origin-linked transformation concepts.

Do not merge these categories because of shared words, visual motifs, or thematic similarity. The relationship between NULL GENESIS, Genesis Origin, and Akira's transformations requires an explicit creator decision and a separate technical ability specification.

### Finding 8.3 — The Eternal Soul Stone has premise-level importance but no approved operating specification

**Disposition: dependency flagged; no mechanics invented.**

The premise establishes the Stone's importance to Astaroth and Amaya's lunar bloodline. It does not establish a complete activation procedure, original purpose, costs, failure states, interruption rules, or a multi-Origin vessel requirement. The proposed vessel condition remains unconfirmed, including any proposed connection to Akira or Chapters 190–191.

### Finding 8.4 — The character files distinguish identity from unresolved biography

**Disposition: working profiles retained.**

Akira's visual identity and everyday wardrobe have owner-approved references. His 182 cm height remains proposed. Akira's age is a current working value; Amaya's age is also a working value. Supporting-cast profiles remain proposed. Do not use working ages to calculate a definitive chronology until the creator confirms them.

Amaya's agency requirement is retained: her captivity storyline must include investigation, decisions, resistance, and consequences of her own actions. Astaroth's grievance can become understandable through evidence, but it does not excuse his destructive choices.

### Finding 8.5 — Chronology is not ready for date-level locking

**Disposition: relative chronology required before calendar dates.**

The timeline provides a proposed cosmic order and a broad mortal-story sequence, but no approved calendar dates, exact elapsed days, travel durations, recovery windows, or time-dilation rules. The next chronology artifact should use relative day indices and parallel tracks for Akira and Amaya. It must not infer exact dates from chapter numbers.

### Finding 8.6 — The production pipeline has a clear approval boundary

**Disposition: Chapter 001 remains DRAFT.**

The script has 50 panels and aligns with the 40–60 panel target. It is not approved for final artwork generation until the creator reviews dialogue, panel pacing, story beats, and prompts. The 001–200 roadmap is not a set of completed episode scripts.

## 5. Canon decision queue — creator input required

These are the decisions with the greatest downstream impact. No answer is inferred by this report.

| Priority | Decision package | Required minimum answer |
|---|---|---|
| P0 | Broken Moon + Amaya's clue | What happened; pendant's actual role; exact clue mechanism and limits |
| P0 | Eternal Soul Stone | Original purpose; actual capability; activation; cost; failure/interruption; whether any vessel condition exists |
| P0 | NULL GENESIS + Origin interface | Source; what it can/cannot do; costs; counters; relationship, if any, to the seven transformations |
| P0 | Saga order and central conflicts | Confirm seven-saga order; approve each saga's central dramatic question and irreversible turning point before chapter ranges |
| P1 | Amaya's Lunar Authority | Inheritance, activation, resource, costs, limits, failure, counters, and her independent objective |
| P1 | Kurogane family and ages | Parents' status/history, what each sibling knows, confirmed ages, and relative chronology |
| P1 | First Creator + Celestial Fracture | Objective truth versus competing historical accounts |
| P1 | Six realms + Veil Accord | Crossing, detection, time behavior, governance, jurisdiction, enforcement, and failure |
| P1 | Astaroth + Black Seraphim | Curse, verified grievance, operational plan, hierarchy, resources, and contingencies |
| P2 | Supporting cast | Confirm or revise roster, roles, working ages, independent objectives, and relationship boundaries |
| P2 | Ending | Approve the emotional thesis and then decide concrete character/world outcomes |
| P2 | Series length | Determine only after saga structures are approved; no ceiling is assumed |

### Decision recording protocol

When the creator answers a decision:
1. Record the exact answer and date in the relevant decision register.
2. Update the authoritative domain source file first.
3. Update dependent files and character knowledge states.
4. Update `PROJECT_CONTEXT.md`, `CURRENT_STATE.md`, and `CONTINUITY_LOG.md` only after source documents are synchronized.
5. Add a changelog entry and a contradiction check.
6. Keep alternatives that were not selected marked PROPOSED or SUPERSEDED; do not erase decision history.

## 6. Phase 8 integration changes

This phase establishes the following repository rules:
- The latest explicit creator decision outranks all summaries and proposals.
- A repeated proposal does not become canon through repetition.
- Domain source files own detailed facts; compact AI handoffs summarize them.
- Working ages, heights, chapter windows, and episode estimates remain provisional until explicitly confirmed.
- Chapter 001–200 is the initial tranche only; no final series endpoint is defined.
- The seven-saga macro architecture is retained without fabricated boundaries.
- No new lore mechanic, power, artifact condition, faction hierarchy, character fate, or ending outcome is promoted to canon.

## 7. Acceptance and remaining work

### Completed in this phase
- [x] Inspected the latest `main` revision and repository source-document inventory.
- [x] Reconciled the source-of-truth hierarchy and status semantics.
- [x] Produced an integrated register separating established direction, proposals, open decisions, and production status.
- [x] Documented cross-document dependencies and unresolved contradictions without guessing.
- [x] Preserved the 001–200 initial-tranche rule and seven-saga macro architecture.
- [x] Updated repository navigation and AI handoff/task records.

### Still requires creator decisions or later implementation
- [ ] Approve the P0 canon decision packages.
- [ ] Build the approved Saga Boundary Matrix after saga conflicts and turning points are decided.
- [ ] Build the relative Master Chronology after ages and realm time rules are confirmed.
- [ ] Create approved ability and artifact specification sheets before scripting dependent major uses.
- [ ] Create the chapter continuity and mystery/payoff ledgers.
- [ ] Extend the roadmap beyond Chapter 200 after the seven-saga dependency structure is approved.
- [ ] Review Chapter 001 and the Saga I outline before production artwork.

**Phase 8 disposition:** Documentation integration is complete. Canon is not fully locked because the P0/P1 creative decisions require the creator's explicit choices. No final chapter count, saga chapter ranges, character fates, or ending have been set.

## Decision update — Broken Moon / Celestial Fracture (2026-12-20)

**Creator-approved canon:** The Broken Moon is a consequence of the Celestial Fracture. The Celestial Fracture is the cause; the Broken Moon is its outcome. They are distinct in a cause-and-effect relationship, not the same event and not unrelated events.

This decision resolves the high-level causal relation only. The exact mechanism, interval, participants, physical/cosmological meaning, scale, duration, and links to Amaya's clue/pendant/Eternal Soul Stone remain OPEN. Update the P0 queue accordingly: the causal identity question is resolved; the remaining Broken Moon mechanism and clue package is still outstanding.

## Decision update — Eternal Soul Stone and Astaroth (2026-12-20)

**Creator-confirmed canon:**
- The Eternal Soul Stone awakens or grants access to power outside the Seven Divine Origins.
- Use of the Stone requires a specific offering.
- This extra-Origin power is not an eighth Divine Origin.
- Astaroth intends to rebuild the entire world's order according to his own will and awaken **The Nameless Subject — Ketiadaan dan Kesempurnaan**.

**Proposed expansion, not canon:** the Stone as a threshold/interface to an Unwritten Principle; bounded law-negation, unmaking, reconstitution, contradiction, and boundary-passage effects; a Threefold Offering model; and the Nameless Subject as a paradox of Absence and Perfection. Astaroth's staged ritual strategy is also proposed.

**Still OPEN:** exact offering and consent conditions; Stone origin, activation, costs, limits, counters, and failure states; Amaya's precise role; the Subject's ontology, agency, and actual capabilities; and the gap between Astaroth's expectation and objective truth. See 07_ARTIFACTS/eternal_soul_stone.md.

The previous Phase 8 P0 package “Eternal Soul Stone” is partially resolved: core purpose, offering requirement, extra-Origin classification, and Astaroth's high-level objective are confirmed. Detailed operating specifications remain creator-dependent.


## Phase 9 supersession note — 2026-12-21
This report is a historical snapshot of the repository's status on 2026-12-20. Its statements that the Broken Moon mechanism, Moonveil Pendant clue, NULL GENESIS progression, Eternal Soul Stone history/offerings, Astaroth's curse, Amaya's Lunar Authority progression, and six-realm/Veil Accord rules remain OPEN have since been resolved or specified under delegated creative authority. Current source-of-truth documents are linked from `MASTER_INDEX.md` and summarized in `13_AI_CONTEXT/PROJECT_CONTEXT.md`. Use this Phase 8 report only to understand the earlier audit and decision history.
