# PHASE 2 — CANON & CONTINUITY AUDIT

**Audit date:** 2026-12-20  
**Repository:** `zxaion/CURSED-DIVINITY`  
**Branch reviewed:** `main`  
**Scope:** Story Bible, Cosmology, Six Realms, character profiles, Eidolon system, factions, artifacts, saga architecture, chapter roadmap 001–200, Saga I outline, timeline, open mysteries, and Chapter 001 script.

## Executive result

The high-level story architecture is coherent enough to continue development. No evidence in the reviewed material requires changing the established premise, the seven Divine Origins, the six-realm framework, the sibling relationship, or the gradual progression of Akira.

The audit found two stale documentation references, several unresolved cross-document dependencies, and one roadmap-to-saga mapping gap. The two stale references were corrected without changing story canon. All other findings remain open for creator decisions.

## Severity definitions

- **P1 — Resolve before affected story scripting:** could cause contradictory plot mechanics or major continuity drift.
- **P2 — Resolve before macro-outline lock:** structural or character continuity must be made explicit before later arcs are finalized.
- **P3 — Documentation cleanup:** stale wording or metadata that does not change story events.

## Findings

### P3-01 — Amaya's visual style reference was stale
**Files:** `04_CHARACTERS/amaya_kurogane.md`, `11_VISUAL_BIBLE/art_direction.md`

Amaya's character file still instructed artists to use a “premium Korean manhwa” direction. The current visual bible and Phase 1 production standard specify premium anime-stylized WEBTOON illustration. This was a direct production-language mismatch.

**Action:** Corrected the Amaya file to point to the approved anime-stylized direction. Her identity traits, outfit reference, and story details were not changed.

### P3-02 — Akira's profile used the previous working title
**File:** `04_CHARACTERS/akira_kurogane.md`

The role line identified Akira as protagonist of “THE CURSED DIVINITY,” while the Story Bible records SEVEN SAGA as the official title.

**Action:** Updated the role line to SEVEN SAGA. Repository naming and historical references were not changed.

### P1-01 — Eternal Soul Stone vessel requirement has inconsistent status
**Files:** `07_ARTIFACTS/artifacts.md`, `08_STORY_ARCS/chapter_roadmap_001-200.md`, `02_MYTHOLOGY/cosmology.md`, `04_CHARACTERS/astaroth.md`

The artifact file says a third requirement involving a vessel compatible with multiple Origins is proposed and unconfirmed. The roadmap's Chapter 190 presents a vessel able to contain the Seven Origins as a ritual requirement, and Chapter 191 points toward Akira as a possible vessel. The cosmology and Astaroth profile do not yet define the ritual or confirm this requirement.

**Risk:** A proposed mechanism could be treated as established fact during later scripting, creating premature commitment around Akira's role and the Stone's purpose.

**Required creator decision:** Confirm, revise, or reject the multi-Origin vessel requirement. If retained, define who knows it, how it is discovered, why Amaya is also required, and what the Stone can and cannot do. Until approval, keep it PROPOSED.

### P1-02 — Amaya's abduction clue transfer is not mechanically fixed
**Files:** `08_STORY_ARCS/saga_01_the_broken_moon_detailed_outline.md`, `08_STORY_ARCS/chapter_roadmap_001-200.md`, `07_ARTIFACTS/artifacts.md`

The Chapter 019 outline allows Amaya to transfer “a trace of lunar energy or a clue” to Akira. Chapter 020 then treats a clue as something Akira physically holds, while the roadmap only says he finds an unfamiliar symbol. The pendant is separately identified as a relic whose function remains proposed/open.

**Risk:** The audience, artists, and later scripts may disagree about what Akira actually receives, where it is, whether it is physical, and how it connects to the pendant.

**Required creator decision:** Choose a physical clue, a transfer of lunar energy, or a deliberately defined combination. Specify its appearance, transfer moment, persistence, detection conditions, and relationship (if any) to the Moonveil Pendant. Do not assume the pendant itself is the clue.

### P2-01 — Five roadmap blocks are not yet mapped to seven sagas
**Files:** `08_STORY_ARCS/chapter_roadmap_001-200.md`, `08_STORY_ARCS/saga_overview.md`, `08_STORY_ARCS/seven_sagas.md`

