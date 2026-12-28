# ASSET INTEGRITY REGISTER

**Audit date:** 2026-12-29 — panel-level dependency mapping and supplied-reference comparison update  
**Repository:** `zxaion/SEVEN-SAGA`  
**Branch:** `main`  
**Method:** Git tree metadata audit (`git/trees/main?recursive=1`), GitHub Contents metadata, limited base64 header spot-checks, and publisher confirmation of design approval dated 2026-12-28.  
**Scope:** All raster/vector image extensions found in the current repository tree. No files were moved, renamed, overwritten, or deleted.

## Executive result

- **128 image entries** found across the repository.
- **125 entries** have non-trivial stored sizes and unique or otherwise normal Git blob metadata. Their character-sheet designs are **PUBLISHER-APPROVED** per publisher confirmation dated 2026-12-28; full binary decoding remains a separate technical check.
- **3 root-level PNG entries are invalid stubs:** each is 2 bytes, all share the same blob SHA, and their stored base64 payload decodes to CRLF bytes rather than a PNG signature.
- One additional non-image anomaly exists: `Enviorment/.md` is a 1-byte file. It is not counted among the 128 image entries.
- PNG header spot-checks: `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_01/Akira.png` has a valid PNG signature and IHDR dimensions 1536×1024; `New character/Akane aoi.png` and `Character sheet/THE ROOFTOP WATCHER 1 — VEIL.png` have valid PNG signatures and IHDR dimensions 1672×941. These spot-checks do not establish full-file decode integrity for every other image.

## Character-sheet coverage reconciliation

- `11_VISUAL_BIBLE/CHARACTER_SHEETS/`: 79 images — 62 numbered main-series identities from Batches 01–07 plus 17 supplementary Batch 08 identities.
- `New character/`: 10 images — integrated main-series Batch 09 identities, roster numbers 64–73. The matching README identifies these as main-series sheets; they are not part of the 79-image archive count above.
- `Character sheet/`: 1 publisher-approved character sheet labelled as the Rooftop Watcher / Veil. Veil is an OFFICIAL CANON CHARACTER: the male tritagonist whose single final-conflict punch weakens Astaroth. His approved sheet is authoritative for visual production; his identity and further personal details remain creator-reserved and concealed in the narrative until the creator authorizes disclosure. The binary has a valid PNG header by spot-check.
- Main-series roster source states 73 identities: 62 Batch 01–07, 10 Batch 09, and Veil. The 17 Batch 08 sheets are supplementary faction/historical identities and do not expand that 73-character count.
- `12_ADAPTATIONS/Adaptation sheet char/`: 7 film-only sheets; keep separate from main-series character references.

## Category totals

| Repository area | Image entries | Integrity status | Notes |
|---|---:|---|---|
| `11_VISUAL_BIBLE/` | 86 | Publisher-approved design; full binary decode pending | 79 character sheets + 7 Akira outfit variants. |
| `New character/` | 10 | Metadata-present | Batch 09 main-series character sheets. |
| `Character sheet/` | 1 | Publisher-approved design; PNG header spot-checked | Rooftop Watcher 1 — Veil; approved visual reference, identity secrecy remains locked. |
| `Enviorment/` | 2 | Metadata-present; semantic category unresolved | One pendant candidate, one unclassified image; no verified location/environment sheet. Folder also contains a 1-byte `.md` stub. |
| `Seven origin weapon/` | 11 | Metadata-present | Origin weapon/artifact image references. |
| `Seven transform/` | 8 | Metadata-present | Transformation image references. |
| `12_ADAPTATIONS/` | 7 | Metadata-present | Film-only cast; separate canon/production stream. |
| Repository root | 3 | **INVALID** | Three 2-byte PNG stubs sharing one blob SHA. |
| **Total** | **128** | **125 metadata-present / 3 invalid** | Publisher approval is confirmed; metadata presence is not the same as binary decode integrity. |

## Critical integrity findings

