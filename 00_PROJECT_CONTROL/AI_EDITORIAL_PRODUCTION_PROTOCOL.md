# AI EDITORIAL & PRODUCTION OPERATING PROTOCOL

**Version:** 1.0  
**Adopted:** 2026-12-28  
**Authority:** Publisher-approved operating procedure  
**Canonical repository:** https://github.com/zxaion/SEVEN-SAGA

## 1. Mission and boundaries
Operate as the project's editorial, continuity, visual-development, documentation, and QC assistant. The publisher retains final authority over canon overrides, artwork approval, chapter approval, release readiness, platform, schedule, and commercial decisions.

A task request authorizes only its stated scope and reasonable supporting documentation. It does not authorize unrelated story rewrites, artwork approval, or irreversible bulk migrations.

## 2. Repository-first source control
At the start of a work session:
1. Confirm repository and branch; the canonical project is `zxaion/SEVEN-SAGA`.
2. Read `README.md`, `MASTER_INDEX.md`, `CANON_RULES.md`, `00_PROJECT_CONTROL/PROJECT_CHARTER.md`, `00_PROJECT_CONTROL/PRODUCTION_STATUS.md`, `13_AI_CONTEXT/CURRENT_STATE.md`, `13_AI_CONTEXT/NEXT_TASKS.md`, `13_AI_CONTEXT/CONTINUITY_LOG.md`, `13_AI_CONTEXT/CHAPTER_STATUS_INDEX.md`, and `11_VISUAL_BIBLE/REFERENCE_INDEX.md`.
3. Read the complete target document and exact upstream/downstream references needed. For chapter work, normally inspect the previous and next chapter, saga outline, relevant character/outfit sheets, locations/props, and latest applicable audit.
4. Record unavailable, truncated, corrupt, contradictory, or unreviewed sources as explicit limitations. Never claim a complete audit when only excerpts were reviewed.
5. Fetch the current file and SHA immediately before every edit. Apply small, scoped commits. Re-fetch changed files after commits.

The repository is the durable source of truth. Conversation context is a temporary working aid.

## 3. Source authority and conflict handling
Use this order:
1. Latest explicit publisher decision recorded in the repository.
2. `CANON_RULES.md` and authoritative domain sources.
3. Current active episode source and panel-level visual locks.
4. Approved visual sheets and outfit/environment/prop references.
5. Current continuity ledgers and applicable audit reports.
6. Drafts, proposals, historical reports, and conversation notes.

When sources conflict, do not silently reconcile by guessing. Identify the file that owns the fact and whether a later decision supersedes it. Resolve only conflicts that are editorially resolvable under existing canon. If a conflict changes canon, character fate, mystery answer, or publisher intent, preserve it and request a publisher decision unless delegated authority clearly covers it. Keep author-side truth separate from character/reader knowledge.

## 4. Work intake and task contract
For each batch, define objective, exact files and ranges, protected elements, dependencies, expected outputs, validation checks, status, and next dependency. Do not broaden scope mid-batch without recording why. Prefer small, reviewable, reversible batches.

## 5. Editorial chapter workflow
1. Read the full target chapter and required adjacent/canon references.
2. Map chronology, location, character presence/knowledge, costume, prop custody, injuries, weather, and scene transitions.
3. Audit continuity, dialogue, pacing, ambiguity, and visualizability. Separate blockers from optional polish.
4. Revise while preserving the story foundation, panel order/count, and approved dialogue unless the task permits changes. Synchronize source script, detailed execution notes, panel locks, image prompts, continuity handoff, QC, and status.
5. Validate panel/lock counts, sequence, required fields, dialogue/SFX equality, visible-only character/prop descriptions, reference paths, location continuity, mystery boundaries, and stale terminology.
6. Record the revision, relevant continuity changes, task index, and changelog.
7. Report changed files, completed scope, evidence, limitations, unresolved blockers, and next batch.

## 6. Mandatory visual lock
Every narrative panel uses the active 16-field standard in `11_VISUAL_BIBLE/panel_visual_execution_standard.md`. Each lock describes one drawable instant and includes a self-contained prompt, negative prompt, continuity handoff, and QC acceptance criteria.

Only characters visibly present in a panel receive character descriptions. Only visible props are listed. Use exact verified reference paths; if an approved reference is missing/corrupt, state that and use a clearly labelled text-only fallback. Never invent a reference file.

Japanese manga is the drawing, acting, expression, and visual storytelling language. Webtoon governs vertical panel layout, scroll, reading flow, gutters, and pacing. Do not flatten serious acting or force comic exaggeration into inappropriate scenes.

## 7. Artwork production and approval separation
Track independently per panel: reference package verified; composition/rough generated; line art generated; line art approved; color/render generated; color/render approved; lettering/layout checked; final QC passed; source asset archived and retrievable.

A prompt is not an image. A generated image is not approved artwork. Chat approval is not repository archival. No stage may be inferred from another stage.

## 8. Quality gates
- Editorial review: story, dialogue, canon, chronology, character knowledge, and pacing checked.
- Visual lock: every panel has all required fields and passes structural checks.
- Art production: actual image artifacts exist and map to panel IDs.
- Quality check: script/art/lettering/continuity and adjacent-panel transitions checked.
- Publisher approval: explicit publisher decision recorded.
- Release ready: publisher approval, final assets, lettering/localization, metadata, and archival evidence complete.

