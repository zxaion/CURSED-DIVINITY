# VISUAL REFERENCE INDEX

**Last checked:** 2026-12-29 — panel-level dependency mapping completed for Chapters 001–084; selected supplied-reference hashes checked  
**Purpose:** Find the authoritative identity, outfit, environment, and prop references before writing panel locks or generating artwork.

## Reference priority
1. Latest publisher-approved visual sheet and explicit written approval.
2. Character-specific canon dossier and current outfit specification.
3. Organized files under `11_VISUAL_BIBLE/`.
4. Legacy/root-level assets only after their binary integrity and current approval are verified.
5. Text-only fallback, clearly labelled **TEXT-LOCK ONLY — REFERENCE NOT YET AVAILABLE**.

Never invent a filename or treat an unreviewed concept image as an approved reference.

## Organized reference locations
| Category | Location | Use |
|---|---|---|
| Character sheets | `11_VISUAL_BIBLE/CHARACTER_SHEETS/` | Identity, face, hair, eyes, proportions, turnarounds and expressions. |
| Outfit sheets | `11_VISUAL_BIBLE/OUTFITS/` | Garment layers, accessories, footwear, silhouette and outfit continuity. |
| Art direction | `11_VISUAL_BIBLE/art_direction.md` | Comic-wide rendering and style constraints. |
| Panel execution | `11_VISUAL_BIBLE/panel_visual_execution_standard.md` | Mandatory 16-field panel specification. |
| Primary validation | `11_VISUAL_BIBLE/primary_visual_validation.md` | Approved primary identity/environment validation rules. |

## Character-sheet coverage — reconciled 2026-12-28

The current repository contains the following distinct character-sheet groups:

- `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_01–BATCH_07/`: 62 numbered main-series character sheets.
- `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_08/`: 17 supplementary faction/historical character sheets; these do not expand the numbered main-series roster.
- `New character/`: 10 uploaded Batch 09 main-series character sheets, roster numbers 64–73. The folder's `README.md` maps all ten files to the active names and roles. Treat these as main-series visual references, not as film/adaptation cast.
- `Character sheet/THE ROOFTOP WATCHER 1 — VEIL.png`: one validly stored PNG by metadata/header spot-check. **Veil is already an official canon character**: the male tritagonist whose single final-conflict punch weakens Astaroth. His identity and personal details remain creator-reserved and concealed until the creator authorizes disclosure. This is a publisher-approved character sheet and is authoritative for Veil's visual production. Keep the character's narrative identity and personal details concealed until creator authorization.
- `12_ADAPTATIONS/Adaptation sheet char/`: seven film-only character sheets; keep separate from the 700-chapter main-series roster.

The written main-cast index defines 73 main-series identities: 62 Batch 01–07, ten integrated Batch 09 identities, and Veil. Batch 08's 17 supplementary identities are not counted again in the main-series total.

See [Asset Integrity Register](ASSET_INTEGRITY_REGISTER.md) for the complete 128-image metadata manifest, integrity findings, and review limits. See [Visual Asset Dependency Map](ASSET_DEPENDENCY_MAP.md) for character-to-sheet, outfit, environment, weapon, transformation, and registered debut dependencies. The panel-level map is split into [001–014](ASSET_DEPENDENCY_MAP_001-014.md), [015–028](ASSET_DEPENDENCY_MAP_015-028.md), [029–042](ASSET_DEPENDENCY_MAP_029-042.md), [043–056](ASSET_DEPENDENCY_MAP_043-056.md), [057–070](ASSET_DEPENDENCY_MAP_057-070.md), and [071–084](ASSET_DEPENDENCY_MAP_071-084.md). See [Asset Catalog & Visual Verification Queue](ASSET_CATALOG_AND_VERIFICATION_QUEUE.md) for non-character asset classification and outstanding image checks.

