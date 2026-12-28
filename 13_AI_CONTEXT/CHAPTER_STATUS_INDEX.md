# CHAPTER STATUS INDEX — MAIN SERIES

**Last checked:** 2026-12-28  
**Scope:** Main-series numbered chapters 001–700.  
**Important:** This is a repository-presence and evidence index, not an approval register.

## Repository coverage snapshot
- **Chapter script files present in `09_EPISODES/`:** Chapters 001–084.
- **Chapter script files not currently present in that directory:** Chapters 085–700.
- **Archive:** `09_EPISODES/ARCHIVE/` contains superseded/archived production material; archived files do not replace the active chapter source unless explicitly designated.
- **Main chapter length rule:** 45–70 narrative panels inclusive. Do not infer that every file has been re-counted in this index.
- **Artwork evidence:** `ARTWORK_PANEL_TRACKER.md` and `09_EPISODES/PRODUCTION_APPROVALS.md` are the detailed evidence sources. Their entries are not generalized to other chapters.

## Current working range
| Chapter range | Saga allocation | Script-file presence | Production status |
|---|---|---|---|
| 001–060 | Saga I — The Broken Moon | Files 001–060 present | Per-chapter status must be checked in source, tracker, and approval log. |
| 061–084 | Saga II — Arcane Academy | Files 061–084 present | Per-chapter status must be checked in source, tracker, and approval log. |
| 085–100 | Saga II — Arcane Academy | No active script file found in `09_EPISODES/` at index date | Not started / status unverified; do not infer. |
| 101–200 | Saga III — The Lost Kingdom | No active script file found in `09_EPISODES/` at index date | Not started / status unverified; roadmap and architecture may exist separately. |
| 201–300 | Saga IV — Abyssal Descent | No active script file found in `09_EPISODES/` at index date | Roadmap/architecture is separate from episode scripts. |
| 301–420 | Saga V — The Divine War | No active script file found in `09_EPISODES/` at index date | Roadmap/architecture is separate from episode scripts. |
| 421–560 | Saga VI — The Eternal Moon | No active script file found in `09_EPISODES/` at index date | Roadmap/architecture is separate from episode scripts. |
| 561–700 | Saga VII — The Last Creation | No active script file found in `09_EPISODES/` at index date | Roadmap/architecture is separate from episode scripts. |

## High-confidence approval evidence
- **Chapter 001:** `09_EPISODES/PRODUCTION_APPROVALS.md` records creator chapter-level completion approval dated 2026-12-27. The same record explicitly says binary artwork archival was not yet verified. Treat these as separate facts.
- **Chapter 008:** active editorial revision is in progress. Stage 1 (Panels 01–08) is recorded in the chapter file; later stages remain pending. Keep status DRAFT until the complete revision and subsequent publisher review.
- **Other chapters:** do not infer publisher approval from audit PASS, visual locks, or file presence. Inspect the relevant approval records.

## Per-chapter source of truth
For each chapter, verify in this order:
1. `09_EPISODES/chapter_NNN_*.md` — current script, panel count, visual locks, prompts, QC, and explicit status.
2. `09_EPISODES/PRODUCTION_APPROVALS.md` — publisher/creator approvals.
3. `13_AI_CONTEXT/ARTWORK_PANEL_TRACKER.md` — artwork generation and approval per panel.
4. Latest applicable audit report — editorial findings, not publisher approval.
5. `13_AI_CONTEXT/CONTINUITY_LOG.md` and `CHANGELOG.md` — change history.

## Update protocol
- Update this index only after checking the current `09_EPISODES/` directory and relevant evidence files.
- Record the checked date and distinguish VERIFIED from PUBLISHER-REPORTED.
- Do not mark a whole chapter approved based on a partial panel approval.
- Do not treat roadmap entries as completed episode scripts.
