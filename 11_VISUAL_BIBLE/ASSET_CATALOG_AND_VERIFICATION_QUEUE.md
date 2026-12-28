# Asset Catalog and Visual Verification Queue

**Repository:** `zxaion/SEVEN-SAGA` · branch `main`  
**Audit date:** 2026-12-29  
**Scope:** Non-character identity assets, outfit variants, pendant candidates, weapon/artifact sheets, transformation sheets, film-only sheets, and invalid image stubs.

## Summary

| Category | Count | Current dependency decision |
|---|---:|---|
| Main-series character sheets in organized batches 01–07 | 62 | Panel links are in the six panel maps; full binary inspection remains pending |
| Supplementary Batch 08 character sheets | 17 | Keep separate from numbered main-series roster; attach only if named/visible in active script |
| Batch 09 main-series character sheets | 10 | Exact paths retained under `New character/`; panel maps use them where explicit names occur |
| Veil character sheet | 1 | Publisher-approved visual reference; creator-reserved character; no assignment in Chapters 001–084 |
| Akira outfit variants | 7 | Legacy variants; `04_CHARACTERS/akira_daily_outfit.md` remains current daily outfit authority |
| Amaya outfit PNGs | 0 | `04_CHARACTERS/amaya_daily_outfit.md` is the written authority |
| Pendant candidates in `Enviorment/` | 2 | One likely pendant candidate, one unclassified; neither is treated as an environment sheet |
| Origin weapon / artifact images | 11 | Semantic identity and panel use unverified |
| Transformation images | 8 | Semantic identity and panel use unverified |
| Film-only character sheets | 7 | Separate adaptation production; never use for main-series character mapping |
| Invalid root-level PNG stubs | 3 | Excluded from all dependencies |

## Panel-level mapping coverage

Six panel maps enumerate each unique narrative panel ID in active Chapters 001–084:

- [Chapters 001–014](ASSET_DEPENDENCY_MAP_001-014.md)
- [Chapters 015–028](ASSET_DEPENDENCY_MAP_015-028.md)
- [Chapters 029–042](ASSET_DEPENDENCY_MAP_029-042.md)
- [Chapters 043–056](ASSET_DEPENDENCY_MAP_043-056.md)
- [Chapters 057–070](ASSET_DEPENDENCY_MAP_057-070.md)
- [Chapters 071–084](ASSET_DEPENDENCY_MAP_071-084.md)

Each panel row captures the exact chapter source, panel ID, explicit named-character reference paths, location cue, and visible/environment dependency cue. This is a text-derived dependency map. It does not claim that every PNG has been visually decoded or that every location has a dedicated environment sheet.

## Non-character asset manifest

### Pendant / misfiled legacy folder (2)

| Exact repository path | Bytes | Git blob SHA | Mapping status |
|---|---:|---|---|
| `Enviorment/Liontin shet 2.png` | 2737069 | `ed776e4b3843f844c6a8c254c1a083a50d7657c5` | PENDANT CANDIDATE — conversation reference visually inspected; repository binary not matched |
| `Enviorment/Lionyin shet 1.png` | 2519557 | `c39e100b3b2953d27d422dd2c7382278e57da632` | UNCLASSIFIED IMAGE — inspect before assigning |

### Akira outfit variants (7)

| Exact repository path | Bytes | Git blob SHA | Mapping status |
|---|---:|---|---|
| `11_VISUAL_BIBLE/OUTFITS/AKIRA/Combat 1.png` | 2264769 | `b32cbcaed0bab6f78f69a49ed30589a303b344a2` | LEGACY VARIANT — current outfit text authority controls use |
| `11_VISUAL_BIBLE/OUTFITS/AKIRA/Home relax.png` | 2071829 | `5492417d632472eed381a1302c438ba1b68997c0` | LEGACY VARIANT — current outfit text authority controls use |
| `11_VISUAL_BIBLE/OUTFITS/AKIRA/Rainy.png` | 2169378 | `b1dd253b521827be86bd016c45c0b3be3293d2c0` | LEGACY VARIANT — current outfit text authority controls use |
| `11_VISUAL_BIBLE/OUTFITS/AKIRA/School outfit.png` | 2121674 | `7d2ad3abda224854941018439ef0696586765c9a` | LEGACY VARIANT — current outfit text authority controls use |
| `11_VISUAL_BIBLE/OUTFITS/AKIRA/Summer.png` | 1953217 | `47547d518a3b0ec3ae0c079cd05541d144ceee13` | LEGACY VARIANT — current outfit text authority controls use |
| `11_VISUAL_BIBLE/OUTFITS/AKIRA/Training.png` | 2320833 | `ccddac23f7c30220799a24b7b95b1546278992e8` | LEGACY VARIANT — current outfit text authority controls use |
| `11_VISUAL_BIBLE/OUTFITS/AKIRA/Winter.png` | 2384803 | `5f0d71951b089a5b4138d7f05bf3c90b1517a9be` | LEGACY VARIANT — current outfit text authority controls use |

