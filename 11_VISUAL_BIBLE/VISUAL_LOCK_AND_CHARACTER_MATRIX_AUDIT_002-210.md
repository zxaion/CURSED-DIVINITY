# READ-ONLY VISUAL PRODUCTION AUDIT — CHAPTERS 002–210

**Audit date:** 2027-01-01  
**Repository snapshot:** main at 09d30ba3e6431b25d7e015ca3260953b6a828415  
**Scope:** Presence and structural integrity of 16-field panel visual locks and character visibility matrices for Chapters 002–210.  
**Mode:** READ-ONLY. No active episode scripts, existing visual locks, existing matrices, character sheets, or canon files were modified by this audit.

## 1. Executive result

| Deliverable | Coverage | Missing / repair |
|---|---:|---|
| 16-field visual lock | 129 of 209 chapters | 80 chapters missing: 131–210 |
| Lock source synchronization | 129 source-current chapters; 0 stale-source lock files | No stale source SHA currently identified after Stage 1 reconciliation |
| Character visibility matrix | 105 of 209 chapters | 104 chapters missing: 041–064 and 131–210 |

**Important interpretation:** Chapters 002–029 contain the 16-field locks inside their active episode scripts. They are not missing simply because they do not have separate files under 11_VISUAL_BIBLE. Chapter 030–130 use separate visual-lock files.

## 2. Exact 16-field lock inventory

### A. Locks embedded in episode masters — Chapters 002–029

All 28 chapter masters contain panel-specific 16-field lock blocks. The audit checked the field sequence inside each lock block, not merely the presence of the phrase “16-field”.

| Range | Storage | Result |
|---|---|---|
| 002–010 | Embedded in episode master | Complete; 457 panel locks |
| 011–020 | Embedded in episode master | Complete; 504 panel locks |
| 021–029 | Embedded in episode master | Complete; 455 panel locks |

Chapter 008 also contains a 50-panel, 50-lock sequence validation. Its locks are embedded in the episode master; there is no separate CH008 lock file.

### B. Separate visual-lock files — Chapters 030–130

There are 101 separate files, one for each chapter from CH030_VISUAL_EXECUTION_LOCKS.md through CH130_VISUAL_EXECUTION_LOCKS.md.

The audit checked each file's panel headings and the numbered field sequence in every panel block. Every checked panel lock contains fields 1 through 16 in order.

**Source-SHA synchronization:**
- **Current source SHA:** Chapter 030 and Chapters 038–130.
- **Stale source SHA requiring reconciliation:** Chapters 031–037.

The seven stale files are:
- 11_VISUAL_BIBLE/CH031_VISUAL_EXECUTION_LOCKS.md
- 11_VISUAL_BIBLE/CH032_VISUAL_EXECUTION_LOCKS.md
- 11_VISUAL_BIBLE/CH033_VISUAL_EXECUTION_LOCKS.md
- 11_VISUAL_BIBLE/CH034_VISUAL_EXECUTION_LOCKS.md
- 11_VISUAL_BIBLE/CH035_VISUAL_EXECUTION_LOCKS.md
- 11_VISUAL_BIBLE/CH036_VISUAL_EXECUTION_LOCKS.md
- 11_VISUAL_BIBLE/CH037_VISUAL_EXECUTION_LOCKS.md

These seven files are **present and structurally complete**, but their recorded source SHA differs from the active episode master. They must be compared panel by panel against the current source, corrected where necessary, and then assigned the active source SHA. Do not merely replace the SHA without checking content.

### C. Missing visual locks — Chapters 131–210

No standalone 16-field lock files were found for Chapters 131–210, and the active episode masters in this range do not contain panel-level 16-field lock blocks.

**Missing lock range: 131–210 inclusive — 80 chapters.**

The scripts themselves are present. This is a visual-production specification gap, not a missing-story-script gap.

## 3. Character visibility matrix inventory

The following 14 matrix files were found and checked for panel-ID coverage and duplicate panel rows.