The roadmap explicitly labels its five blocks as provisional and says they do not replace the seven-saga architecture. This is not a direct contradiction, but the current 001–200 plan ends during the proposed Eternal Moon material while the master architecture targets approximately 245–310 episodes across seven sagas.

**Risk:** Chapter ranges, saga endpoints, and the final two sagas may drift or overlap during future planning.

**Required action:** Create a mapping table from each provisional block to Saga I–VII, then allocate the remaining 201+ chapters and identify which existing beats move or expand. Do not reduce the seven-saga count merely to fit the current five-block roadmap.

### P2-02 — Ability frameworks exist, but individual mechanics remain underspecified
**Files:** `05_POWER_SYSTEM/eidolon_system.md`, `04_CHARACTERS/akira_kurogane.md`, `04_CHARACTERS/amaya_kurogane.md`, `08_STORY_ARCS/chapter_roadmap_001-200.md`

The Eidolon framework correctly requires source/path, activation, range/duration, cost, consequences, counters, and failure states. Akira's NULL progression has broad guardrails, but several advanced-stage details and the final cost remain open. Amaya's lunar ability list is explicitly potential/proposed and lacks per-ability constraints. The roadmap introduces named SOLARIUS and TSUKUYOMI techniques and effects before their complete balance sheets exist.

**Risk:** Later fight scenes may grant abilities inconsistent range, cost, or counterplay, and Origin transformations may become interchangeable or too broadly capable.

**Required action:** Before scripting a major ability use, create a one-page ability specification with all mandatory balancing fields. Keep SOLARIUS and TSUKUYOMI mechanically and visually distinct. Do not assume all seven transformations are available early.

### P2-03 — Exact ages and chronology remain working values
**Files:** `04_CHARACTERS/akira_kurogane.md`, `04_CHARACTERS/amaya_kurogane.md`, `09_EPISODES/chapter_001_an_ordinary_day.md`, `10_TIMELINE/timeline.md`

Akira is listed as 17; Amaya is listed as 21 with an explicit working-profile caveat. Chapter 001 repeats these values and notes Amaya's age is still provisional. The timeline intentionally has no exact dates or relative day count.

**Risk:** School year, birthdays, family history, travel, recovery, and parallel Amaya chapters can become inconsistent if exact chronology is later assumed.

**Required action:** Confirm or revise both working ages, then establish a relative day-count ledger for Chapters 001–030 and track parallel events once Amaya's captivity storyline is outlined.

## Confirmed consistency checks

1. **Seven Origins vs. six realms:** correctly treated as different categories. The Origins are cosmic principles; the realms are locations/planes of existence.
2. **Akira's early power level:** Saga I explicitly prevents usable Origin transformations in Chapters 001–030 and keeps NULL GENESIS indications involuntary, brief, ambiguous, and costly.
3. **Transformation pacing:** the roadmap schedules SOLARIUS around Chapter 088 and TSUKUYOMI around Chapter 180; no third Origin transformation is planned in the 001–200 stretch. This is consistent with the seven-form concept because the remaining forms are postponed.
4. **Amaya's agency:** the character file and Saga I outline both require her to make independent decisions rather than remain a passive captive.
5. **Astaroth's ideology:** the files distinguish his grievance from his destructive methods; the story does not equate his mass-destruction objective with legitimate freedom.
6. **Chapter 001 status:** remains DRAFT. Saga I detailed outline remains PROPOSED. Neither has been promoted to approved canon.
7. **Six Eidolon paths:** these are power classifications, not the six realms; no evidence of category confusion in the reviewed foundational documents.

## Creator decisions required

1. What exactly does Amaya transfer or leave for Akira during the abduction?
2. Is a vessel compatible with all Seven Origins truly required by the Eternal Soul Stone ritual?
3. If the vessel requirement is retained, why does the ritual also require Amaya's Pure Lunar bloodline?
4. How should the five provisional roadmap blocks map to the seven-saga architecture, including chapters 201+?
5. Are Akira's age 17 and Amaya's age 21 final?
6. What are the concrete costs, counters, and failure states for Amaya's lunar abilities and each planned Origin transformation?

## Audit boundary

This audit does not decide the true purpose of the Eternal Soul Stone, the cause of the Broken Moon, the fate of the Kurogane parents, the origin of NULL GENESIS, the exact history of the Celestial Fracture, or the ending. These remain OPEN/PROPOSED as recorded in their source documents.
