# CHANGE AND APPROVAL LOG

This log records repository-level structural and governance decisions. Story canon decisions remain in the relevant domain source, CHANGELOG.md, and CONTINUITY_LOG.md.

## 2026-12-28 — Publisher authorizes production-control improvements
- **Decision:** Publisher approved incremental repository organization improvements.
- **Scope:** Add project charter, production-status definitions, change/approval governance, chapter status index, and visual reference index.
- **Migration policy:** Preserve existing top-level folders and authoritative files. No bulk folder renames or asset moves in this pass.
- **Authority:** Publisher retains final canon, artwork, and release approval.
- **Implementation:** Add `00_PROJECT_CONTROL/`; add `13_AI_CONTEXT/CHAPTER_STATUS_INDEX.md`; add `11_VISUAL_BIBLE/REFERENCE_INDEX.md`; link these documents from repository entry points.
- **Non-goals:** No story rewrite, canon retcon, chapter status promotion, artwork approval, or claim that unverified assets are complete.
- **Verification requirement:** Fetch each created/updated file after commit and confirm paths, links, and content.