| Matrix file | Chapters | Panel rows | Result |
|---|---:|---:|---|
| CH002-010_CHARACTER_VISIBILITY_MATRIX.md | 002–010 | 457 | Complete; unique panel rows |
| CH011-020_CHARACTER_VISIBILITY_MATRIX.md | 011–020 | 504 | Complete; unique panel rows; text-derived crop conflicts documented |
| CH021-030_CHARACTER_VISIBILITY_MATRIX.md | 021–030 | 505 | Complete; unique panel rows; Chapter 026 has 55 panels |
| CH031-040_CHARACTER_VISIBILITY_MATRIX.md | 031–040 | 522 | Complete; unique sequential rows; Field 6/13 attachment gaps documented |
| CH065-073_CHARACTER_VISIBILITY_MATRIX.md | 065–073 | 453 | Complete; unique panel rows |
| CH074-082_CHARACTER_VISIBILITY_MATRIX.md | 074–082 | 458 | Complete; unique panel rows |
| CH083-091_CHARACTER_VISIBILITY_MATRIX.md | 083–091 | 405 | Complete; unique panel rows |
| CH092-100_CHARACTER_VISIBILITY_MATRIX.md | 092–100 | 405 | Complete; unique panel rows |
| CH101-105_CHARACTER_VISIBILITY_MATRIX.md | 101–105 | 272 | Complete; unique panel rows |
| CH106-110_CHARACTER_VISIBILITY_MATRIX.md | 106–110 | 287 | Complete; unique panel rows |
| CH111-115_CHARACTER_VISIBILITY_MATRIX.md | 111–115 | 225 | Complete; unique panel rows |
| CH116-120_CHARACTER_VISIBILITY_MATRIX.md | 116–120 | 225 | Complete; unique panel rows |
| CH121-125_CHARACTER_VISIBILITY_MATRIX.md | 121–125 | 225 | Complete; unique panel rows |
| CH126-130_CHARACTER_VISIBILITY_MATRIX.md | 126–130 | 225 | Complete; unique panel rows |
| **Total** | **105 chapters** | **5,168** | **All checked panel rows unique** |

### Missing character visibility matrices

- **Chapters 041–064:** 24 chapters. Chapters 011–040 are now covered; the 061–064 gap remains before the existing combined 065–073 matrix.
- **Chapters 131–210:** 80 chapters.
- **Total missing:** 104 chapters.

Do not rebuild matrices for 002–010 or 065–130 merely to change file names or split/merge ranges. The existing panel-level records should remain the source until a documented structural reason requires a change.

## 4. Consolidated chapter-range status

| Chapter range | 16-field lock | Character matrix | Required action |
|---|---|---|---|
| 002–010 | Complete; embedded in masters | Complete | Preserve; revalidate only if source changes |
| 011–020 | Complete; embedded in masters | Complete; 504 rows | Preserve matrix; reconcile documented Field 6 conflicts in a later lock pass |
| 021–029 | Complete; embedded in masters | Complete; included in CH021-030 matrix | Preserve matrix and existing locks |
| 030 | Complete; separate file, source-current | Complete; included in CH021-030 matrix | Preserve matrix and existing lock |
| 031–040 | Complete; separate files, source-current; exact 16 fields | Complete; 522 rows | Preserve matrix and locks; reconcile documented Field 6/13 attachment gaps in a later lock pass |
| 041–060 | Complete; separate files, source-current | Missing | Create matrices |
| 061–064 | Complete; separate files, source-current | Missing | Add these four chapters to an appropriately scoped matrix |
| 065–130 | Complete; separate files, source-current | Complete | Preserve; revalidate only if source changes |
| 131–210 | Missing | Missing | Create both deliverables |

## 5. Rules for the missing and future visual packages

The governing standard is 11_VISUAL_BIBLE/panel_visual_execution_standard.md.

For every chapter:
1. Use the active English-master episode as the story source. Record its current Git blob SHA in the lock file.
2. Create one unique 16-field lock for every narrative panel. The panel IDs must be sequential and match the script exactly.
3. Each lock must include all mandatory fields 1–16. Do not count repeated end-state notes, production notes, or duplicated headings as panels.
4. Field 6 must name only characters actually visible in the crop and identify their approved character sheets and outfit authority. Do not add characters based only on dialogue, POV ownership, off-panel presence, or chapter-level cast lists.
5. The visibility matrix must list each panel once, its visible-in-crop cast, exact sheet path(s), and crop/identity note. A character who is mentioned but not visible is not included as visible.
6. Anonymous observers, silhouettes, unidentified eyes, hidden speakers, and intentionally concealed figures remain anonymous. Never assign an internal character identity to a reader-facing anonymous figure unless the source explicitly authorizes it.
7. If an approved sheet is unavailable, mark TEXT-LOCK ONLY — REFERENCE NOT YET AVAILABLE. Do not invent a filename or substitute another character's sheet.
8. Apply the current background-level standard BG-0 through BG-3 to the environment/composition specification. Choose the least detailed level that preserves the panel's narrative and spatial purpose.
9. QC panel count, panel ID sequence, exact 16-field sequence, active source SHA, matrix row coverage, duplicate rows, sheet paths, and consistency between Field 6, Field 13, and the matrix.
10. Keep visual specification approval separate from artwork generation, lineart/color approval, lettering, final visual QC, binary archival, chapter completion, and publication/release.