## Character source documents
- Akira Kurogane: `04_CHARACTERS/akira_kurogane.md`
- Akira daily outfit: `04_CHARACTERS/akira_daily_outfit.md`
- Amaya Kurogane: `04_CHARACTERS/amaya_kurogane.md`
- Amaya daily outfit: `04_CHARACTERS/amaya_daily_outfit.md`
- Astaroth: `04_CHARACTERS/astaroth.md`
- Veil: `04_CHARACTERS/veil.md`
- Main cast index: `04_CHARACTERS/character_index.md`

## Legacy asset folders requiring validation
The repository also contains root-level folders such as `Character sheet/`, `New character/`, `Enviorment/`, `Seven origin weapon/`, and `Seven transform/`. These are retained in place to avoid breaking existing links. Before relying on any item:
- verify the file can be fetched/opened as an image;
- check that its identity and version match the current character/domain source;
- record whether it is approved, exploratory, or superseded;
- do not silently move or rename it.

**Integrity warning confirmed by the 2026-12-28 audit:** three root-level image entries — `Akira date outftt.png`, `Amaya outfit.png`, and `Amaya.png` — are each 2 bytes and share the same Git blob SHA. Their stored payload is not a PNG image. Do not use them as visual references. The organized Akira identity sheet, seven Akira outfit variants, and Amaya identity sheet are separate validly stored files; no exact approved replacement was found for the old Akira date outfit or Amaya outfit image. The written outfit specifications remain text authorities, not image sheets.

Full metadata and limitations: [Asset Integrity Register](ASSET_INTEGRITY_REGISTER.md).

## Panel reference package
For every panel, list only the characters and props actually visible. Attach the exact approved identity sheet and outfit reference for each visible recurring character, plus environment and prop references where available. If a needed reference is missing or its approval state is unclear, state that explicitly in the panel lock and do not fabricate a path.


## Publisher approval authority — 2026-12-28

The publisher has explicitly confirmed that **all character sheets uploaded to this repository are official designs already approved by the publisher**. This applies to the character-sheet assets across the organized main-series batches, supplementary character-design batches, the Veil sheet, and adaptation character-sheet folders. Do not request visual-design approval again for these uploaded sheets. Use the relevant approved sheet as the visual authority for its character.

Approval and file integrity are separate states: the three 2-byte root-level PNG stubs remain technically invalid and must not be used as image inputs. Their invalidity does not revoke approval of the separate organized character sheets. Full binary decoding and technical integrity checks remain pending where not yet performed.


## Panel-level reference coverage — checked 2026-12-29

- **4,274 unique panel rows** are mapped across active Chapters 001–084. The maps capture character matches labelled VISUAL or SPEAKER/MENTION — VISIBILITY CHECK, exact repository paths, written location cues, and visible/environment cues.
- Character mapping is text-derived from active panel source and matching visual-lock blocks. Speaker-only or incidental mentions are flagged for visibility confirmation, not treated as confirmed image attachments. It is not a claim that every reference image has been visually inspected or that every image is correct for every panel.
- Exact binary matches against supplied attachments are confirmed for the organized Akira and Amaya identity sheets.
- The supplied pendant image is a visual candidate only; its binary SHA does not match either PNG in the misnamed `Enviorment/` directory. Both repository images are pendant-like but neither is a verified match to the supplied oval pendant candidate. **No dedicated location/environment sheet has been verified.**
- The 11 weapon/artifact and eight transformation images remain in a visual verification queue; filenames alone do not establish their canon identity or panel use.
- Veil's sheet is publisher-approved as a visual reference, but the creator-reserved appearance schedule remains strict: no assignment to Chapters 001–084.