| Path | Bytes | Git blob SHA | Finding | Action |
|---|---:|---|---|---|
| `Akira date outftt.png` | 2 | `d3f5a12faa99758192ecc4ed3fc22c9249232e86` | Invalid PNG stub; base64 payload is CRLF, not PNG. | Do not use or overwrite without an approved exact replacement. |
| `Amaya outfit.png` | 2 | `d3f5a12faa99758192ecc4ed3fc22c9249232e86` | Invalid PNG stub; same blob as the other two stubs. | Do not use or overwrite without an approved exact replacement. |
| `Amaya.png` | 2 | `d3f5a12faa99758192ecc4ed3fc22c9249232e86` | Invalid PNG stub; same blob as the other two stubs. | Do not use or overwrite without an approved exact replacement. |
| `Enviorment/.md` | 1 | `8b137891791fe96927ad78e64b0aad7bded08bdc` | Empty/near-empty placeholder file; not an image. | Leave in place pending owner intent; no cleanup performed. |

## Replacement candidates and limits

- Akira identity sheet exists at `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_01/Akira.png`; seven named Akira outfit variants exist under `11_VISUAL_BIBLE/OUTFITS/AKIRA/`. The old filename `Akira date outftt.png` does not have an exact date-outfit replacement established by metadata alone.
- Amaya identity sheet exists at `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_01/Amaya.png`. The dedicated `11_VISUAL_BIBLE/OUTFITS/AMAYA/` folder currently contains only its README; no separate Amaya outfit PNG was found.
- Therefore, none of the three broken root entries has been replaced. The written outfit specifications remain the text authority; they are not substitutes for missing outfit image sheets.
- Veil's official canon status is confirmed by `04_CHARACTERS/veil.md` and `04_CHARACTERS/character_index.md`. The Veil-labelled PNG is recorded as a publisher-approved visual reference by the current `REFERENCE_INDEX.md` and the creator's reserved-character decision. The prior sentence denying promotion was stale and is superseded. Its binary header was spot-checked; do not infer or disclose creator-reserved identity details.

## Panel-level dependency mapping update — 2026-12-29

- Six new range files enumerate all unique narrative panel IDs in active Chapters 001–084: `ASSET_DEPENDENCY_MAP_001-014.md`, `...015-028.md`, `...029-042.md`, `...043-056.md`, `...057-070.md`, and `...071-084.md`.
- Verified coverage: **4,274 panel rows across 84 chapter scripts**. Each row records exact source path, panel ID, named-character matches to existing reference paths, location cue, and visible/environment cue.
- This is text-derived mapping. It does not claim every binary image has been fully decoded, every match visually verified, or every location has a dedicated environment sheet.
- Exact Git blob matches were computed for two publisher-supplied images: supplied Akira image SHA `44c5d44a61218da8352bcc50d1fe04a68d73588a` equals organized `Akira.png`; supplied Amaya image SHA `c111cafd8da785258307c1e145b643bb6114cdb5` equals organized `Amaya.png`.
- The supplied `Liontin sheet.png` depicts an aged oval pendant with a dark cord and worn surface marks, but its Git blob SHA `f47c1a57bf41327fbf7fe32ade47e7029270c169` does not match either `Enviorment/` repository PNG. It is therefore a conversation-only pendant candidate, not an exact repository-file match. Chapter 001 Panel 50's instruction to keep the pendant undesigned/partly obscured remains controlling.
- The `Enviorment/` directory is not treated as a verified environment-sheet folder. No dedicated location/environment sheet was identified in this pass.
- The Kengo Nishimura / Shunpei Kanda discrepancy remains unresolved. The character sheet must not be assigned to Shunpei Kanda until publisher reconciliation.

## Audit interpretation

**VERIFIED:** Repository tree contains 128 image entries; 125 have non-trivial byte sizes and their uploaded character-sheet designs are publisher-approved per explicit publisher confirmation dated 2026-12-28; the three named root stubs are exactly 2 bytes and share one blob SHA; representative PNG headers are valid for the three spot-checked files.  
**PENDING:** Full decode/visual inspection of the remaining metadata-present image files; full binary decode/technical integrity checks; visual confirmation of both `Enviorment/` PNGs and all 11 weapon/artifact and eight transformation sheets; recovery of exact Akira date outfit and Amaya outfit image assets. Veil's publisher-approved visual-reference status is confirmed by `REFERENCE_INDEX.md`; full binary decode beyond the existing header spot-check remains pending.  
**NOT DONE:** No asset moves, renames, deletions, replacements, image edits, or approval-state changes.

## Complete image manifest

The byte count and Git blob SHA below are repository metadata from the audited `main` tree. Publisher confirmation establishes design approval for character sheets. Byte counts and Git blob SHAs establish repository object metadata only; they do not independently certify successful full-file decoding.