### Origin weapons / artifact concepts (11)

| Exact repository path | Bytes | Git blob SHA | Mapping status |
|---|---:|---|---|
| `Seven origin weapon/ARBARA_septem.png` | 1904553 | `10d949c39221bf68eef369cb7d5b611f6f97afce` | METADATA ONLY — image content not inspected |
| `Seven origin weapon/Aetherion-axis&yara.png` | 2682130 | `2323862b0c6daa9b3142fee839d7b77725afaf7b` | METADATA ONLY — image content not inspected |
| `Seven origin weapon/Axis.png` | 2609471 | `bbf57c457cc00b7296317381277a885908f48776` | METADATA ONLY — image content not inspected |
| `Seven origin weapon/Cronos-realm.png` | 2297705 | `a6880d62132428e37d1802413d77675a2efdf33a` | METADATA ONLY — image content not inspected |
| `Seven origin weapon/NOXARIS — ECLIPSE REAPER.png` | 1815429 | `d9d5b9490a4bc88e7c42b91988d3c705d46d4a56` | METADATA ONLY — image content not inspected |
| `Seven origin weapon/Resonara_ luxio&zava.png` | 2846706 | `5e4b197199ac17570f195670253e8359c29b396c` | METADATA ONLY — image content not inspected |
| `Seven origin weapon/SOLARIUS — REGALIA.png` | 2351276 | `8f78e9edd5e8ad1c72195c0f7822dd323ee09970` | METADATA ONLY — image content not inspected |
| `Seven origin weapon/Terranus-Gaia fist.png` | 3068154 | `361ea5f6cd20e6ddb3818d7f0054a985f55eff23` | METADATA ONLY — image content not inspected |
| `Seven origin weapon/Tsukuyomi first form- eleven.png` | 2131420 | `a306e29aba966e2d4de713ba18e40b6be98772e8` | METADATA ONLY — image content not inspected |
| `Seven origin weapon/Tsukuyomi second form eeapon lunar veoil.png` | 2133809 | `a2871f5ced2d2382865737b911bf321c296137cc` | METADATA ONLY — image content not inspected |
| `Seven origin weapon/Yara.png` | 2479132 | `138641ffea2646d04ab48d5f37eb46c3010c3803` | METADATA ONLY — image content not inspected |

### Transformation sheets (8)

| Exact repository path | Bytes | Git blob SHA | Mapping status |
|---|---:|---|---|
| `Seven transform/Aetherion.png` | 2901875 | `e3a7377147bbab14bd7c5b89e25489570a51127d` | METADATA ONLY — image content not inspected |
| `Seven transform/Chronos.png` | 2859464 | `9d5c2bb1ab036e3ddaff498b685f2d6a21434628` | METADATA ONLY — image content not inspected |
| `Seven transform/Noxaris.png` | 2466598 | `5002ed30f0359bdc279f18f9f1cdab60eabf9711` | METADATA ONLY — image content not inspected |
| `Seven transform/Null genesis.png` | 2909354 | `e5efaeaafe4199bf28ab5f48740009d2252e2f76` | METADATA ONLY — image content not inspected |
| `Seven transform/Resonara.png` | 2894750 | `9a09bd60de6656800cae294b080c6590003d31cb` | METADATA ONLY — image content not inspected |
| `Seven transform/Solaris.png` | 3050630 | `37734c8c89948a31f72ae2bc7fda0ea499edda41` | METADATA ONLY — image content not inspected |
| `Seven transform/Terranus.png` | 2901476 | `1d27b102f3801b16bace2cfd8f17345e946eddc5` | METADATA ONLY — image content not inspected |
| `Seven transform/Tsukuyomi.png` | 2541701 | `7f63d3ede72522956c6e0cee3c0e57bd839b6666` | METADATA ONLY — image content not inspected |

### Film-only character sheets (7)

| Exact repository path | Bytes | Git blob SHA | Mapping status |
|---|---:|---|---|
| `12_ADAPTATIONS/Adaptation sheet char/Alden Marlowe.png` | 2439370 | `e7d3d3740f1f8dda671d5bad153360ac6d0f871f` | FILM-ONLY — never attach to main-series panels |
| `12_ADAPTATIONS/Adaptation sheet char/Bastian Crowe.png` | 2153662 | `dc455f1c0aedfcb9043754f19e9d5c1dca576b54` | FILM-ONLY — never attach to main-series panels |
| `12_ADAPTATIONS/Adaptation sheet char/Chihiro Matsuda.png` | 2060825 | `66c27861d418ba4b7fb8eb6903b66227ff71eaf9` | FILM-ONLY — never attach to main-series panels |
| `12_ADAPTATIONS/Adaptation sheet char/Edric Halvern .png` | 2127097 | `e736cca5c5b2f7f07359a1e3cef5eb99c9e46289` | FILM-ONLY — never attach to main-series panels |
| `12_ADAPTATIONS/Adaptation sheet char/Garrick Holt.png` | 2213572 | `21ba1b00f16a3aa50a8f783a33ab02a16ebce101` | FILM-ONLY — never attach to main-series panels |
| `12_ADAPTATIONS/Adaptation sheet char/Haruto Saeki.png` | 2302400 | `7f71c6c88045d619168b61245ac5bfecccd33301` | FILM-ONLY — never attach to main-series panels |
| `12_ADAPTATIONS/Adaptation sheet char/Nao Shibata .png` | 2226755 | `3a35af569c5aff7718e14eefd134eef00d335195` | FILM-ONLY — never attach to main-series panels |

