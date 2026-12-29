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

## 2026-12-29 — Owner establishes binding audit-to-canon policy
- **Decision:** Direct audit briefs submitted by the owner, including findings the owner identifies as Claude/editor-produced, are binding owner instructions for the stated scope.
- **Execution rule:** Apply specified corrections and DO NOT CHANGE constraints without asking for routine re-confirmation; synchronize source scripts, visual locks, prompts, continuity, QA and approval metadata.
- **Canon designation:** The owner explicitly designates Chapters 001–009 as CANON / creator-approved audit after completion of the Chapter 009 audit.
- **Approval boundary:** This status applies to written story/script canon and audit scope. Artwork, lineart, color, lettering/layout, final visual QC, archival, chapter completion and release approval remain separate.
- **Authority:** Creator / publisher explicit instruction.