### 11_VISUAL_BIBLE

| Path | Bytes | Git blob SHA | Status |
|---|---:|---|---|
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_01/Akira.png` | 2311106 | `44c5d44a61218da8352bcc50d1fe04a68d73588a` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_01/Amaya.png` | 2589026 | `c111cafd8da785258307c1e145b643bb6114cdb5` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_01/Astaroth.png` | 2926642 | `85a815666fd900dd6d3aec64b43d08d5efa0cd8c` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_01/CURSED ENTITY — Nhalvek.png` | 2291476 | `c2cddc7238c19853e9603cdc9cabcf24c01c146b` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_01/Kael Veyron sheet.png` | 2433511 | `924624427a129ac2e8a2620d6c75dcc7e6532935` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_01/Lucien Valcrest sheet.png` | 2419384 | `3b86bc270b3832912aac7b36f3b77404ea9c9771` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_01/Miko.png` | 2658500 | `827ec2406d1a405a2605e8e788bcf5d17def7d78` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_01/Reina Ashford sheet.png` | 2530002 | `0a03f4e8b883a092b1f926055292bf43117aeb27` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_01/Seraphine Noctis_-Forbidden Scholar.png` | 2269346 | `bd8e8dc1072a97f11e7e3deeeebf1990bfa0ba18` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_01/SOREN VALE — ECLIPSE ORDER HUNTER.png` | 2418833 | `ff51313a8dc87705a8575dbb5b066e32e49a2e08` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_01/The Man in Black-Cassian Veyr.png` | 2329404 | `ae7c645a60ad293a1346a43c16b1c5bfb948425f` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_01/THE RED-EYED STRANGER — Eryndor Kest.png` | 2539505 | `f8843293039671dce25e03036cb953b3fa87517f` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_01/THE ROOFTOP WATCHER 2 — Mirelle Sable.png` | 2484658 | `d9e05dd3d2867ae60cf4c79b541c539114a355d0` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_01/THE UNIDENTIFIED VISITOR — Alaric Voss.png` | 2478207 | `c4d52c9eb0f604e3ef54de14c177aca52a932e1a` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_02/Elowen Calder.png` | 2405288 | `68986f13ef24739136168d845b833e4e3fbf69ad` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_02/Eveline Ketteridge.png` | 2419709 | `70a5fe20691df162999af79daddbb76e51f55677` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_02/Haruna Kisaragi.png` | 2294456 | `b1e5d5c46237df32a133ca6dfbce46c5ecee8f56` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_02/Hiroki Arisawa.png` | 2184356 | `8c04e2ed1b15c7b71381f9631ca81acee5966679` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_02/Kengo Nishimura.png` | 2260226 | `ec3be0153f8bb69c6d2cdae7a333b3af09655402` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_02/Maren Whitlock.png` | 2578302 | `e39a0024d6a5f3dc16fe012b2e189f1c211d1632` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_02/Pell Ardin sheet.png` | 2428334 | `f372d1547f26df4369c4297abda594c6aa6aff7e` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_02/Yuto Takamine.png` | 2452043 | `915942e00f46bef2197bfa608f4449bf21a2b252` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_03/Avelune.png` | 2557314 | `d92a05d4d309388701164c663e3668bc11bb3ca2` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_03/Daichi Shindou.png` | 2684774 | `121f25bc3d18cb869603dd0ff19fc5cd6f98a9e3` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_03/King Theron Caulfield.png` | 2610592 | `9f94f892f8985ebadfc9811f801f9720ae34c530` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_03/Lysandra Fenwick.png` | 2764646 | `21fb033abc028b2d771e3ce667e84a07d78cacb5` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_03/Shoma Nakajima.png` | 2709671 | `50248020cb02d7a236a2b25c5ee17ee2dddd5f3e` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_03/Targul.png` | 2283383 | `5b8e9f782d720144c72419a9b838e09d497da5aa` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_03/Varkesh.png` | 2194616 | `6f30ca3d01405eeab7b0437a30569403d42f69ed` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_03/Zorielle.png` | 2106152 | `f09f676d2ec18778446cfea45a207fb099a95cc4` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_04/Bertram Haldane.png` | 2571376 | `0bc9776671cf6fe03f3282d1b011938a9c893d46` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_04/Chisato Morimoto.png` | 2425327 | `99308654435190424875441534142ece847c25cb` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_04/Krythos.png` | 2345997 | `c1950486da4b41269197bb226210871767120243` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_04/Natsumi Naruse.png` | 2423664 | `b31f6f8456cf1d68c4b34203bc5f3a1606334f84` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_04/Saki Tachikawa.png` | 2548826 | `e6d0d87e78c3948542c45e9f5d1d7d9f58c07c50` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_04/Sayaka Hoshino.png` | 2409960 | `6964ec2bee0f74c741cfeca2dd339aa51f49f231` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_04/Tristan Wycliffe.png` | 2290292 | `a131cfb0617f29d5ef13687ac3b81395e514052c` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_04/Vionne Arkwell.png` | 2219296 | `ee88f0711e2aacb35162c1610bc36efd013a8c63` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_05/Corbett Waverly.png` | 2129477 | `52ca8c63512ad526e0923f2983a83a9c03bd0d7b` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_05/Cressida Brackenmere.png` | 2451719 | `317220a1cdf4b51d06ee10f0aadf361cb597bbfb` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_05/Emi Wakabayashi.png` | 2283590 | `d12e1874c26ad8f7c822a4f147c87e5a90a3102d` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_05/Magnus Valtier.png` | 2465596 | `d755e14e7a8644b2d63b095fa934b16434ffd2b8` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_05/Maho Nagasawa.png` | 2121920 | `7f0f53d3035589af4e9a0c1d5f78fa281bff8e17` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_05/Naoki Fujisawa.png` | 2103709 | `1595393024beedfba799ad734722f2830ca3cf81` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_05/Renji Kuramoto.png` | 2262700 | `dc5c7f56ec472943b3bf747591b7f88af0e23710` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_05/Violetta Marceau.png` | 2152203 | `60be667a28101cb2f50bb2feeb345103515b5f1d` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_06/Atsuko Kagawa.png` | 2638379 | `5b3fefdd3bcbc551683532ee746440a1442152bc` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_06/Aurelia Westcott.png` | 2290592 | `3758fa2802489cedf7ec8bb16ef04092bd306246` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_06/Claudine Bellamy.png` | 2415192 | `34d30bbc5d1553ba442ac1f320d17a8c2233296c` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_06/Dominic Varnell.png` | 2302510 | `f58bf46c90d741128bdebc2769e0fe36f4b03c16` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_06/Koharu Shiraishi.png` | 2379655 | `8fad1d2125443d9c4cf7647df4dfa85a1679a674` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_06/Odette Devereux.png` | 2388332 | `901a24058ab9623b2b6a1552b279a617866fb813` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_06/Satoru Hayase.png` | 2213882 | `affe23ccf14f8d0fe07931e174d566a99f94b23e` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_06/Tadashi Minamoto.png` | 2382789 | `171c10b3532c5fb3b876d48ce3a91b7e7789ec7b` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_07/Catriona Everleigh.png` | 2371755 | `24a23043b58792d3b48eb6aedaaa6d8fc0a69bf0` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_07/Eirwen Blackthorne.png` | 2246695 | `e7528b0bb553aa64f8833bcc16316ebfdb150379` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_07/Kazuya Onodera.png` | 2472614 | `256731fa9af282dfb17656deda8a366cd82df503` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_07/Makoto Sakakibara.png` | 2466452 | `69d79bad26d26678b50405d09fa73a4bf34e28a4` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_07/Marielle Vauclair.png` | 2516279 | `6c9c7ce1a368b9c7acb89337bf459eb1fad9065d` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_07/Selwynne Greymere.png` | 2358517 | `42d1cc58d16b5f831b9a6aee38fa249d2afea4c8` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_07/Shigeru Tsukishima.png` | 2403662 | `619459ae09adc30d1445f09fb4492f71394a9cb1` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_07/Tetsuya Komatsu.png` | 2416927 | `74fb6e3a3ce59b7041d07f0eb3f46aa7caf758d9` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_08/Armand Solberg.png` | 2585214 | `5680a1ee62054eee67af2aa0b29b25f7426d46e5` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_08/Ayaka Narita.png` | 2455398 | `01e63d305de23f0ffc1157f29ea06a342ec707d2` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_08/Cedric Hallowmere.png` | 2922785 | `7fb562558ebe72a80b878e1301608eecaa31a7cb` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_08/Edmund Kalt.png` | 2445112 | `e60fcceb8a9ba8f21d183c4c7e4a0fbbdc8ad438` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_08/Emmerich Vaust.png` | 2509907 | `3fb4412cb14cc2faf89306ff59383f3c21cda96e` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_08/Iseult Draven.png` | 2319286 | `d742a86e1cf6d9fc22103cef565495f89afe5dfd` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_08/Masato Sugiyama.png` | 2437432 | `448019902711fd6b966f074a451b4b32700cb27e` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_08/Megumi Kondo.png` | 2396299 | `24cd693059430bd77e43d5c96ce05886b9c784ad` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_08/Merek Durn.png` | 2408374 | `ffe55c025ed0993545b13baba1e09baef4193b73` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_08/Meridia Vask.png` | 2357414 | `8cd6e90615e691e6a709de34bf911961884633b0` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_08/Noriko Ueda.png` | 2548288 | `40a192ddf5c21c8d5a7ed1fdcc87ecdcca1f7978` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_08/Orithan Wex.png` | 2666669 | `436455416f7249e6923aab74c096cfe588494357` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_08/Rhaldor Cairn.png` | 2547894 | `e2a5b2e77d3d045a52acfc7a16e9200ceef33749` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_08/Ritsuko Amano.png` | 2791138 | `a330e24b189112c386cdcc1131bdf226945e2571` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_08/Roland Grimsby.png` | 2411932 | `c292063c1b512138d37711d9bfe48194f8020a93` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_08/Yoshinori Aoyama.png` | 2735024 | `7e17381010189d417ded31b6bc1196c6aa70b8c0` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_08/Yuzuki Shinohara.png` | 2661489 | `141dcabc636bba1951349f7d4a231094bb136233` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/OUTFITS/AKIRA/Combat 1.png` | 2264769 | `b32cbcaed0bab6f78f69a49ed30589a303b344a2` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/OUTFITS/AKIRA/Home relax.png` | 2071829 | `5492417d632472eed381a1302c438ba1b68997c0` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/OUTFITS/AKIRA/Rainy.png` | 2169378 | `b1dd253b521827be86bd016c45c0b3be3293d2c0` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/OUTFITS/AKIRA/School outfit.png` | 2121674 | `7d2ad3abda224854941018439ef0696586765c9a` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/OUTFITS/AKIRA/Summer.png` | 1953217 | `47547d518a3b0ec3ae0c079cd05541d144ceee13` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/OUTFITS/AKIRA/Training.png` | 2320833 | `ccddac23f7c30220799a24b7b95b1546278992e8` | METADATA-PRESENT; visual review pending |
| `11_VISUAL_BIBLE/OUTFITS/AKIRA/Winter.png` | 2384803 | `5f0d71951b089a5b4138d7f05bf3c90b1517a9be` | METADATA-PRESENT; visual review pending |

### New character

| Path | Bytes | Git blob SHA | Status |
|---|---:|---|---|
| `New character/Akane aoi.png` | 2393671 | `20b70b805342ffe92e262d6934986764ecff1ef5` | METADATA-PRESENT; visual review pending |
| `New character/Daichi Moriyama.png` | 2517616 | `5e6cae05d43e5851ce770de7495e6d5d1b54f29c` | METADATA-PRESENT; visual review pending |
| `New character/Haruto Shimizu .png` | 2259623 | `5da94e5e647fd7b2b9118ae5d81848e4ed1742e5` | METADATA-PRESENT; visual review pending |
| `New character/Kaito Fujimori .png` | 2304867 | `f3ee6cbe168ec426574d6b22bd99608711cafd83` | METADATA-PRESENT; visual review pending |
| `New character/Mio Tachibana.png` | 2664690 | `c6f27bc889cfdf946f0bb0fd4cdb219c53eb4b81` | METADATA-PRESENT; visual review pending |
| `New character/Natsuki Kisaragi .png` | 2617586 | `8065c5a90288da797820721186df38c32de23c4e` | METADATA-PRESENT; visual review pending |
| `New character/Reina Kurose.png` | 2516947 | `8e4a5d327eee39efd7e961081c1fed51475f12b4` | METADATA-PRESENT; visual review pending |
| `New character/Renji Takamura .png` | 2437280 | `f2d9febb8fef4fdf58bd2a65407dfda48ef71d68` | METADATA-PRESENT; visual review pending |
| `New character/Shiori Amane.png` | 2757965 | `b6aabce23505d434680e82cece256c072cc847bb` | METADATA-PRESENT; visual review pending |
| `New character/Shirome akio.png` | 2475472 | `107dcf51a75091695939d2ce8e4b8e4ddc501deb` | METADATA-PRESENT; visual review pending |

### Character sheet

| Path | Bytes | Git blob SHA | Status |
|---|---:|---|---|
| `Character sheet/THE ROOFTOP WATCHER 1 — VEIL.png` | 2111593 | `8abaf0f8da10718579962276063833c526aa1c8c` | METADATA-PRESENT; visual review pending |

### Enviorment

| Path | Bytes | Git blob SHA | Status |
|---|---:|---|---|
| `Enviorment/Liontin shet 2.png` | 2737069 | `ed776e4b3843f844c6a8c254c1a083a50d7657c5` | METADATA-PRESENT; visual review pending |
| `Enviorment/Lionyin shet 1.png` | 2519557 | `c39e100b3b2953d27d422dd2c7382278e57da632` | METADATA-PRESENT; visual review pending |

### Seven origin weapon

| Path | Bytes | Git blob SHA | Status |
|---|---:|---|---|
| `Seven origin weapon/Aetherion-axis&yara.png` | 2682130 | `2323862b0c6daa9b3142fee839d7b77725afaf7b` | METADATA-PRESENT; visual review pending |
| `Seven origin weapon/ARBARA_septem.png` | 1904553 | `10d949c39221bf68eef369cb7d5b611f6f97afce` | METADATA-PRESENT; visual review pending |
| `Seven origin weapon/Axis.png` | 2609471 | `bbf57c457cc00b7296317381277a885908f48776` | METADATA-PRESENT; visual review pending |
| `Seven origin weapon/Cronos-realm.png` | 2297705 | `a6880d62132428e37d1802413d77675a2efdf33a` | METADATA-PRESENT; visual review pending |
| `Seven origin weapon/NOXARIS — ECLIPSE REAPER.png` | 1815429 | `d9d5b9490a4bc88e7c42b91988d3c705d46d4a56` | METADATA-PRESENT; visual review pending |
| `Seven origin weapon/Resonara_ luxio&zava.png` | 2846706 | `5e4b197199ac17570f195670253e8359c29b396c` | METADATA-PRESENT; visual review pending |
| `Seven origin weapon/SOLARIUS — REGALIA.png` | 2351276 | `8f78e9edd5e8ad1c72195c0f7822dd323ee09970` | METADATA-PRESENT; visual review pending |
| `Seven origin weapon/Terranus-Gaia fist.png` | 3068154 | `361ea5f6cd20e6ddb3818d7f0054a985f55eff23` | METADATA-PRESENT; visual review pending |
| `Seven origin weapon/Tsukuyomi first form- eleven.png` | 2131420 | `a306e29aba966e2d4de713ba18e40b6be98772e8` | METADATA-PRESENT; visual review pending |
| `Seven origin weapon/Tsukuyomi second form eeapon lunar veoil.png` | 2133809 | `a2871f5ced2d2382865737b911bf321c296137cc` | METADATA-PRESENT; visual review pending |
| `Seven origin weapon/Yara.png` | 2479132 | `138641ffea2646d04ab48d5f37eb46c3010c3803` | METADATA-PRESENT; visual review pending |

### Seven transform

| Path | Bytes | Git blob SHA | Status |
|---|---:|---|---|
| `Seven transform/Aetherion.png` | 2901875 | `e3a7377147bbab14bd7c5b89e25489570a51127d` | METADATA-PRESENT; visual review pending |
| `Seven transform/Chronos.png` | 2859464 | `9d5c2bb1ab036e3ddaff498b685f2d6a21434628` | METADATA-PRESENT; visual review pending |
| `Seven transform/Noxaris.png` | 2466598 | `5002ed30f0359bdc279f18f9f1cdab60eabf9711` | METADATA-PRESENT; visual review pending |
| `Seven transform/Null genesis.png` | 2909354 | `e5efaeaafe4199bf28ab5f48740009d2252e2f76` | METADATA-PRESENT; visual review pending |
| `Seven transform/Resonara.png` | 2894750 | `9a09bd60de6656800cae294b080c6590003d31cb` | METADATA-PRESENT; visual review pending |
| `Seven transform/Solaris.png` | 3050630 | `37734c8c89948a31f72ae2bc7fda0ea499edda41` | METADATA-PRESENT; visual review pending |
| `Seven transform/Terranus.png` | 2901476 | `1d27b102f3801b16bace2cfd8f17345e946eddc5` | METADATA-PRESENT; visual review pending |
| `Seven transform/Tsukuyomi.png` | 2541701 | `7f63d3ede72522956c6e0cee3c0e57bd839b6666` | METADATA-PRESENT; visual review pending |

### 12_ADAPTATIONS

| Path | Bytes | Git blob SHA | Status |
|---|---:|---|---|
| `12_ADAPTATIONS/Adaptation sheet char/Alden Marlowe.png` | 2439370 | `e7d3d3740f1f8dda671d5bad153360ac6d0f871f` | METADATA-PRESENT; visual review pending |
| `12_ADAPTATIONS/Adaptation sheet char/Bastian Crowe.png` | 2153662 | `dc455f1c0aedfcb9043754f19e9d5c1dca576b54` | METADATA-PRESENT; visual review pending |
| `12_ADAPTATIONS/Adaptation sheet char/Chihiro Matsuda.png` | 2060825 | `66c27861d418ba4b7fb8eb6903b66227ff71eaf9` | METADATA-PRESENT; visual review pending |
| `12_ADAPTATIONS/Adaptation sheet char/Edric Halvern .png` | 2127097 | `e736cca5c5b2f7f07359a1e3cef5eb99c9e46289` | METADATA-PRESENT; visual review pending |
| `12_ADAPTATIONS/Adaptation sheet char/Garrick Holt.png` | 2213572 | `21ba1b00f16a3aa50a8f783a33ab02a16ebce101` | METADATA-PRESENT; visual review pending |
| `12_ADAPTATIONS/Adaptation sheet char/Haruto Saeki.png` | 2302400 | `7f71c6c88045d619168b61245ac5bfecccd33301` | METADATA-PRESENT; visual review pending |
| `12_ADAPTATIONS/Adaptation sheet char/Nao Shibata .png` | 2226755 | `3a35af569c5aff7718e14eefd134eef00d335195` | METADATA-PRESENT; visual review pending |

### Repository root

| Path | Bytes | Git blob SHA | Status |
|---|---:|---|---|
| `Akira date outftt.png` | 2 | `d3f5a12faa99758192ecc4ed3fc22c9249232e86` | INVALID |
| `Amaya outfit.png` | 2 | `d3f5a12faa99758192ecc4ed3fc22c9249232e86` | INVALID |
| `Amaya.png` | 2 | `d3f5a12faa99758192ecc4ed3fc22c9249232e86` | INVALID |

## Phase 2 — asset classification and canon reconciliation (2026-12-29)

- The two PNGs in Enviorment/ are pendant-like circular silver designs, not environment/location sheets. Neither is an exact match to the publisher-supplied oval, dark-cord Liontin sheet.png; neither is promoted as the canonical Moonveil Pendant.
- No dedicated approved environment/location sheet was identified. Location backgrounds remain text-locked until approved environment references are available.
- The eight Seven transform/ files are classified by filename and canon cross-reference only; full visual identity certification is not claimed. Solaris.png has a spelling mismatch against canonical Solarius. Resonara.png is confirmed as Akira's seventh named transformation; Genesis remains the seventh Divine Origin in a separate classification. Null genesis.png is a separate soul anomaly, not an Origin transformation; its revised visual design remains a proposal.
- The former Resonara/Genesis discrepancy was a category conflation and is resolved by creator clarification on 2026-12-29: Genesis is the seventh Divine Origin; Resonara is Akira's seventh named transformation. NULL GENESIS is a separate final-conflict transformation/manifestation outside the seven-form roster. Visual approval and panel assignment remain separate gates.
- Image-preview transport did not reliably expose all eight transformation binaries for complete visual review. No new binary was approved or promoted by this pass. No image bytes or paths were modified.
- Weapon-related asset identification/mapping is not performed. Character-sheet full-decode checks and dedicated location-sheet creation remain separate tasks.
