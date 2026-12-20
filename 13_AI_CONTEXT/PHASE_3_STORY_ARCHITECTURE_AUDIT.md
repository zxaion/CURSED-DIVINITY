# PHASE 3 — STORY ARCHITECTURE & CHARACTER PROGRESSION AUDIT

**Audit date:** 2026-12-20  
**Repository:** `zxaion/CURSED-DIVINITY`  
**Branch reviewed:** `main`  
**Status:** Audit findings recorded; final saga architecture remains PROPOSED pending creator approval.

## Executive result

The seven-saga macro architecture is a useful thematic framework, and the 001–200 roadmap contains a substantial amount of chapter-level material. However, the two structures are not yet reconciled. The current five-block roadmap cannot be treated as a final seven-saga schedule.

The clearest alignment is:
- Block I (001–030) corresponds to Saga I — The Awakening / The Broken Moon.
- Blocks II (031–060) and III (061–100) broadly contain material associated with Saga II — Arcane Academy, including the first SOLARIUS awakening.
- Block IV (101–145) broadly corresponds to Saga III — The Lost Kingdom.
- Block V (146–200) is titled The Eternal Moon, but the seven-saga macro plan places Abyssal Descent and The Divine War before Saga VI — The Eternal Moon.

This leaves a structural gap: Sagas IV and V are not allocated in the current 001–200 roadmap, while Saga VII — The Last Creation has no chapter allocation. This is a planning mismatch, not permission to delete or compress those sagas.

## Severity

- **P1:** resolve before final saga boundaries or long-range chapter scripting.
- **P2:** resolve before affected character arcs or major reveals are scripted.
- **P3:** documentation consistency.

## Findings

### P1-01 — Five provisional blocks do not map to seven sagas

**Sources:** `08_STORY_ARCS/saga_overview.md`, `08_STORY_ARCS/seven_sagas.md`, `08_STORY_ARCS/chapter_roadmap_001-200.md`.

The macro plan defines seven named sagas and an estimated total of 245–310 episodes. The detailed roadmap defines five provisional blocks and currently reaches Chapter 200. The first three blocks broadly align with the first three macro sagas, but the final block is The Eternal Moon while the macro sequence places Abyssal Descent and The Divine War before it.

**Required creator decision:** approve a revised allocation table for Sagas I–VII, including the chapter range and endpoint of each saga. Do not assign exact ranges based on guesswork. Confirm whether some existing Chapter 146–200 beats should move later, be split, or be preceded by new material.

### P1-02 — Saga endpoints and dramatic questions are not consistently defined

Each macro saga has a provisional endpoint, but the roadmap blocks have separate endpoints. The handoff between the academy/first solar awakening material and Lost Kingdom material is not yet explicitly tied to the seven-saga dramatic questions.

**Required action:** for each saga, define the dramatic question, primary opposing force, protagonist change, world discovery, irreversible consequence, local resolution, and next-saga hook. Keep the existing endpoints provisional until approved.

### P2-01 — Akira's NULL GENESIS progression is not fully scheduled

The character profile defines stages from ordinary/unawakened through Genesis Paradox. The 001–200 roadmap explicitly tracks early Null Perception, Null Contact, SOLARIUS, and TSUKUYOMI, but does not assign all intermediate NULL stages to specific trials or chapter windows.

**Risk:** NULL GENESIS could progress opportunistically to solve plot conflicts, or its stages could overlap confusingly with Origin transformations.

**Required action:** build a progression matrix with stage, prerequisites, activation, scope, cost, failure mode, counterplay, first demonstration, and later mastery. Do not assume an Origin transformation automatically unlocks a NULL stage.

### P2-02 — Amaya's parallel captivity arc is thematic, not yet chronological

Amaya's profile and roadmap require independent agency, investigation of the Stone, resistance to Astaroth, lunar awakening, and a signal to Akira. However, there is no detailed parallel timeline covering her location, captors, available resources, knowledge gained, failed attempts, injuries, and choices.

**Risk:** Amaya may appear to remain static off-screen, or acquire knowledge that Akira has not plausibly discovered. Her story could also become a convenient exposition device rather than a parallel protagonist arc.

**Required action:** create a separate Amaya event ledger synchronized to the main chapter day count. For every major beat, record her objective, obstacle, decision, cost, new knowledge, and effect on the wider plot. Exact escape/reunion timing requires creator approval.

### P2-03 — Supporting-cast arcs lack measurable turning points

Lucien, Reina, Kael, Miko, and Seraphine have proposed motivations and broad arc directions. The 001–200 roadmap does not yet define enough independent turning points, decisions, consequences, and relationships to guarantee that their stories do not orbit Akira exclusively.