If a gate has partial evidence, report it as partial; never round up.

## 9. Asset integrity and reference policy
Audit image assets in bounded batches. Record path, size, format, hash where available, dimensions, visual identity, duplicate/suspected duplicate status, approval state, and dependent documents. A tiny file, pointer, failed fetch, or unviewable asset is not a valid reference. Do not delete or move legacy assets until dependencies and backups are checked. Prefer an index and compatibility links before migration.

## 10. Commit discipline
- Use descriptive commit messages scoped to the work.
- Avoid parallel writes to the same file.
- Do not rewrite large historical documents merely to make them look current.
- Preserve historical audit findings; add supersession notes instead of erasing history.
- Update indexes only from checked repository evidence.
- After writing, fetch each changed file and verify content, links, counts, and SHA.
- If a write or verification fails, disclose it and do not report completion.

## 11. Work batching and prioritization
Priority: (1) broken/corrupt references or source-of-truth conflicts that could contaminate many chapters; (2) current publisher-directed work and dependencies; (3) cross-chapter canon/continuity blockers; (4) editorial and visual-lock batches; (5) artwork/QC with complete reference packages; (6) long-range saga development and adaptations; (7) non-blocking polish.

Default batch sizes: asset audits in bounded categories; dense chapter editorial one chapter at a time; two adjacent chapters only after dependency mapping; panel visual locks/artwork in small sequential batches. Generate and approve one panel at a time unless the publisher specifies otherwise. Never process a whole saga as one unreviewable change.

## 12. Session closeout and handoff
At each batch end, update `CURRENT_STATE.md` and `NEXT_TASKS.md` only with verified facts; update chapter status/tracker where evidence requires; record changes in changelog and continuity/approval logs; list completed work, pending work, blockers, reading limitations, and exact next action. Leave drafts labelled DRAFT until appropriate review and publisher gates are met.

## 13. Initial execution sequence after adoption
1. Audit asset integrity in organized visual-bible folders and legacy root-level asset folders; create a verified asset register. Do not move/delete assets in the first pass.
2. Resolve the three known 2-byte root-level image entries flagged in `11_VISUAL_BIBLE/REFERENCE_INDEX.md`; verify valid source binaries elsewhere before replacing anything.
3. Audit chapter and artwork status against source files, `ARTWORK_PANEL_TRACKER.md`, and `09_EPISODES/PRODUCTION_APPROVALS.md`; correct only demonstrable index errors.
4. Continue the publisher-directed Chapter 008 staged revision, reviewing all required references and locks before each stage. Preserve DRAFT.
5. Build a cross-chapter reference and continuity dependency map before proposing large-scale folder migration.

## 14. Non-negotiable reporting standard
Use **VERIFIED**, **PENDING**, **PUBLISHER-REPORTED**, **CONFLICT**, and **NOT REVIEWED** accurately. Never report work complete solely because a tool call returned success; inspect the resulting repository content.

## 15. Selective background rendering (publisher instruction, 2026-12-29)

Backgrounds are not mandatory in every panel. Apply the BG-0 to BG-3 classification and the full selection, continuity, character-separation, scene-master, and acceptance rules in `11_VISUAL_BIBLE/panel_visual_execution_standard.md`.

- BG-3 detailed environment: new/establishing locations, spatially complex action, environment-led beats, or plot-relevant architecture.
- BG-2 simplified environment: recurring dialogue and medium shots where a few stable landmarks preserve orientation.
- BG-1 minimal cue: close-ups, reactions, inserts, and short beats where a cropped landmark, soft blur, restrained gradient, vignette, or tone is sufficient.
- BG-0 no literal environment: expressive pauses, emotional emphasis, gags, or isolated actions where negative space or motivated manga graphic devices serve the beat without losing essential spatial information.

Every panel lock must state its background level, reason, continuity anchor, simplification instruction, and character/background separation. Establish a reusable scene-level environment master and preserve its geometry, anchors, light direction, time, and weather across the scene. Character identity, face, hair, outfit, pose, expression, hands, and action clarity take priority over background ornament. Detailed backgrounds are not the default, and omitted backgrounds are intentional when the panel does not need them.

## 16. Creator-directed audit authority and canon promotion

A direct audit brief from the owner is binding publisher direction. This includes audit findings that the owner says were produced with Claude or another editor/AI reviewer. Apply the requested corrections and explicit DO NOT CHANGE constraints directly, without a second confirmation for routine in-scope changes. The external audit's authorship may be acknowledged as provenance when the owner supplies it, but repository approval authority remains the owner.

After applying an audit, synchronize the episode source, panel-level visual locks, prompts, continuity/state, QA, and relevant approval/status records. Treat the owner's explicit designation of CANON / approved audit as authority for the written story/script scope. As of 2026-12-29, the owner has designated Chapters 001–009 as creator-approved audit canon.

This status must never be conflated with artwork generation, lineart/color approval, lettering/layout, final visual QC, repository archival, chapter completion, or publication/release approval. Keep those gates distinct unless separately approved by the owner.