## 6. Remediation priority

### Priority 1 — Repair source synchronization
**COMPLETE:** CH031–CH037 were compared against their historical source blobs and active masters. Only script-status metadata had changed; the seven source SHAs were reconciled without changing panel content. No stale source SHA is currently identified in Chapters 030–130.

### Priority 2 — Fill the matrix gap in existing locked chapters
Create panel-level matrices for the remaining gap in 041–064. Completed work units: 011–020, 021–030 and 031–040. Remaining practical work units:
- 041–050
- 051–060
- 061–070 (only 061–064 are missing; preserve 065–070 rows already in CH065-073)

### Priority 3 — Complete the visual package for 131–210
Create 16-field locks and matrices in eight 10-chapter batches:
- 131–140
- 141–150
- 151–160
- 161–170
- 171–180
- 181–190
- 191–200
- 201–210

### Priority 4 — Maintain the pipeline through Chapter 700
For every future 10-chapter story batch, complete and QC the story first, then create the lock files and matrices against the approved active script versions. The batch roadmap is in VISUAL_PRODUCTION_ROADMAP_001-700_BATCHES.md.

## 7. Audit limitations and approval boundary

- This is a repository inventory and structural audit of visual-lock/matrix coverage. It is not a re-audit of the story quality of every chapter from 002–210.
- Existing files were checked for panel headings, field sequence, source-SHA references where applicable, and matrix row coverage. This does not independently prove that every visual description is creatively ideal, every character sheet is attached to every artwork generation, or every environment reference exists.
- A complete lock or matrix does not prove that artwork has been generated or approved.
- Chapter 001 is outside this audit scope. Its previously recorded release status is not modified or reassessed here.
- No existing file was edited, replaced, renamed, or deleted as part of this read-only audit.



## Stage 1 remediation closeout — 2027-01-01

**Status: COMPLETE.** The seven previously stale source references in CH031–CH037 have been reconciled to the active English-master blob SHAs. Before updating, each historical source blob was compared with its active script: in every chapter, the only changed line was the script-status metadata changing from DRAFT to assistant-authored CANON under delegated creative authority. Narrative panels, panel order, dialogue, narration and SFX are unchanged. Structural verification confirms 50/50, 53/53, 50/50, 60/60, 58/58, 54/54 and 48/48 sequential panel locks respectively, each with exactly 16 ordered fields per panel (373 panels; 5,968 fields). No visual content was rewritten. Artwork and all downstream approval gates remain separate.


## Stage A2 closeout — Chapters 011–020 (2027-01-01)

**Status: COMPLETE.** Added `11_VISUAL_BIBLE/CH011-020_CHARACTER_VISIBILITY_MATRIX.md` with 504 unique panel rows (CH011 54; CH012–CH020 50 each). Each row maps the crop-specific visible cast/element, exact approved Akira/Amaya sheet path where applicable, and a note for partial crops or anonymous roles. The matrix is text-derived from the active episode Camera/Visual descriptions and embedded lock identity fields; rendered-image visibility remains subject to later artwork QC.

**Important source conflicts preserved, not silently repaired:** CH011 Field 6 says “No character visible” in all 54 locks despite explicit Akira/Amaya/hostile-presence visuals; CH012–013 contain some over-broad recurring-character references in prop inserts; CH016–017 have broad cast descriptions; CH018's broad identity references do not match the anonymous chamber cast; CH020 uses generic “no character required” wording despite Akira/officer/responder visuals. No episode master, 16-field lock, character sheet, dialogue or canon was changed in Stage A2.


## Stage A3 closeout — Chapters 021–030 (2027-01-01)

**Status: COMPLETE.** Added `11_VISUAL_BIBLE/CH021-030_CHARACTER_VISIBILITY_MATRIX.md` with 505 unique sequential panel rows across ten active English masters (CH021 50; CH022–025 50 each; CH026 55; CH027–030 50 each). All ten current source script SHAs are recorded in the matrix. Visible cast is mapped from crop-specific Camera/Visual descriptions; approved Akira, Amaya and Soren sheet paths are used where visible. Anonymous silhouettes, generic staff/civilians and the obscured Chapter 024 entity remain non-identifying. The Chapter 026 Amaya intercut remains location-opaque. No episode master, visual lock, character sheet, dialogue or canon was changed. Rendered-crop QC and all artwork/release gates remain separate.