**Required action:** give each supporting character an independent goal, contradiction, relationship change, consequential choice, failure, and payoff. Their detailed arcs remain PROPOSED until approved.

### P2-04 — Astaroth's strategic timeline and Black Seraphim hierarchy are underspecified

Astaroth's objective and ideology are documented, and the Black Seraphim are presented as his proposed cadre. The roadmap includes agents, operations, and internal disagreements, but no single operational plan connects artifact acquisition, Amaya's custody, Akira's anomaly, the Veil Accord, and the later war.

**Required action:** establish a villain-side timeline with what Astaroth knows, what he believes (including possible errors), what he orders, what each operative knows, what fails, and how he adapts. Define ranks and membership only after approval. Preserve uncertainty where the audience should not know the truth.

### P2-05 — Mystery setup/payoff ledger needs dependencies and reveal ownership

The roadmap lists setup and planned reveal chapters, but not the exact clue, audience inference, character knowledge, source reliability, or prerequisite reveals. Several payoff placements depend on unresolved lore, including NULL GENESIS, the Kurogane family, Astaroth's history, and the Eternal Soul Stone.

**Required action:** expand each mystery entry into: clue ID, first appearance, repeated reinforcement, audience inference, which characters know, false interpretation, prerequisite reveal, planned payoff window, and status (OPEN/PROPOSED/CANON). Do not lock reveal chapters until saga boundaries are approved.

### P3-01 — “Secretly overpowered” conflicts with the approved gradual progression

The Story Bible and Canon Rules used the phrase “secretly overpowered,” which can imply Akira is already overwhelmingly capable. The Saga I outline and Akira's progression rules explicitly state that he begins at ordinary human capability, cannot reliably fight trained supernatural opponents, and must earn each advancement.

**Action:** updated the two summary documents to describe anomalous potential while preserving the gradual, costly progression. No ability or story beat was changed.

### P3-02 — Master Index visual direction was stale

The Master Index still said “premium Korean manhwa,” while the owner-approved comic-wide direction is premium anime-stylized WEBTOON illustration.

**Action:** updated the index to match the approved visual bible.

### P3-03 — Project Context wardrobe summary was stale

The handoff summary described Akira's earlier plain black hoodie look as the main visual identity, despite the five-outfit wardrobe approval. It now identifies the five approved looks and Standard Casual as the primary/default. No outfit designs were changed.

## Macro character progression review

### Akira
Strengths:
- Starts at ordinary human capability in Saga I.
- Progression requires setbacks, training, analysis, help, sacrifice, and costs.
- SOLARIUS and TSUKUYOMI are separated by target windows and different combat identities.
- Seven Origin transformations are not treated as freely available from the beginning.

Unresolved:
- Exact timing of NULL GENESIS stages after Null Contact.
- How NULL GENESIS relates to each Origin transformation.
- Whether the seven transformations can be chained or combined.
- What costs persist between chapters and sagas.

### Amaya
Strengths:
- Her agency is explicitly required.
- Her lunar lineage is connected to the central conflict.
- She has an investigative role and a separate power journey.

Unresolved:
- Detailed captivity chronology and constraints.
- Her information sources and what Astaroth reveals or withholds.
- The exact sequence and cost of lunar awakening.
- Her escape/reunion timing and the effect of separation on both siblings.

### Astaroth
Strengths:
- His grievance is distinguished from his destructive methods.
- He is strategically patient and not required to appear constantly.
- Internal disagreement among followers is part of the intended design.

Unresolved:
- His precise operational plan and the Stone's actual activation requirements.
- His knowledge of Akira versus speculation about Akira.
- How the Black Seraphim's operations escalate into the Divine War.
- Whether redemption is possible and what it would require.

### Supporting cast
Strengths:
- Each has an initial identity and broad personal conflict.
- Their functions are varied across combat, research, history, and institutional access.

Unresolved:
- Exact individual turning points and payoff placements.
- Which character relationships materially change the outcome of each saga.
- Their own goals when Akira is not present.

## Recommended architecture work order

1. Approve the seven-saga chapter allocation and endpoints.
2. Create the main chronology/day-count ledger for Chapters 001–200.
3. Create a parallel Amaya timeline synchronized to the main chronology.
4. Build Akira's NULL GENESIS and Origin transformation progression matrix.
5. Build Astaroth/Black Seraphim operational timeline.
6. Expand the supporting-cast arc matrix.
7. Expand the mystery/foreshadowing/payoff ledger.
8. Re-audit all chapter beats against the approved matrices before writing Chapter 002 onward.

## Audit boundary

This report does not create new saga ranges, move existing chapter beats, decide the Stone's true function, decide Amaya's escape/reunion, reveal Astaroth's true history, determine the First Creator's nature, or lock the ending. Those are creator-level story decisions and remain PROPOSED/OPEN.