### Invalid root PNG stubs (3)

| Exact repository path | Bytes | Git blob SHA | Mapping status |
|---|---:|---|---|
| `Akira date outftt.png` | 2 | `d3f5a12faa99758192ecc4ed3fc22c9249232e86` | INVALID 2-BYTE STUB — do not use |
| `Amaya outfit.png` | 2 | `d3f5a12faa99758192ecc4ed3fc22c9249232e86` | INVALID 2-BYTE STUB — do not use |
| `Amaya.png` | 2 | `d3f5a12faa99758192ecc4ed3fc22c9249232e86` | INVALID 2-BYTE STUB — do not use |

## Visual inspection performed against publisher-provided conversation attachments

1. **Akira identity sheet:** the supplied image `file_0000000088ec9211815f63430bdf19ab.png` has Git blob SHA `44c5d44a61218da8352bcc50d1fe04a68d73588a`, exactly matching `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_01/Akira.png`. This is an exact binary identity match.
2. **Amaya identity sheet:** the supplied image `file_0000000026449207bffa686a12e71986.png` has Git blob SHA `c111cafd8da785258307c1e145b643bb6114cdb5`, exactly matching `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_01/Amaya.png`. This is an exact binary identity match.
3. **Moonveil Pendant visual candidate:** the supplied `Liontin sheet.png` visually depicts an aged oval metal pendant, dark cord, worn/etched surface and multiple views. Its Git blob SHA `f47c1a57bf41327fbf7fe32ade47e7029270c169` does not match either PNG in `Enviorment/` by the repository metadata available in this audit. Therefore it is a visual reference candidate, not an exact repository-file match. The panel scripts' restrictions remain controlling: do not apply a defined design to Chapter 001 Panel 50, where the pendant is intentionally undesigned/partly obscured.
4. **Additional Amaya portrait:** the supplied `Untitled8_20261223070412.png` is a separate image (Git blob SHA `ce2b5d8f8d6cea31a800a7542fb89dabfcd6020c`) and does not match the canonical Amaya identity PNG. Treat it as a conversation-only outfit/portrait candidate unless separately approved and added to the repository.

## Environment mapping result

No dedicated, clearly identified location/environment reference sheets were found in the current tree. The two PNGs in the misspelled `Enviorment/` directory are not assigned to environments based on their folder name. The publisher-provided pendant sheet supports classifying the subject matter as a pendant candidate, but it is not a binary match to either repository PNG. The second repository image remains unclassified until opened and compared.

The six panel maps still record each panel's written location and environmental cue. These are scene dependencies, not image attachments. Until a true environment sheet is identified, use the script's environment description and mark any missing approved visual as **TEXT-LOCK ONLY — REFERENCE NOT YET AVAILABLE**.

## Weapon and transformation mapping result

The repository contains 11 files under `Seven origin weapon/` and eight under `Seven transform/`. The filenames suggest subject associations but do not prove the pictured object, Origin, form, bearer, or canon status. No weapon/transform asset is assigned to a chapter panel solely from filename. Cross-check the binary image, `02_MYTHOLOGY/`, `05_POWER_SYSTEM/`, `07_ARTIFACTS/`, character-state records, and the relevant panel lock before attaching it.

Current active Chapter 001–084 scripts do not authorize an unlisted weapon/transform cameo. A reference sheet's presence in the repository is not proof that its subject has appeared on-page.

## Outstanding verification queue

1. Inspect the two repository PNGs under `Enviorment/` and compare them against the conversation pendant sheet; establish whether one is the exact approved Moonveil Pendant model.
2. Visually inspect the 11 origin weapon/artifact files and map each to its exact canon object and bearer, if supported.
3. Visually inspect the eight transformation files and reconcile naming variants (e.g. `Solaris.png` vs canon spelling `SOLARIUS`) before use.
4. Inspect the remaining character-sheet PNGs for full decode, layout, and identity consistency; only Akira and Amaya have exact binary matches confirmed against the supplied attachments in this pass.
5. Create dedicated environment/location sheets for recurring locations; none were verified in the current repository asset inventory.
6. Resolve Kengo Nishimura / Shunpei Kanda identity conflict and the Reina Ashford debut correction in the character registers and integration architecture.

## Preservation

No PNG bytes were changed. No image was moved, renamed, recompressed, deleted, or promoted to a new approval state during this mapping pass. Invalid stubs remain untouched and excluded.
