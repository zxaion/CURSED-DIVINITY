# PROJECT CHARTER — SEVEN SAGA

**Status:** Active governance document  
**Owner / final authority:** Publisher  
**Repository:** https://github.com/zxaion/SEVEN-SAGA

## Purpose
This repository is the canonical source of truth for SEVEN SAGA's story canon, episode scripts, visual references, production state, and approval history. Conversation context is a working aid, never a substitute for the repository.

## Authority order
1. Publisher's latest explicit decision, when recorded in the repository.
2. `CANON_RULES.md` and the relevant authoritative domain document.
3. The current approved episode script and its panel-specific visual locks.
4. Current continuity ledgers and audit reports.
5. Proposed documents, drafts, brainstorms, and conversation notes.

If two sources conflict, do not silently choose one. Record the conflict, identify affected files, and request or apply the appropriate publisher decision.

## Roles
- **Publisher:** owns final approval, canon overrides, release authorization, and acceptance of artwork.
- **Editorial / production assistant:** researches repository context, drafts and revises scripts, maintains continuity, proposes structural improvements, performs documented QC, and records changes accurately.
- **Artwork status:** generation, line-art approval, color approval, archival verification, and chapter approval are separate facts. Never infer one from another.

## Canon and change control
- Preserve story foundations unless the publisher explicitly authorizes a story-level change.
- Mark uncertain material PROPOSED / OPEN / DRAFT; do not present it as locked canon.
- For a canon-affecting decision, update the authoritative domain source and synchronize CHANGELOG.md and 13_AI_CONTEXT/CONTINUITY_LOG.md.
- For episode changes, synchronize source script, panel visual locks, prompts, continuity handoff, QC, and chapter status where applicable.
- Never overwrite a file without fetching its current version and SHA first.
- Never claim a file, image, approval, test, or commit exists without verifying it.

## Production language and visual direction
- English is the production master; Indonesian is a separate localization sharing the same story facts.
- Japanese manga visual language governs character drawing, acting, expressions, and visual storytelling.
- Webtoon governs vertical panel layout, scroll flow, reading direction, and pacing only.
- Use the active 16-field panel standard in `11_VISUAL_BIBLE/panel_visual_execution_standard.md`.

## Operating procedure
Follow `00_PROJECT_CONTROL/AI_EDITORIAL_PRODUCTION_PROTOCOL.md` for repository-first intake, source authority, editorial batches, visual locks, artwork evidence, QC, commit discipline, and session closeout.

## Required handoff
Before continuing work in a fresh session, read:
1. `README.md` and `MASTER_INDEX.md`
2. `CANON_RULES.md`
3. This folder's `PRODUCTION_STATUS.md`
4. `13_AI_CONTEXT/CURRENT_STATE.md`, `NEXT_TASKS.md`, and `CONTINUITY_LOG.md`
5. `13_AI_CONTEXT/CHAPTER_STATUS_INDEX.md`
6. `11_VISUAL_BIBLE/REFERENCE_INDEX.md`
7. The latest relevant audit and the exact chapter/domain references for the task.

## Publisher gate
No chapter becomes publisher-approved or release-ready merely because editorial work or visual locks are complete. The publisher's explicit approval must be recorded in the appropriate approval log.