## Phase 2 classification update — 2026-12-29
- Enviorment/Liontin shet 2.png and Enviorment/Lionyin shet 1.png are pendant-like images, not environment sheets. Neither matches the publisher-supplied oval dark-cord pendant candidate; neither is approved as the Moonveil Pendant.
- No approved location/environment reference sheet has been verified. Use script-defined environment locks and label missing references TEXT-LOCK ONLY — REFERENCE NOT YET AVAILABLE.
- Transformation filenames are candidate labels only. Solaris.png has a filename mismatch against canonical Solarius. Resonara.png is confirmed as Akira's seventh named transformation, while Genesis remains the seventh Divine Origin. Null genesis.png is a separate final-conflict transformation/manifestation; its revised visual remains a proposal. Do not attach any transformation asset to a panel without visual approval.
- Full visual certification of all eight transformation binaries remains pending; no binary was promoted to APPROVED by this pass.

## Chapter 002–010 character-sheet visibility audit — 2027-01-01
- The authoritative panel-by-panel character mapping for Chapters 002–010 is `11_VISUAL_BIBLE/PANEL_ASSET_DEPENDENCIES_001-010.md`.
- Field 6 of every 16-field visual lock now names only the characters visible in that panel crop and identifies the exact approved character-sheet path. Field 13 carries the matching panel-specific attachment paths. Do not add a named character merely because the character is mentioned in dialogue or exists elsewhere in the scene.
- Chapter 004's in-story Unidentified Visitor is internally mapped to Alaric Voss's approved sheet in P24–P26, P28, P30, P32–P33 and P35. Keep the name Alaric Voss out of reader-facing dialogue, narration and visible lettering.
- The Red-Eyed Stranger is internally mapped to Eryndor Kest's sheet for the single eye insert in Chapter 008 P50, the visible stranger crops in Chapter 009, and the returning stranger crops in Chapter 010. Use only the sheet details visible in each crop; keep the in-story name undisclosed.
- Anonymous observers remain deliberately unassigned: Chapter 002 P52–P54; Chapter 003 observer crops; Chapter 006–007 rooftop silhouettes; and Chapter 008 watcher silhouettes. Do not attach Mirelle Sable or Veil without explicit canon confirmation.
- Chapter 002 P01–P02 remain unchanged and approved.
- **Per-panel visibility index:** `11_VISUAL_BIBLE/CH002-010_CHARACTER_VISIBILITY_MATRIX.md` — all 457 panels, visible cast, exact sheet attachment and crop note.

## Chapter 065–073 visibility references — 2027-01-01
- **Panel-by-panel character index:** `11_VISUAL_BIBLE/CH065-073_CHARACTER_VISIBILITY_MATRIX.md` — 453 panels, actual visible cast, exact approved sheet paths and crop notes.
- **Visual-lock files:** `CH065_VISUAL_EXECUTION_LOCKS.md` through `CH073_VISUAL_EXECUTION_LOCKS.md` — one 16-field lock per panel, matching Field 6/13 character-sheet attachments and BG-0–BG-3 reasoning.
- Academy environment and location references remain text-locked; no unapproved environment filenames or insignia are inferred.

## Chapter 074–082 visibility and visual execution references — 2027-01-01
- **Panel-by-panel visible-cast index:** `11_VISUAL_BIBLE/CH074-082_CHARACTER_VISIBILITY_MATRIX.md` — 454 panels, actual visible recurring cast, exact character-sheet paths and crop notes.
- **Visual locks:** `CH074_VISUAL_EXECUTION_LOCKS.md` through `CH082_VISUAL_EXECUTION_LOCKS.md` — one 16-field lock per panel; source SHA and Field 6/13 references must match the active scripts.
- **Environment references:** Academy rooms, corridors, tournament floor, records annex and safe halls remain TEXT-LOCK ONLY; no approved recurring environment sheet is verified.
- **Voice cards:** `13_AI_CONTEXT/CH074_082_CHARACTER_VOICE_CARDS.md` — Akira, Amaya, Natsuki, Reina Ashford, Shirome, Haruto, Hiroki, Daichi, Maren, Elowen, Yuto and unnamed institutional roles.
