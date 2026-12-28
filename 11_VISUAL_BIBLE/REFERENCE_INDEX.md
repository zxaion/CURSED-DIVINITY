# VISUAL REFERENCE INDEX

**Last checked:** 2026-12-28  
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

**Integrity warning from the 2026-12-28 repository inspection:** three root-level image entries — `Akira date outftt.png`, `Amaya outfit.png`, and `Amaya.png` — were reported by GitHub with a size of only 2 bytes and the same blob SHA. They are not safe to treat as usable visual references until repaired and re-verified. This warning applies only to those exact root-level entries, not to the written outfit specifications.

## Panel reference package
For every panel, list only the characters and props actually visible. Attach the exact approved identity sheet and outfit reference for each visible recurring character, plus environment and prop references where available. If a needed reference is missing or its approval state is unclear, state that explicitly in the panel lock and do not fabricate a path.
