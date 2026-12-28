# CHAPTER-LEVEL VISUAL ASSET DEPENDENCY MAP — BATCH 01 (CHAPTERS 001–008)

**Project:** SEVEN SAGA  
**Repository:** `zxaion/SEVEN-SAGA`  
**Branch:** `main`  
**Mapping date:** 2026-12-29  
**Status:** BATCH 01 — MAPPED AND STRUCTURALLY VERIFIED  
**Scope:** Exact per-panel visible-character/subject dependencies (Field 6), environment/prop anchors (Field 9), matching approved reference-file paths, and unmapped assets. This is a dependency index, not artwork-generation or artwork-approval evidence.

## 1. Batch result

| Chapter | Active script panel count | Visual-lock count | Field 6 coverage | Field 9 coverage |
|---|---:|---:|---:|---:|
| 001 | 50 | 50 | 50/50 | 50/50 |
| 002 | 54 | 54 | 54/54 | 54/54 |
| 003 | 50 | 50 | 50/50 | 50/50 |
| 004 | 53 | 53 | 53/53 | 53/53 |
| 005 | 50 | 50 | 50/50 | 50/50 |
| 006 | 50 | 50 | 50/50 | 50/50 |
| 007 | 50 | 50 | 50/50 | 50/50 |
| 008 | 50 | 50 | 50/50 | 50/50 |
| **TOTAL** | **407** | **407** | **407/407** | **407/407** |

All mapped panel-lock IDs are sequential within their active scripts. Chapter 004 is the current active 53-panel version; its header says 53 and its source/lock sequences both contain P01–P53. Do not reuse any older 50-panel count from historical status notes for this version.

## 2. Approved character reference dependencies

### Akira Kurogane
- **Identity sheet:** `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_01/Akira.png`
- **Outfit authority:** `04_CHARACTERS/akira_daily_outfit.md`
- Use the same approved identity reference whenever Akira or his identifiable body part is visible.
- Chapter 001 P03–P14 uses the script's explicit sleepwear exception (plain white crew-neck T-shirt while in bed / before dressing). This is a text-locked exception, not a reason to substitute the legacy `OUTFITS/AKIRA/Home relax.png`.
- Chapter 001 from P15 onward uses the current daily outfit. Chapters 002–008 use the current daily outfit as specified by their active chapter locks. Chapter 002 P40 removes the high-top shoes at the apartment entrance; the remaining outfit remains unchanged.
- The seven older outfit PNGs under `11_VISUAL_BIBLE/OUTFITS/AKIRA/` are conditional legacy variants, not default outfit authorities for these chapters.

**Exact panel coverage by chapter:**
```
001: 03, 04, 05, 06, 08, 10, 11, 12, 14, 15, 17, 18, 19, 20, 22, 23, 25, 26, 27, 28, 29, 30, 32, 35, 36, 37, 38, 40, 42, 43, 45, 46, 47, 49
002: 01, 02, 03, 05, 06, 07, 08, 10, 16, 17, 20, 22, 23, 25, 26, 27, 28, 29, 30, 31, 32, 34, 35, 36, 37, 39, 40, 41, 42, 43, 44, 46, 47, 48, 49, 51
003: 02, 03, 04, 05, 07, 08, 10, 11, 12, 13, 14, 16, 17, 18, 19, 21, 23, 24, 25, 27, 28, 29, 31, 32, 33, 35, 36, 38, 40, 42, 44
004: 01, 02, 03, 04, 05, 06, 07, 08, 09, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 25, 27, 29, 30, 31, 34, 36, 37, 38, 40, 42, 44, 45, 46, 47, 48, 53
005: 01, 02, 04, 05, 06, 07, 08, 09, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 26, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50
006: 01, 03, 05, 07, 10, 11, 14, 15, 17, 19, 20, 21, 23, 24, 26, 27, 29, 30, 33, 35, 36, 38, 39, 40, 41, 45, 47, 50
007: 01, 02, 03, 04, 05, 06, 07, 08, 09, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50
008: 01, 02, 03, 04, 05, 06, 07, 08, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 47, 48
```

### Amaya Kurogane
- **Identity sheet:** `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_01/Amaya.png`
- **Outfit authority:** `04_CHARACTERS/amaya_daily_outfit.md`
- The daily outfit is text-authoritative. No dedicated Amaya outfit PNG is present in `11_VISUAL_BIBLE/OUTFITS/AMAYA/`; that directory currently contains its README only.
- Use the identity sheet on every panel where Amaya is visible, while following the panel's exact crop/pose/outfit instructions.

**Exact panel coverage by chapter:**
```
001: 07, 09, 10, 12, 13, 15, 17, 19, 21, 24, 26, 27, 29, 40, 41, 43, 44, 46, 48, 49, 50
002: 39, 40, 42, 43, 45, 46, 47, 48, 49, 51
003: 04, 06, 07, 09, 11, 13, 15, 17, 21, 22, 24, 26, 29, 30, 32, 34, 36, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 49, 50
004: 39, 41, 43, 44, 45, 46, 47, 49, 50, 51, 52, 53
006: 19, 20, 21, 22, 23, 24, 25, 26, 28, 29, 30, 31, 32, 34, 35, 36
007: 01, 02, 03, 04, 05, 06, 07, 08, 09, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50
008: 05, 06, 07, 43, 44, 46, 47
```

### Unidentified Visitor — Chapter 004
- Active panel locks explicitly state **“no character sheet exists/attach none”** for the visitor (P24–P35).
- The character index and visual asset inventory separately list `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_01/THE UNIDENTIFIED VISITOR — Alaric Voss.png` and map the public label “Unidentified Visitor” to Alaric Voss.
- **Conflict: do not attach the Alaric Voss sheet to Chapter 004 under the current active locks.** The chapter lock is explicit about not attaching a sheet and preserving age, face identity, species, faction and motive as unresolved. The indexed sheet's existence does not override the active panel-specific prohibition. Reconcile the character index / panel lock with a publisher-authorized update before using that file in these panels.

**Visitor panel coverage:**
```
004: 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35
```

## 3. Anonymous figures and incidental people — no character-sheet dependency

The anonymous watcher / observer identities in these chapters must remain sheetless. Do not attach Mirelle Sable, Eryndor Kest, Alaric Voss, Veil, or another approved character sheet merely because a silhouette, eye, reflection, or rooftop observer appears.

- **Chapter 001:** P31 — anonymous adult-sized stranger; explicitly TEXT-LOCK ONLY.
- **Chapter 002:** P52–P54 — anonymous observer shown only as cropped hand/shoulder or distant silhouette; active lock explicitly prohibits identity-sheet attachment, including Veil.
- **Chapter 003:** P47–P48 — unidentified observer remains an anonymous cropped hand/shoulder or obscured outline; active lock explicitly prohibits identity-sheet attachment, including Veil or any watcher sheet.
- **Chapter 004:** P24–P35 — unidentified visitor, handled separately above; no sheet per active panel locks.
- **Chapter 005:** incidental commuter, cyclist, bystanders and public-safety attendant are generic non-recurring civilians; no character sheets.
- **Chapter 006:** rooftop figure is a distant unidentified tall humanlike silhouette; no face, clothing, age, gender, species or affiliation may be established.
- **Chapter 007:** distant rooftop observer is unidentified; do not connect it to the Chapter 001, 002, 004 or 006 figures without explicit evidence.
- **Chapter 008:** watcher remains anonymous and text-locked to the Chapter 001 P31 adult-sized silhouette only. The final P50 isolated eye is not a full character design and receives no sheet.

A recurring silhouette/observer is not proof of a single identity. The scripts explicitly keep those appearances unmerged.

## 4. Outfit, environment, prop and artifact mapping

### Outfit files
| Asset | Current use in Batch 01 | Status |
|---|---|---|
| `04_CHARACTERS/akira_daily_outfit.md` | Akira's daily outfit; Ch001 sleepwear exception and Ch002 P40 shoe-removal exception handled by panel text | ACTIVE TEXT AUTHORITY |
| `04_CHARACTERS/amaya_daily_outfit.md` | Amaya's approved daily outfit across visible appearances | ACTIVE TEXT AUTHORITY |
| `11_VISUAL_BIBLE/OUTFITS/AKIRA/Combat 1.png` | No scripted combat outfit use in Ch001–008 | NOT ASSIGNED |
| `11_VISUAL_BIBLE/OUTFITS/AKIRA/Home relax.png` | Ch001 sleepwear is specifically plain white T-shirt, not this variant | NOT ASSIGNED |
| `11_VISUAL_BIBLE/OUTFITS/AKIRA/Rainy.png` | No explicit rainy outfit dependency | NOT ASSIGNED |
| `11_VISUAL_BIBLE/OUTFITS/AKIRA/School outfit.png` | Do not override the global current daily outfit in these scripts | NOT ASSIGNED |
| `11_VISUAL_BIBLE/OUTFITS/AKIRA/Summer.png` | No explicit summer outfit dependency | NOT ASSIGNED |
| `11_VISUAL_BIBLE/OUTFITS/AKIRA/Training.png` | No training outfit use in Ch001–008 | NOT ASSIGNED |
| `11_VISUAL_BIBLE/OUTFITS/AKIRA/Winter.png` | No explicit winter outfit dependency | NOT ASSIGNED |
| `11_VISUAL_BIBLE/OUTFITS/AMAYA/` | README only; no Amaya outfit PNG mapped | TEXT AUTHORITY ONLY |

### Locations and recurring environment assets
The mapped scenes in this batch use the following script-defined environments: the modest Kurogane apartment (bedroom, kitchen/dining, hallway, entry and living area); ordinary neighborhood streets and apartment exterior; school gate, corridor and classroom; public pedestrian crossing and commercial lane; apartment window / rooftop sightline; school-to-home route; shopfront and vehicle-window reflection surfaces; narrow dead-end service alley with fixed pipes, utility cabinet, closed service gate and continuous end wall. Chapter 007 uses the city intersection, side street, rooftop sightline and Moon-viewing axis.

**No current environment PNG has been semantically assigned to these scenes.** The files `Enviorment/Liontin shet 2.png` and `Enviorment/Lionyin shet 1.png` remain **PENDING VISUAL IDENTIFICATION**. Do not attach either file to a location from its filename alone. No approved apartment, school, city-street, crossing, rooftop or alley environment sheet was verified in this pass.

### Props and artifacts
No standalone prop sheet has been mapped to Chapters 001–008. Use the chapter-specific Field 9 and source panel locks for ordinary object design and continuity. This includes (where scripted) bed/pillow/blanket/curtains, ceiling fixture, dining plates/cups/cookware/food, receipt, keys, shoulder/school bag, notebook/pencil, phone and public-feed screens, school display board and brace/door mechanism, grocery list/cash/food container/folded note, visitor's plain card and clear sleeve, home-security camera and local recording timeline, crosswalk signal, pedestrian paper bag, streetlight, parked-car/shop-window reflections, and the alley's fixed utility fixtures.

- **Moonveil Pendant:** no dedicated pendant PNG / artifact model sheet is mapped in the available asset tree for this batch. Its physical appearance must remain bounded by the chapter locks: old family object, wrapped in dark cloth where specified, fixed engraving in Chapter 007, passive and non-projecting. Do not substitute a Tsukuyomi weapon PNG or any Origin weapon sheet.
- No Origin weapon, transformation, power-effect or combat-artifact asset is used in Chapters 001–008.
- The two environment files, Origin-weapon images and transformation images must be visually inspected and semantically reconciled in a separate asset-identification pass before any assignment.

## 5. Technical and status constraints

- The uploaded character-sheet designs are publisher-approved, but full binary decode / technical verification and panel-adjacent visual QC remain separate tasks. This mapping confirms repository paths and documented approval authority; it does not certify a successful full image decode.
- Do not use the three invalid root-level two-byte PNG stubs: `Akira date outftt.png`, `Amaya outfit.png`, and root-level `Amaya.png`. The valid organized Amaya sheet is the separate path under `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_01/`.
- No image generation, artwork QC, lettering approval, artwork archival, or chapter approval is implied by this dependency map.
- No image file was moved, renamed, overwritten, repaired, or deleted.

## 6. Panel-by-panel dependency index

The character and visible-subject column is taken from the current panel's Field 6. The environment / prop anchor is a concise index of its Field 9; consult the linked active episode for the complete Field 9 instructions and all camera, action, continuity, and QC constraints.

### 001

Source: [chapter_001_an_ordinary_day.md](../09_EPISODES/chapter_001_an_ordinary_day.md)

| Panel | Visible identity / subject from Field 6 | Visual reference dependency | Field 9 environment / prop anchor (short index) |
|---:|---|---|---|
| 01 | Generic incidental people — NO SHEET; No featured character | NO SHEET — generic extras | Environment / props:** Modest mid-rise apartment blocks, small ground-floor shops with abstract unreadable signs, sidewalks, overhead cables, ordinary parked scooters/cars if neede |
| 02 | Anonymous observer / silhouette — NO SHEET; No featured character | NO SHEET — preserve anonymity | Environment / props:** Same modest concrete facade, simple window frames, subtle weathering, a few neighboring windows. Avoid signs, house numbers, building names, or identifiable  |
| 03 | Akira | Akira.png + akira_daily_outfit.md | Environment / props:** Modest bed, plain pillow, rumpled neutral blanket, simple bedside table, one smartphone, one ordinary pen, plain curtains, simple walls. No posters, gaming s |
| 04 | Akira | Akira.png + akira_daily_outfit.md | Environment / props:** Same bedside table, same phone, same pen from Panel 03. Table edge and floor direction should make the pen's fall path obvious. No extra objects. |
| 05 | Akira | Akira.png + akira_daily_outfit.md | Environment / props:** Same bedside table and same smartphone. Pen is absent from tabletop because it fell in Panel 04. Phone UI is abstract shapes only; no digits, words, app icon |
| 06 | Akira | Akira.png + akira_daily_outfit.md | Environment / props:** Same bed, pillow, blanket, bedside table, phone, window and curtains. Keep furniture positions stable. The phone is now silent. |
| 07 | Amaya | Amaya.png + amaya_daily_outfit.md | Environment / props:** Same open bedroom door and short hallway. Door frame is plain; no decorative carvings or luxury finishes. Bed remains lower-left. |
| 08 | Akira | Akira.png + akira_daily_outfit.md | Environment / props:** Same pillow, blanket and bed. Background soft and indistinct; no new objects. |
| 09 | Amaya | Amaya.png + amaya_daily_outfit.md | Environment / props:** Same bedroom window, curtain fabric and simple cord. Cord is attached to the window-side mechanism; do not add modern motorized controls or ornate tiebacks. |
| 10 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | Environment / props:** Same window frame, curtains, bed, pillow, blanket, bedside table. Do not add plants, ornaments, extra windows, or new furniture. |
| 11 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props:** Same bed, pillow, blanket, headboard and open curtains. Pillow fabric compresses under the hand. Do not add a second pillow or move the bedside table into  |
| 12 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment / props:** Same modest bedroom, open curtains, same bed and doorway. No kitchen fixture visible from this angle. Do not add tools or a ladder. |
| 13 | Amaya | Amaya.png + amaya_daily_outfit.md | **Environment / props:** Bedroom doorway background softly blurred; retain warm hallway tone and a hint of the same doorframe. No new objects. |
| 14 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props:** Same bedroom background, shallow depth of field; no new prop or visible fixture. |
| 15 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment / props:** Compact counters, small dining table partly visible, ordinary ceiling fixture above kitchen work area, simple plate and breakfast cookware. Keep surfaces m |
| 16 | No featured character | — | **Environment / props:** Same simple glass-covered ceiling fixture established in P15, same ceiling and wall. Cover appears slightly loose but intact. No exposed wires or damaged c |
| 17 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment / props:** One stable household chair beneath the same fixture; counter and breakfast items remain in background. Chair is not on a table or unstable object. No ladde |
| 18 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props:** Same intact glass-covered kitchen fixture; outer cover only. No screwdriver, exposed wire, loose parts or debris. |
| 19 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment / props:** Small table, two simple breakfast plates, cups, generic folded receipt, compact kitchen behind. Fixture must be the same one and visibly steady. No branded |
| 20 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props:** Same breakfast plate and utensil; table edge and soft kitchen background. Receipt remains on the table but is outside focal plane and must not be legible. |
| 21 | Amaya | Amaya.png + amaya_daily_outfit.md | **Environment / props:** Same two plates, cups and small table from P19. Receipt is generic household paper, no identifiable provider, address, amount, QR code or legible print. |
| 22 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props:** Same unreadable generic receipt, cup, plate and table. No calculator, notebook or extra document. |
| 23 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props:** Same generic receipt, plate edge and cup. No writing, pen or calculator. |
| 24 | Amaya | Amaya.png + amaya_daily_outfit.md | **Environment / props:** Same plates, cup and centered unreadable receipt. Extra portion is a small ordinary breakfast serving, no elaborate garnish. |
| 25 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props:** Extra plate now near Akira; his original plate remains in its established position. Receipt stays at center, blurred and unreadable. |
| 26 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment / props:** Same table, plates, cups, receipt and extra portion now near Akira. Ceiling fixture in distant kitchen remains steady. |
| 27 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment / props:** Simple apartment door, short corridor, breakfast dishes and compact counter. Plain shoulder bag with no logo. Phone screen unreadable. |
| 28 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props:** Small simple keyring with a few ordinary keys; no special emblem, charm or logo. |
| 29 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment / props:** Plain apartment door, short hallway, modest interior; no new decor. Bag strap remains on same shoulder. |
| 30 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props:** Same modest apartment facade, sidewalk, ordinary commuters, urban storefronts with unreadable signage. |
| 31 | Anonymous observer / silhouette — NO SHEET | NO SHEET — preserve anonymity | **Environment / props:** Blank wall, opposite sidewalk, same street and apartment building. Ordinary pedestrians partially frame view. |
| 32 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props:** Abstract blurred daylight street; no watcher visible in this close crop. |
| 33 | No featured character | — | **Environment / props:** Same road, opposite sidewalk and blank wall hidden behind bus. |
| 34 | No featured character | — | **Environment / props:** Blank wall, curb, sidewalk, same road markings and distant apartment geometry. |
| 35 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props:** Soft urban street background, no watcher visible. |
| 36 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props:** Contemporary sidewalk, shopfronts with unreadable signs, ordinary pedestrians, no recognizable landmark. |
| 37 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props:** Ordinary desks, chairs, windows, notebook, pen, background students. No school logo, readable board text or named classmate detail. |
| 38 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props:** Same desk, notebook, pen, daylight and blurred classroom background. No crowd reaction. |
| 39 | Panel-specific subject — inspect Field 6 | — | **Environment / props:** Same facade, windows, street edge and modest neighborhood; fewer pedestrians than morning. |
| 40 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment / props:** Same compact kitchen, dining table and corridor; no new furniture. No bag logos. |
| 41 | Amaya | Amaya.png + amaya_daily_outfit.md | **Environment / props:** Same counter and modest kitchen; one simple covered dinner dish. No elaborate banquet or new appliance. |
| 42 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props:** One simple home-cooked dinner plate, cup, table, chair, plain shoulder bag beside chair. No bag on food surface. |
| 43 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment / props:** Two dinner plates, cups, ordinary tableware, same compact kitchen; Akira's bag remains beside his chair off-frame or just below table. |
| 44 | Amaya | Amaya.png + amaya_daily_outfit.md | **Environment / props:** Same dinner plate and utensil; soft warm kitchen background. |
| 45 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props:** Same plate, utensil and warm dining background. No additional food prop. |
| 46 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment / props:** Same dinner table, plates, cups, utensils, modest kitchen background; no props move except Amaya's utensil to plate side. |
| 47 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props:** Same dinner setting; no new object. |
| 48 | Amaya | Amaya.png + amaya_daily_outfit.md | **Environment / props:** Soft dinner setting; plate edge may be low in frame, no new prop. |
| 49 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment / props:** Same short corridor, bedroom doorway, living area; no new doors or floor plan. No bag visible. |
| 50 | Amaya | Amaya.png + amaya_daily_outfit.md | **Environment / props:** One ordinary drawer, dark cloth, one small aged family pendant. Pendant surface detail remains indistinct and non-readable; no explicit symbol, text, gem,  |

### 002

Source: [chapter_002_the_lazy_genius.md](../09_EPISODES/chapter_002_the_lazy_genius.md)

| Panel | Visible identity / subject from Field 6 | Visual reference dependency | Field 9 environment / prop anchor (short index) |
|---:|---|---|---|
| 01 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props:** Ordinary school gate, modest facade, pavement, a few generic students; no readable crest or sign. |
| 02 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props:** Classroom doors, ordinary ceiling lights, generic students; no distinct signs. |
| 03 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props:** Rectangular display board with paper/card face, two side supports and one rear brace; table edge and front-right door fixed. |
| 04 | No featured character | — | **Environment / props:** Rear support connection is partly occluded by the stand angle; only a barely perceptible uneven seating is visible. Do not emphasize a gap. Board has not b |
| 05 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props:** Generic event sheets with unreadable print, classroom desks. |
| 06 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props:** Soft classroom blur; no new prop. |
| 07 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props:** Same paper stack and desk background. |
| 08 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props:** Soft classroom background. |
| 09 | Panel-specific subject — inspect Field 6 | — | **Environment / props:** Tilted board, unsecured rear brace, marker, open door toward corridor. |
| 10 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props:** Same classroom door, hinge/closer, display table and handmade board. Rear support remains unsecured; no one touches it. |
| 11 | Panel-specific subject — inspect Field 6 | — | **Environment / props:** Same board, brace, table, door and loose papers; no new damage. |
| 12 | Panel-specific subject — inspect Field 6 | — | **Environment / props:** Board on floor, rear brace visible, papers scattered consistently, marker in accused's hand. |
| 13 | Panel-specific subject — inspect Field 6 | — | **Environment / props:** Blurred fallen board and classroom detail. |
| 14 | Panel-specific subject — inspect Field 6 | — | **Environment / props:** Fallen board and papers soft background; marker stays in accused's hand. |
| 15 | Panel-specific subject — inspect Field 6 | — | **Environment / props:** Same doorway, fallen board and desks; marker remains with accused student unless later changed. |
| 16 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props:** Doorframe, blurred students and fallen board background. |
| 17 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props:** Only soft reflected classroom shapes; no UI/arrows. |
| 18 | Panel-specific subject — inspect Field 6 | — | **Environment / props:** Marker, table edge, floor and board base match earlier orientation. |
| 19 | No featured character | — | **Environment / props:** Straight support tab partly inserted but not fully seated in intact slot; tab is straight, slot edges are intact and not torn; no dust outline or debris. |
| 20 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props:** Fallen stand, brace and papers; same table orientation. |
| 21 | Panel-specific subject — inspect Field 6 | — | **Environment / props:** Blurred board/table retain location context. |
| 22 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props:** Same stand/brace, classroom door/table; accused marker hand soft background. |
| 23 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props:** Fallen board and papers; no one touches marker/stand. |
| 24 | No featured character | — | **Environment / props:** Ordinary door closer and hinge; no exposed or damaged mechanism. |
| 25 | Akira; Generic incidental people — NO SHEET | Akira.png + akira_daily_outfit.md; NO SHEET — generic extras | **Environment / props:** Same board/table/rear brace/door and paper debris; no equipment added. |
| 26 | Akira; Generic incidental people — NO SHEET | Akira.png + akira_daily_outfit.md; NO SHEET — generic extras | **Environment / props:** Same board with brace visibly seated, same table, paper debris consistent. |
| 27 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props:** Marker, upright stand and seated brace remain consistent. |
| 28 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props:** Same corridor doors and paper stack from P05. |
| 29 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props:** Same paper stack and corridor; no extra props. |
| 30 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props:** Canonical jacket collar/hood seam; blue trouser accent may peek low in frame. |
| 31 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props:** Same stack and paper color as P05. |
| 32 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props:** One sheet, remaining stack, abstract unreadable print. |
| 33 | Panel-specific subject — inspect Field 6 | — | **Environment / props:** Same stack with one page missing. |
| 34 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props:** Canonical jacket and hallway blur. |
| 35 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props:** Single accepted schedule sheet; board repaired and brace seated. |
| 36 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props:** Schedule print abstract/unreadable; no exact timetable in artwork. |
| 37 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props:** Same schedule sheet and plain shoulder bag; no added object. |
| 38 | No featured character | — | **Environment / props:** Same simple facade design language, no exact address or new architecture. |
| 39 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment / props:** Bag, entrance, short corridor, small group of household items; no pendant visible. |
| 40 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment / props:** Pair of canonical black-white-blue high-tops, bag beside wall, plain entrance floor. |
| 41 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props:** Same bag from P39; one folded schedule, folded once. Shoes remain in same neat pair beside entrance. |
| 42 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment / props:** Same folded sheet from P37; no readable writing. |
| 43 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment / props:** Same single folded sheet, table, modest apartment; no extra documents. |
| 44 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props:** Black jacket collar and white T-shirt visible; paper may blur low in frame. |
| 45 | Amaya | Amaya.png + amaya_daily_outfit.md | **Environment / props:** Lavender cardigan, black high-neck, silver-lavender hair, violet eyes, star earring. |
| 46 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment / props:** Familiar drawer slightly open; one dark cloth corner visible. No visible metal, pendant outline, engraving, symbol or glow. |
| 47 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment / props:** The dark cloth corner was visible in P46; Amaya closes the drawer now. The pendant remains fully wrapped, hidden and in her custody. |
| 48 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment / props:** Fully closed drawer, lavender sleeve, silver-lavender hair and violet eyes. |
| 49 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment / props:** Folded schedule remains on table, drawer shut, pendant hidden. |
| 50 | No featured character | — | **Environment / props:** Same facade/window geometry as P38; ordinary street lamps. |
| 51 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment / props:** Window glass and curtain edge only if already in frame; warm room light; no drawer/pendant detail. |
| 52 | Anonymous observer / silhouette — NO SHEET | NO SHEET — preserve anonymity | **Environment / props:** Photo contains Akira and Amaya together in neutral unspecified context; no date, landmark or additional person. |
| 53 | Anonymous observer / silhouette — NO SHEET | NO SHEET — preserve anonymity | **Environment / props:** Same photo as P52, ordinary red pen; no other marks. |
| 54 | Anonymous observer / silhouette — NO SHEET | NO SHEET — preserve anonymity | **Environment / props:** Same printed photo and red circle; no new annotation/device. |

### 003

Source: [chapter_003_breakfast_war.md](../09_EPISODES/chapter_003_breakfast_war.md)

| Panel | Visible identity / subject from Field 6 | Visual reference dependency | Field 9 environment / prop anchor (short index) |
|---:|---|---|---|
| 01 | No featured character | — | **Environment / props:** One nearly empty bread bag with a single heel inside, flat shopping list, ordinary counter/cabinets and partial dining table. |
| 02 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props:** Same bread bag and list on counter, same kitchen; no new food. |
| 03 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props:** One bread heel only, same transparent bread bag, same counter/list edge. |
| 04 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment / props:** Exactly two plates, one bread bag and counter; no unexplained doorway. |
| 05 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props:** Black jacket collar, white T-shirt, soft kitchen background. |
| 06 | Amaya | Amaya.png + amaya_daily_outfit.md | **Environment / props:** Exactly two plates now at counter/table boundary; bread remains minimal. |
| 07 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment / props:** One small bowl with modest fruit count, plates and bread heel unchanged. |
| 08 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props:** One plate, one bread portion, modest fruit count; bowl nearby but not duplicated. |
| 09 | Amaya | Amaya.png + amaya_daily_outfit.md | **Environment / props:** Soft kitchen blur; violet eyes and earring/hair edge anchor identity. |
| 10 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props:** Same plate/bread/fruit count established in P08; small bowl nearby. |
| 11 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment / props:** Remaining bread divided into two fair portions; knife and plate; no extra loaf. |
| 12 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props:** Plate with fair bread portion, no additional food. |
| 13 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment / props:** Refrigerator on kitchen wall, one household list, closed bathroom door; compact apartment dimensions. |
| 14 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props:** Closed bathroom door, simple handle and short hallway. |
| 15 | Amaya | Amaya.png + amaya_daily_outfit.md | **Environment / props:** Lavender cardigan and black high-neck top, corridor/kitchen blurred behind. |
| 16 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props:** Same black jacket collar and bathroom handle; no new prop. |
| 17 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment / props:** Same bathroom door/handle and narrow corridor. |
| 18 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props:** Same phone and canonical black sleeve; closed bathroom door blurred behind. |
| 19 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props:** One sheet grocery list and pencil; no extra paperwork. |
| 20 | No featured character | — | **Environment / props:** Same sheet, doodle positions stable for P21–23. |
| 21 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment / props:** Same grocery list with doodles, pencil, table; no additional papers. |
| 22 | Amaya | Amaya.png + amaya_daily_outfit.md | **Environment / props:** Same grocery list/pencil; doodle layout stays fixed. |
| 23 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props:** Same list with one remaining snack mark. |
| 24 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment / props:** One bowl and spoon, grocery list, one envelope, one folded note, one closed school bag on the adjacent chair, table and counter. Papers remain separate fro |
| 25 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props:** Plain unmarked envelope, folded note, same grocery list; no cash shown. |
| 26 | Amaya | Amaya.png + amaya_daily_outfit.md | **Environment / props:** Dish rack, one plate, same envelope/note on nearby table. |
| 27 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props:** Plain envelope, folded cash, separate folded note, grocery list edge. |
| 28 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props:** Same envelope and folded note; grocery list nearby. |
| 29 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment / props:** Same closed envelope, folded note, grocery list, single practical food container. |
| 30 | Amaya | Amaya.png + amaya_daily_outfit.md | **Environment / props:** Star earring, cardigan and black high-neck top; container/envelope out of focus below. |
| 31 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props:** Same envelope, note, grocery list; kitchen window softly visible. |
| 32 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment / props:** Envelope, note, grocery list and container remain on table. |
| 33 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props:** Same plain envelope, folded note separate, grocery list edge. |
| 34 | Amaya | Amaya.png + amaya_daily_outfit.md | **Environment / props:** Same envelope, folded note, list and food container. |
| 35 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props:** Same school bag from P24, same envelope, grocery list on the table. No wallet, receipt, or extra cash. |
| 36 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment / props:** Same container from P29, envelope inside Akira's closed school bag on the chair beside him, grocery list and table. |
| 37 | No featured character | — | **Environment / props:** Amaya's ordinary handbag, closed and already prepared; Akira's separate school bag closed on the dining chair; no contents exposed. |
| 38 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment / props:** Amaya's handbag is being checked; Akira's closed school bag remains on the dining chair in the kitchen background. No item close-up or new clue. |
| 39 | Amaya | Amaya.png + amaya_daily_outfit.md | **Environment / props:** Silver-lavender hair, violet eyes, star earrings, lavender cardigan, black high-neck top; bag strap. |
| 40 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment / props:** Amaya strap/shoulder foreground; Akira's own closed school bag remains on the dining chair behind him, not in his hands. |
| 41 | Amaya | Amaya.png + amaya_daily_outfit.md | **Environment / props:** Same simple entrance handle, canonical lavender cardigan cuff. |
| 42 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment / props:** Same closed door and Amaya's handbag; Akira's closed school bag remains on the dining chair in the kitchen background. |
| 43 | Amaya | Amaya.png + amaya_daily_outfit.md | **Environment / props:** Same handbag strap, silver-lavender hair, violet eyes and star earrings; Akira's closed school bag remains on the dining chair off-frame. |
| 44 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment / props:** Same plain door, short hall and Amaya's handbag; Akira's closed school bag remains on the dining chair inside; no watcher visible from inside. |
| 45 | Amaya | Amaya.png + amaya_daily_outfit.md | **Environment / props:** Same residence facade and Amaya's handbag; no necklace, pendant, or object beneath her clothing is visible. |
| 46 | Amaya | Amaya.png + amaya_daily_outfit.md | **Environment / props:** Same ordinary road, building edge and sidewalk established in P45. The observer is only an indistinct, partially occluded presence; do not add identifying  |
| 47 | Amaya; Anonymous observer / silhouette — NO SHEET | Amaya.png + amaya_daily_outfit.md; NO SHEET — preserve anonymity | **Environment / props:** Plain phone with screen turned away or unreadable; same street and Amaya bag. |
| 48 | Anonymous observer / silhouette — NO SHEET | NO SHEET — preserve anonymity | **Environment / props:** Same generic phone, no brand; screen contains only one abstract line/bar with no labels/icons/symbols or result. |
| 49 | Amaya | Amaya.png + amaya_daily_outfit.md | **Environment / props:** Ordinary sidewalk and street background; canonical outfit and handbag only. |
| 50 | Amaya | Amaya.png + amaya_daily_outfit.md | **Environment / props:** Same phone with one abstract line/bar, same sidewalk and Amaya's handbag. The Moonveil Pendant remains at home and is not visible or involved. |

### 004

Source: [chapter_004_the_unusual_visitor.md](../09_EPISODES/chapter_004_the_unusual_visitor.md)

| Panel | Visible identity / subject from Field 6 | Visual reference dependency | Field 9 environment / prop anchor (short index) |
|---:|---|---|---|
| 01 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props / continuity anchors:** Maintain apartment props exactly: key and intact lock/chain/deadbolt; faint dusty shoe mark; slightly ajar cupboard; small drawer and  |
| 02 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props / continuity anchors:** Maintain apartment props exactly: key and intact lock/chain/deadbolt; faint dusty shoe mark; slightly ajar cupboard; small drawer and  |
| 03 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props / continuity anchors:** Maintain apartment props exactly: key and intact lock/chain/deadbolt; faint dusty shoe mark; slightly ajar cupboard; small drawer and  |
| 04 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props / continuity anchors:** Maintain apartment props exactly: key and intact lock/chain/deadbolt; faint dusty shoe mark; slightly ajar cupboard; small drawer and  |
| 05 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props / continuity anchors:** Maintain apartment props exactly: key and intact lock/chain/deadbolt; faint dusty shoe mark; slightly ajar cupboard; small drawer and  |
| 06 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props / continuity anchors:** Maintain apartment props exactly: key and intact lock/chain/deadbolt; faint dusty shoe mark; slightly ajar cupboard; small drawer and  |
| 07 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props / continuity anchors:** Maintain apartment props exactly: key and intact lock/chain/deadbolt; faint dusty shoe mark; slightly ajar cupboard; small drawer and  |
| 08 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props / continuity anchors:** Maintain apartment props exactly: key and intact lock/chain/deadbolt; faint dusty shoe mark; slightly ajar cupboard; small drawer and  |
| 09 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props / continuity anchors:** Maintain apartment props exactly: key and intact lock/chain/deadbolt; faint dusty shoe mark; slightly ajar cupboard; small drawer and  |
| 10 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props / continuity anchors:** Maintain apartment props exactly: key and intact lock/chain/deadbolt; faint dusty shoe mark; slightly ajar cupboard; small drawer and  |
| 11 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props / continuity anchors:** Maintain apartment props exactly: key and intact lock/chain/deadbolt; faint dusty shoe mark; slightly ajar cupboard; small drawer and  |
| 12 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props / continuity anchors:** Maintain apartment props exactly: key and intact lock/chain/deadbolt; faint dusty shoe mark; slightly ajar cupboard; small drawer and  |
| 13 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props / continuity anchors:** Maintain apartment props exactly: key and intact lock/chain/deadbolt; faint dusty shoe mark; slightly ajar cupboard; small drawer and  |
| 14 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props / continuity anchors:** Maintain apartment props exactly: key and intact lock/chain/deadbolt; faint dusty shoe mark; slightly ajar cupboard; small drawer and  |
| 15 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props / continuity anchors:** Maintain apartment props exactly: key and intact lock/chain/deadbolt; faint dusty shoe mark; slightly ajar cupboard; small drawer and  |
| 16 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props / continuity anchors:** Maintain apartment props exactly: key and intact lock/chain/deadbolt; faint dusty shoe mark; slightly ajar cupboard; small drawer and  |
| 17 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props / continuity anchors:** Maintain apartment props exactly: key and intact lock/chain/deadbolt; faint dusty shoe mark; slightly ajar cupboard; small drawer and  |
| 18 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props / continuity anchors:** The same small ordinary home-security camera established faintly in P04 remains mounted high on the entrance-side wall, aimed toward t |
| 19 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props / continuity anchors:** Maintain apartment props exactly: key and intact lock/chain/deadbolt; faint dusty shoe mark; slightly ajar cupboard; small drawer and  |
| 20 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props / continuity anchors:** Maintain apartment props exactly: key and intact lock/chain/deadbolt; faint dusty shoe mark; slightly ajar cupboard; small drawer and  |
| 21 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props / continuity anchors:** Maintain apartment props exactly: key and intact lock/chain/deadbolt; faint dusty shoe mark; slightly ajar cupboard; small drawer and  |
| 22 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props / continuity anchors:** Maintain apartment props exactly: key and intact lock/chain/deadbolt; faint dusty shoe mark; slightly ajar cupboard; small drawer and  |
| 23 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props / continuity anchors:** Maintain apartment props exactly: key and intact lock/chain/deadbolt; faint dusty shoe mark; slightly ajar cupboard; small drawer and  |
| 24 | Unidentified Visitor — NO SHEET per active lock | NO ATTACH — chapter lock conflicts with indexed sheet | **Environment / props / continuity anchors:** Maintain apartment props exactly: key and intact lock/chain/deadbolt; faint dusty shoe mark; slightly ajar cupboard; small drawer and  |
| 25 | Akira; Unidentified Visitor — NO SHEET per active lock | Akira.png + akira_daily_outfit.md; NO ATTACH — chapter lock conflicts with indexed sheet | **Environment / props / continuity anchors:** Maintain apartment props exactly: key and intact lock/chain/deadbolt; faint dusty shoe mark; slightly ajar cupboard; small drawer and  |
| 26 | Unidentified Visitor — NO SHEET per active lock | NO ATTACH — chapter lock conflicts with indexed sheet | **Environment / props / continuity anchors:** Maintain apartment props exactly: key and intact lock/chain/deadbolt; faint dusty shoe mark; slightly ajar cupboard; small drawer and  |
| 27 | Akira; Unidentified Visitor — NO SHEET per active lock | Akira.png + akira_daily_outfit.md; NO ATTACH — chapter lock conflicts with indexed sheet | **Environment / props / continuity anchors:** Maintain apartment props exactly: key and intact lock/chain/deadbolt; faint dusty shoe mark; slightly ajar cupboard; small drawer and  |
| 28 | Unidentified Visitor — NO SHEET per active lock | NO ATTACH — chapter lock conflicts with indexed sheet | **Environment / props / continuity anchors:** Maintain apartment props exactly: key and intact lock/chain/deadbolt; faint dusty shoe mark; slightly ajar cupboard; small drawer and  |
| 29 | Akira; Unidentified Visitor — NO SHEET per active lock | Akira.png + akira_daily_outfit.md; NO ATTACH — chapter lock conflicts with indexed sheet | **Environment / props / continuity anchors:** Maintain apartment props exactly: key and intact lock/chain/deadbolt; faint dusty shoe mark; slightly ajar cupboard; small drawer and  |
| 30 | Akira; Unidentified Visitor — NO SHEET per active lock | Akira.png + akira_daily_outfit.md; NO ATTACH — chapter lock conflicts with indexed sheet | **Environment / props / continuity anchors:** Maintain apartment props exactly: key and intact lock/chain/deadbolt; faint dusty shoe mark; slightly ajar cupboard; small drawer and  |
| 31 | Akira; Unidentified Visitor — NO SHEET per active lock | Akira.png + akira_daily_outfit.md; NO ATTACH — chapter lock conflicts with indexed sheet | **Environment / props / continuity anchors:** Maintain apartment props exactly: key and intact lock/chain/deadbolt; faint dusty shoe mark; slightly ajar cupboard; small drawer and  |
| 32 | Unidentified Visitor — NO SHEET per active lock | NO ATTACH — chapter lock conflicts with indexed sheet | **Environment / props / continuity anchors:** Maintain apartment props exactly: key and intact lock/chain/deadbolt; faint dusty shoe mark; slightly ajar cupboard; small drawer and  |
| 33 | Unidentified Visitor — NO SHEET per active lock | NO ATTACH — chapter lock conflicts with indexed sheet | **Environment / props / continuity anchors:** Maintain apartment props exactly: key and intact lock/chain/deadbolt; faint dusty shoe mark; slightly ajar cupboard; small drawer and  |
| 34 | Akira; Unidentified Visitor — NO SHEET per active lock | Akira.png + akira_daily_outfit.md; NO ATTACH — chapter lock conflicts with indexed sheet | **Environment / props / continuity anchors:** Maintain apartment props exactly: key and intact lock/chain/deadbolt; faint dusty shoe mark; slightly ajar cupboard; small drawer and  |
| 35 | Unidentified Visitor — NO SHEET per active lock | NO ATTACH — chapter lock conflicts with indexed sheet | **Environment / props / continuity anchors:** Maintain apartment props exactly: key and intact lock/chain/deadbolt; faint dusty shoe mark; slightly ajar cupboard; small drawer and  |
| 36 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props / continuity anchors:** Preserve the apartment door, peephole, intact deadbolt and chain. Card begins on the corridor floor outside; folded tissue is used as  |
| 37 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props / continuity anchors:** Maintain apartment props exactly: key and intact lock/chain/deadbolt; faint dusty shoe mark; slightly ajar cupboard; small drawer and  |
| 38 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props / continuity anchors:** Maintain apartment props exactly: key and intact lock/chain/deadbolt; faint dusty shoe mark; slightly ajar cupboard; small drawer and  |
| 39 | Amaya | Amaya.png + amaya_daily_outfit.md | **Environment / props / continuity anchors:** Maintain apartment props exactly: key and intact lock/chain/deadbolt; faint dusty shoe mark; slightly ajar cupboard; small drawer and  |
| 40 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props / continuity anchors:** Maintain apartment props exactly: key and intact lock/chain/deadbolt; faint dusty shoe mark; slightly ajar cupboard; small drawer and  |
| 41 | Amaya | Amaya.png + amaya_daily_outfit.md | **Environment / props / continuity anchors:** Maintain apartment props exactly: key and intact lock/chain/deadbolt; faint dusty shoe mark; slightly ajar cupboard; small drawer and  |
| 42 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props / continuity anchors:** Maintain apartment props exactly: key and intact lock/chain/deadbolt; faint dusty shoe mark; slightly ajar cupboard; small drawer and  |
| 43 | Amaya | Amaya.png + amaya_daily_outfit.md | **Environment / props / continuity anchors:** Maintain apartment props exactly: key and intact lock/chain/deadbolt; faint dusty shoe mark; slightly ajar cupboard; small drawer and  |
| 44 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment / props / continuity anchors:** Maintain apartment props exactly: key and intact lock/chain/deadbolt; faint dusty shoe mark; slightly ajar cupboard; small drawer and  |
| 45 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment / props / continuity anchors:** The photo depicts the same hallway-cabinet drawer established in P12–P16. The cloth wrapping remains closed. The real drawer is still  |
| 46 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment / props / continuity anchors:** Same hallway cabinet and same drawer. One closed dark cloth wrapping remains inside, undisturbed by Amaya. The pendant is completely c |
| 47 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment / props / continuity anchors:** The drawer closes over the still-closed dark cloth wrapping. The pendant remains concealed inside and in Amaya's custody. No item is v |
| 48 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props / continuity anchors:** Maintain apartment props exactly: key and intact lock/chain/deadbolt; faint dusty shoe mark; slightly ajar cupboard; small drawer and  |
| 49 | Amaya | Amaya.png + amaya_daily_outfit.md | **Environment / props / continuity anchors:** Maintain apartment props exactly: key and intact lock/chain/deadbolt; faint dusty shoe mark; slightly ajar cupboard; small drawer and  |
| 50 | Amaya | Amaya.png + amaya_daily_outfit.md | **Environment / props / continuity anchors:** Maintain apartment props exactly: key and intact lock/chain/deadbolt; faint dusty shoe mark; slightly ajar cupboard; small drawer and  |
| 51 | Amaya | Amaya.png + amaya_daily_outfit.md | **Environment / props / continuity anchors:** Maintain apartment props exactly: key and intact lock/chain/deadbolt; faint dusty shoe mark; slightly ajar cupboard; small drawer and  |
| 52 | Amaya | Amaya.png + amaya_daily_outfit.md | **Environment / props / continuity anchors:** Maintain apartment props exactly: key and intact lock/chain/deadbolt; faint dusty shoe mark; slightly ajar cupboard; small drawer and  |
| 53 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment / props / continuity anchors:** Maintain apartment props exactly: key and intact lock/chain/deadbolt; faint dusty shoe mark; slightly ajar cupboard; small drawer and  |

### 005

Source: [chapter_005_a_strange_incident.md](../09_EPISODES/chapter_005_a_strange_incident.md)

| Panel | Visible identity / subject from Field 6 | Visual reference dependency | Field 9 environment / prop anchor (short index) |
|---:|---|---|---|
| 01 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props / continuity anchors:** Crosswalk zebra markings, near curb, far curb, pedestrian signal, ordinary traffic, and a moderate group of pedestrians only. No apart |
| 02 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props / continuity anchors:** Akira and his single shoulder bag; sidewalk edge and softly defocused street frontage only. No apartment interior or home props. |
| 03 | No featured character | — | **Environment / props / continuity anchors:** One pedestrian signal housing and its pole; only enough blurred sky/building tone to frame it. No people, apartment, notebook, phone,  |
| 04 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props / continuity anchors:** Akira among crossing pedestrians, zebra markings, curb edges, and ordinary traffic. No apartment or home props. |
| 05 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props / continuity anchors:** Akira in side profile, crosswalk surface, and nearby commuters in soft background. No apartment or home props. |
| 06 | Akira; Generic incidental people — NO SHEET | Akira.png + akira_daily_outfit.md; NO SHEET — generic extras | **Environment / props / continuity anchors:** The ordinary adult commuter and one plain paper bag carried in one hand; crossing stripes and indistinct crossing crowd behind. No pho |
| 07 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props / continuity anchors:** The same ordinary commuter's shoulder and clothing, the paper bag only if it falls within the crop, and a small background patch of cr |
| 08 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props / continuity anchors:** Akira's face only, with the crossing reduced to a soft, non-descriptive background. No other character, paper bag, phone, apartment, o |
| 09 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props / continuity anchors:** Partial silhouettes of passing commuters, the same paper-bag commuter partly obscured, and the faint localized refraction. No apartmen |
| 10 | Akira; Generic incidental people — NO SHEET | Akira.png + akira_daily_outfit.md; NO SHEET — generic extras | **Environment / props / continuity anchors:** The same commuter turning slightly while carrying the single plain paper bag, with only crossing context in the background. No apartme |
| 11 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props / continuity anchors:** One shoe and lower leg belonging to the same ordinary commuter who was carrying the plain paper bag in Panels 06 and 10; painted cross |
| 12 | Akira; Generic incidental people — NO SHEET | Akira.png + akira_daily_outfit.md; NO SHEET — generic extras | **Environment / props / continuity anchors:** The same commuter falling sideways, the single plain paper bag dropping beside them, and a few nearby pedestrians recoiling. No additi |
| 13 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props / continuity anchors:** Akira's face only, with a softly blurred street-crossing background. No paper bag, phone, crack, apartment, or residue in this close-u |
| 14 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props / continuity anchors:** Akira moving through a clear gap between exactly two startled pedestrians; crosswalk surface and their lower bodies only. No home prop |
| 15 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props / continuity anchors:** Akira offering one arm to the conscious commuter; the commuter's neutral clothing and the crosswalk surface. Do not add a first-aid ki |
| 16 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props / continuity anchors:** Akira and the fallen commuter in the foreground, empty crossing pavement behind them, and one faint localized air refraction near the  |
| 17 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props / continuity anchors:** Akira's eye, eyebrow, and a small portion of his face only. No other character or object needs to be visible; no glow or symbol. |
| 18 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props / continuity anchors:** Akira pulling the conscious commuter toward the established curb; both figures, their feet, crosswalk markings, and the curb as the de |
| 19 | Akira; Generic incidental people — NO SHEET | Akira.png + akira_daily_outfit.md; NO SHEET — generic extras | **Environment / props / continuity anchors:** Only the short fresh crack in the now-empty asphalt and a small dust disturbance. No people, paper bag, vehicle impact, embedded objec |
| 20 | Akira; Generic incidental people — NO SHEET | Akira.png + akira_daily_outfit.md; NO SHEET — generic extras | **Environment / props / continuity anchors:** Akira and the conscious, shaken commuter safely at the curb, both looking back toward the small crack in the crossing pavement. No hom |
| 21 | Akira; Generic incidental people — NO SHEET | Akira.png + akira_daily_outfit.md; NO SHEET — generic extras | **Environment / props / continuity anchors:** One ordinary cyclist with a single correctly formed bicycle, braking at a safe distance and looking toward the damaged pavement. No ad |
| 22 | Akira; Generic incidental people — NO SHEET | Akira.png + akira_daily_outfit.md; NO SHEET — generic extras | **Environment / props / continuity anchors:** A small group of bystanders at a respectful distance, the cracked pavement visible in the scene, and ordinary street context only. No  |
| 23 | Akira; Generic incidental people — NO SHEET | Akira.png + akira_daily_outfit.md; NO SHEET — generic extras | **Environment / props / continuity anchors:** The conscious commuter testing their footing and standing with Akira nearby; the single returned-to-view paper bag remains on the grou |
| 24 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props / continuity anchors:** Akira releasing support after the commuter is steady; the commuter only. No bag, phone, notebook, or apartment unless actually within  |
| 25 | No featured character | — | **Environment / props / continuity anchors:** One narrow fresh crack in ordinary asphalt only; no embedded object, residue, glass, metal, or other debris. |
| 26 | Akira; Generic incidental people — NO SHEET | Akira.png + akira_daily_outfit.md; NO SHEET — generic extras | **Environment / props / continuity anchors:** One bystander holding one generic smartphone toward another civilian; blurred crossing context only. No readable phone interface, note |
| 27 | Generic incidental people — NO SHEET | NO SHEET — generic extras | **Environment / props / continuity anchors:** Only the generic phone screen and its inconclusive crossing footage: ordinary pedestrians/traffic, the fall obscured by a passerby, an |
| 28 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props / continuity anchors:** Akira's face and gaze, the bystander's smartphone at the edge of frame, and a softly blurred crossing background. No home props. |
| 29 | Akira; Generic incidental people — NO SHEET | Akira.png + akira_daily_outfit.md; NO SHEET — generic extras | **Environment / props / continuity anchors:** Akira and one bystander holding the same generic smartphone; the bystander's hesitant expression. No extra phone, no readable UI, no a |
| 30 | Akira; Generic incidental people — NO SHEET | Akira.png + akira_daily_outfit.md; NO SHEET — generic extras | **Environment / props / continuity anchors:** One generic attendant, the same conscious commuter, the single dropped plain paper bag being picked up and returned, and bystanders be |
| 31 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props / continuity anchors:** Curb edge, sidewalk surface, the short crack in asphalt immediately beside the curb, and Akira's RIGHT hand. Akira remains on the side |
| 32 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props / continuity anchors:** Only the tips of Akira's right index and middle fingers and one tiny matte charcoal-dark residue trace on those exact fingertips. No l |
| 33 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props / continuity anchors:** Akira's right index and middle fingers rubbing together once, with the same tiny matte charcoal-dark trace on their tips. No other han |
| 34 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props / continuity anchors:** The ordinary crossing and pedestrians/traffic resuming their routine; Akira remains at the curb looking at his RIGHT hand. No apartmen |
| 35 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props / continuity anchors:** Akira walking alone with his shoulder bag on the same shoulder; sidewalk and ordinary neighborhood frontage only. No crossing crack, c |
| 36 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props / continuity anchors:** Akira's RIGHT hand only, with the tiny charcoal-dark trace still on the tips of his right index and middle fingers. Background is a so |
| 37 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props / continuity anchors:** The apartment building facade, its ordinary entrance and immediate approach path, Akira approaching with his shoulder bag. No interior |
| 38 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props / continuity anchors:** Apartment entry door, the immediate interior floor/entry area, and Akira setting down his shoulder bag. No exterior street, crossing,  |
| 39 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props / continuity anchors:** One ordinary sink, running water, Akira's hands with focus on his RIGHT index and middle fingertips, and only the small dark trace on  |
| 40 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props / continuity anchors:** Damp skin on Akira's RIGHT hand, especially the tips of the right index and middle fingers where the same tiny trace is now smaller. S |
| 41 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props / continuity anchors:** Akira, the bathroom mirror, and one towel as he dries his hands and checks his reflection. The trace remains only on the RIGHT index a |
| 42 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props / continuity anchors:** Akira's RIGHT hand turned toward the light; the nearly invisible trace remains on the tips of the right index and middle fingers. No s |
| 43 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props / continuity anchors:** Akira seated at the kitchen table, one ordinary notebook and one pencil; the page contains only illegible observational marks. If his  |
| 44 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props / continuity anchors:** Akira's RIGHT hand beside the open notebook, right palm turning upward; no visible residue. Notebook marks remain illegible. No bathro |
| 45 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props / continuity anchors:** Akira's RIGHT hand resting on the tabletop; one tiny matte charcoal-dark fleck reappearing at the base of the right index finger. No n |
| 46 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props / continuity anchors:** Only the side of Akira's RIGHT index finger, its knuckle direction, intact skin, and the tiny matte charcoal fleck moving upward again |
| 47 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props / continuity anchors:** Akira's face and his raised RIGHT hand; his gaze fixed on the tiny fleck moving along the right index finger. Background limited to a  |
| 48 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props / continuity anchors:** The intact skin near the knuckle of Akira's RIGHT index finger and the tiny matte fleck disappearing beneath it. No blood, wound, swel |
| 49 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props / continuity anchors:** Akira inspecting his normal-looking RIGHT hand, the open notebook on the table, and only the immediate kitchen-table setting. No visib |
| 50 | Akira | Akira.png + akira_daily_outfit.md | **Environment / props / continuity anchors:** Akira's RIGHT hand beside the open notebook with illegible notes; one dark smartphone screen nearby faintly reflecting part of Akira's |

### 006

Source: [chapter_006_the_invisible_world.md](../09_EPISODES/chapter_006_the_invisible_world.md)

| Panel | Visible identity / subject from Field 6 | Visual reference dependency | Field 9 environment / prop anchor (short index) |
|---:|---|---|---|
| 01 | Akira | Akira.png + akira_daily_outfit.md | **Environment and props:** Akira sits at the kitchen table with his phone, notebook, and a glass of water. The apartment is quiet. |
| 02 | Panel-specific subject — inspect Field 6 | — | **Environment and props:** A generic local community feed shows a short post about a strange road crack after an unexplained impact. Text is blurred and unreadable. |
| 03 | Akira | Akira.png + akira_daily_outfit.md | **Environment and props:** Akira scrolls and pauses at another post mentioning a sudden fall near a crossing. |
| 04 | Panel-specific subject — inspect Field 6 | — | **Environment and props:** The post's page loads, then displays a neutral unavailable notice. No error code is legible. |
| 05 | Akira | Akira.png + akira_daily_outfit.md | **Environment and props:** He refreshes once. The same post remains unavailable. |
| 06 | Panel-specific subject — inspect Field 6 | — | **Environment and props:** Akira writes a rough list of locations and approximate posting times. Handwriting is illegible. |
| 07 | Akira | Akira.png + akira_daily_outfit.md | **Environment and props:** Akira searches for a second incident in a different neighborhood. |
| 08 | Panel-specific subject — inspect Field 6 | — | **Environment and props:** A second public post appears with a thumbnail of a damaged street fixture. The post is briefly visible. |
| 09 | Panel-specific subject — inspect Field 6 | — | **Environment and props:** The post disappears from the feed after refresh. Akira's thumb stops moving. |
| 10 | Akira | Akira.png + akira_daily_outfit.md | **Environment and props:** He looks from the phone to his notebook. |
| 11 | Akira | Akira.png + akira_daily_outfit.md | **Environment and props:** He opens a map view and compares several approximate locations. |
| 12 | Panel-specific subject — inspect Field 6 | — | **Environment and props:** Three approximate points and their times are marked in his notebook. The pattern is rough, not a precise route. |
| 13 | Panel-specific subject — inspect Field 6 | — | **Environment and props:** A generic public safety notice appears, describing recent road and utility disruptions as infrastructure failures. Text remains blurred. |
| 14 | Akira | Akira.png + akira_daily_outfit.md | **Environment and props:** Akira reads the notice and compares its listed district with his notebook. |
| 15 | Akira | Akira.png + akira_daily_outfit.md | **Environment and props:** He opens the comments below the notice. Most are ordinary complaints about road maintenance. |
| 16 | Panel-specific subject — inspect Field 6 | — | **Environment and props:** One comment thread is unavailable. Another remains but has no mention of the strange impact. |
| 17 | Akira | Akira.png + akira_daily_outfit.md | **Environment and props:** Akira lays the phone beside his notebook and draws a line between two approximate points. |
| 18 | Panel-specific subject — inspect Field 6 | — | **Environment and props:** He circles the wordless time marks, then adds a question mark beside the pattern. |
| 19 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment and props:** Amaya appears at the kitchen entrance, watching Akira without interrupting at first. |
| 20 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment and props:** He notices her reflection in the dark phone screen and looks up. |
| 21 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment and props:** Amaya steps into the room and sees the notebook and map. |
| 22 | Amaya | Amaya.png + amaya_daily_outfit.md | **Environment and props:** Her hand rests on the back of the empty chair. Her fingers are tense. |
| 23 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment and props:** Amaya looks directly at Akira's notes. |
| 24 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment and props:** Akira leans back, surprised by the seriousness in her voice. |
| 25 | Amaya | Amaya.png + amaya_daily_outfit.md | **Environment and props:** She looks away for a brief moment. |
| 26 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment and props:** Akira closes the notebook but keeps one hand on it. |
| 27 | Akira | Akira.png + akira_daily_outfit.md | **Environment and props:** He points to the rough location marks. |
| 28 | Amaya | Amaya.png + amaya_daily_outfit.md | **Environment and props:** Amaya looks at the notes, then at Akira. |
| 29 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment and props:** Akira gestures toward the phone. |
| 30 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment and props:** He turns his palm upward. There is no visible mark. |
| 31 | Amaya | Amaya.png + amaya_daily_outfit.md | **Environment and props:** Her eyes widen slightly, then settle. She is more frightened than surprised. |
| 32 | Amaya | Amaya.png + amaya_daily_outfit.md | **Environment and props:** Amaya sits opposite him, choosing her words carefully. |
| 33 | Akira | Akira.png + akira_daily_outfit.md | **Environment and props:** He absorbs the statement, searching her face for a fuller answer. |
| 34 | Amaya | Amaya.png + amaya_daily_outfit.md | **Environment and props:** She does not answer yes or no. |
| 35 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment and props:** Akira looks down at the notebook. Amaya keeps her gaze on him. |
| 36 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment and props:** Amaya leaves the kitchen. Akira remains seated, notebook closed beneath his hand. |
| 37 | Panel-specific subject — inspect Field 6 | — | **Environment and props:** The apartment block and nearby rooftops sit beneath an ordinary night sky. A clearly visible street tree stands beside the building, with its upper branc |
| 38 | Akira | Akira.png + akira_daily_outfit.md | **Environment and props:** Akira stands near the living-room window, looking at the street below. |
| 39 | Akira | Akira.png + akira_daily_outfit.md | **Environment and props:** Akira's faint reflection overlays the street below. |
| 40 | Akira | Akira.png + akira_daily_outfit.md | **Environment and props:** A brief distant bell-like sound seems to come from somewhere outside. The street looks unchanged. |
| 41 | Akira | Akira.png + akira_daily_outfit.md | **Environment and props:** Akira is in the living room; his gaze and question are directed down the hallway toward Amaya's room. |
| 42 | Panel-specific subject — inspect Field 6 | — | **Environment and props:** Amaya's bedroom door is fully closed in the hallway; no person is visible and no answer is given. |
| 43 | Panel-specific subject — inspect Field 6 | — | **Environment and props:** First view contains only skyline and ordinary Moon; the silhouette is not yet visible. He looks across the street toward the rooftops. At first, there is |
| 44 | Anonymous observer / silhouette — NO SHEET | NO SHEET — preserve anonymity | **Environment and props:** A tall humanlike silhouette stands on a distant rooftop, facing the Moon. Its features are unreadable. |
| 45 | Akira | Akira.png + akira_daily_outfit.md | **Environment and props:** His expression tightens as he realizes the silhouette is not a rooftop fixture. |
| 46 | Anonymous observer / silhouette — NO SHEET | NO SHEET — preserve anonymity | **Environment and props:** The silhouette remains facing the Moon. It does not turn toward Akira. |
| 47 | Akira | Akira.png + akira_daily_outfit.md | **Environment and props:** His fingers curl around the frame as he leans closer. |
| 48 | Anonymous observer / silhouette — NO SHEET | NO SHEET — preserve anonymity | **Environment and props:** The same street tree established in Panel 37 is in the window's sightline; one of its swaying branches partly obscures the distant rooftop silhouette. Th |
| 49 | Anonymous observer / silhouette — NO SHEET | NO SHEET — preserve anonymity | **Environment and props:** The silhouette is still there, motionless, facing the Moon. Do not show it vanishing. |
| 50 | Akira; Anonymous observer / silhouette — NO SHEET | Akira.png + akira_daily_outfit.md; NO SHEET — preserve anonymity | **Environment and props:** Akira stands in the darkened room by the window. The distant silhouette remains visible outside. Leave large negative space between them. |

### 007

Source: [chapter_007_the_broken_moon.md](../09_EPISODES/chapter_007_the_broken_moon.md)

| Panel | Visible identity / subject from Field 6 | Visual reference dependency | Field 9 environment / prop anchor (short index) |
|---:|---|---|---|
| 01 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment and props:** Keep the commercial lane, intersection, side street, rooftop, and lunar viewing axis spatially consistent. Early evening in a neighborhood commercial lan |
| 02 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment and props:** Keep the commercial lane, intersection, side street, rooftop, and lunar viewing axis spatially consistent. Amaya carries a small shopping bag. Akira walk |
| 03 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment and props:** Keep the commercial lane, intersection, side street, rooftop, and lunar viewing axis spatially consistent. Akira locks his phone and slips it into his po |
| 04 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment and props:** Keep the commercial lane, intersection, side street, rooftop, and lunar viewing axis spatially consistent. Amaya gives him a brief sideways look. Preserv |
| 05 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment and props:** Keep the commercial lane, intersection, side street, rooftop, and lunar viewing axis spatially consistent. They approach an intersection. Several pedestr |
| 06 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment and props:** Keep the commercial lane, intersection, side street, rooftop, and lunar viewing axis spatially consistent. One streetlight flickers once. Most pedestrian |
| 07 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment and props:** Keep the commercial lane, intersection, side street, rooftop, and lunar viewing axis spatially consistent. He looks up, remembering the earlier unexplain |
| 08 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment and props:** Keep the commercial lane, intersection, side street, rooftop, and lunar viewing axis spatially consistent. Amaya stops walking. Her expression changes be |
| 09 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment and props:** Keep the commercial lane, intersection, side street, rooftop, and lunar viewing axis spatially consistent. Amaya looks toward the open sky between buildi |
| 10 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment and props:** Keep the commercial lane, intersection, side street, rooftop, and lunar viewing axis spatially consistent. The Moon appears normal again when Akira shift |
| 11 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment and props:** Keep the commercial lane, intersection, side street, rooftop, and lunar viewing axis spatially consistent. Amaya keeps watching the sky, visibly tense. P |
| 12 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment and props:** Keep the commercial lane, intersection, side street, rooftop, and lunar viewing axis spatially consistent. A few pedestrians stop and point upward. Other |
| 13 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment and props:** Keep the commercial lane, intersection, side street, rooftop, and lunar viewing axis spatially consistent. A pedestrian records the sky. On the phone scr |
| 14 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment and props:** Keep the commercial lane, intersection, side street, rooftop, and lunar viewing axis spatially consistent. Another person's phone shows a faint line in a |
| 15 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment and props:** Keep the commercial lane, intersection, side street, rooftop, and lunar viewing axis spatially consistent. The real Moon is visible between rooftops. The |
| 16 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment and props:** Keep the commercial lane, intersection, side street, rooftop, and lunar viewing axis spatially consistent. Streetlights along one short stretch flicker i |
| 17 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment and props:** Keep the commercial lane, intersection, side street, rooftop, and lunar viewing axis spatially consistent. The shadow of a signpost points against the di |
| 18 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment and props:** Keep the commercial lane, intersection, side street, rooftop, and lunar viewing axis spatially consistent. A woman pauses mid-step, blinking as if she ha |
| 19 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment and props:** Keep the commercial lane, intersection, side street, rooftop, and lunar viewing axis spatially consistent. Akira looks from the streetlight to the shadow |
| 20 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment and props:** Keep the commercial lane, intersection, side street, rooftop, and lunar viewing axis spatially consistent. Amaya takes Akira's wrist, firmly but without  |
| 21 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment and props:** Keep the commercial lane, intersection, side street, rooftop, and lunar viewing axis spatially consistent. Amaya leads Akira down a side street away from |
| 22 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment and props:** Keep the commercial lane, intersection, side street, rooftop, and lunar viewing axis spatially consistent. Akira looks back over his shoulder. Pedestrian |
| 23 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment and props:** Keep the commercial lane, intersection, side street, rooftop, and lunar viewing axis spatially consistent. Ahead of them, the air above a small patch of  |
| 24 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment and props:** Keep the commercial lane, intersection, side street, rooftop, and lunar viewing axis spatially consistent. The folded patch looks like a narrow crease in |
| 25 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment and props:** Keep the commercial lane, intersection, side street, rooftop, and lunar viewing axis spatially consistent. Amaya's eyes widen. She recognizes the danger  |
| 26 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment and props:** Keep the commercial lane, intersection, side street, rooftop, and lunar viewing axis spatially consistent. Akira instinctively shifts one step toward the |
| 27 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment and props:** Keep the commercial lane, intersection, side street, rooftop, and lunar viewing axis spatially consistent. Their feet stop just outside the affected patc |
| 28 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment and props:** Keep the commercial lane, intersection, side street, rooftop, and lunar viewing axis spatially consistent. The folded patch contracts to a thin wavering  |
| 29 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment and props:** Keep the commercial lane, intersection, side street, rooftop, and lunar viewing axis spatially consistent. Akira stares at the empty space where the dist |
| 30 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment and props:** Keep the commercial lane, intersection, side street, rooftop, and lunar viewing axis spatially consistent. Amaya keeps one hand on his sleeve, checking t |
| 31 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment and props:** Keep the commercial lane, intersection, side street, rooftop, and lunar viewing axis spatially consistent. Above the rooftops, several pale incomplete sh |
| 32 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment and props:** Keep the commercial lane, intersection, side street, rooftop, and lunar viewing axis spatially consistent. Akira looks up. For one brief instant he can s |
| 33 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment and props:** Keep the commercial lane, intersection, side street, rooftop, and lunar viewing axis spatially consistent. He tries to describe what he saw, but cannot r |
| 34 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment and props:** Keep the commercial lane, intersection, side street, rooftop, and lunar viewing axis spatially consistent. Amaya looks toward the Moon, her expression sh |
| 35 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment and props:** Keep the commercial lane, intersection, side street, rooftop, and lunar viewing axis spatially consistent. Amaya reaches beneath her collar and brings th |
| 36 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment and props:** Keep the commercial lane, intersection, side street, rooftop, and lunar viewing axis spatially consistent. The engraved symbol is static. It catches ordi |
| 37 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment and props:** Keep the commercial lane, intersection, side street, rooftop, and lunar viewing axis spatially consistent. Amaya closes her fingers around the pendant an |
| 38 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment and props:** Keep the commercial lane, intersection, side street, rooftop, and lunar viewing axis spatially consistent. Akira notices the pendant but cannot hear what |
| 39 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment and props:** Keep the commercial lane, intersection, side street, rooftop, and lunar viewing axis spatially consistent. Amaya closes the pendant inside her hand and l |
| 40 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment and props:** Keep the commercial lane, intersection, side street, rooftop, and lunar viewing axis spatially consistent. Akira and Amaya stand at the mouth of the side |
| 41 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment and props:** Keep the commercial lane, intersection, side street, rooftop, and lunar viewing axis spatially consistent. Far above them, an unidentified figure watches |
| 42 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment and props:** Keep the commercial lane, intersection, side street, rooftop, and lunar viewing axis spatially consistent. The observer lowers its head slightly, as if r |
| 43 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment and props:** Keep the commercial lane, intersection, side street, rooftop, and lunar viewing axis spatially consistent. The dark seam appears again across the Moon. I |
| 44 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment and props:** Keep the commercial lane, intersection, side street, rooftop, and lunar viewing axis spatially consistent. Akira raises his phone and records. The screen |
| 45 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment and props:** Keep the commercial lane, intersection, side street, rooftop, and lunar viewing axis spatially consistent. The seam changes orientation as the viewpoint  |
| 46 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment and props:** Keep the commercial lane, intersection, side street, rooftop, and lunar viewing axis spatially consistent. Amaya watches the seam with the pendant held c |
| 47 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment and props:** Keep the commercial lane, intersection, side street, rooftop, and lunar viewing axis spatially consistent. Akira looks from Amaya to the sky. He understa |
| 48 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment and props:** Keep the commercial lane, intersection, side street, rooftop, and lunar viewing axis spatially consistent. Amaya does not answer. Her grip on the pendant |
| 49 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment and props:** Keep the commercial lane, intersection, side street, rooftop, and lunar viewing axis spatially consistent. For one brief angle, the fracture-like seam an |
| 50 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment and props:** Keep the commercial lane, intersection, side street, rooftop, and lunar viewing axis spatially consistent. Akira and Amaya stand beneath the city skyline |

### 008

Source: [chapter_008_someone_is_watching.md](../09_EPISODES/chapter_008_someone_is_watching.md)

| Panel | Visible identity / subject from Field 6 | Visual reference dependency | Field 9 environment / prop anchor (short index) |
|---:|---|---|---|
| 01 | Akira | Akira.png + akira_daily_outfit.md | **Environment and props:** Kitchen table, chair, open notebook and pencil only. No pendant or extra fixture. |
| 02 | Akira | Akira.png + akira_daily_outfit.md | **Environment and props:** Same notebook and pencil; exactly three sketches, no other props. |
| 03 | Akira | Akira.png + akira_daily_outfit.md | **Environment and props:** Same notebook and pencil; three circled sketches and one question mark only. |
| 04 | Akira | Akira.png + akira_daily_outfit.md | **Environment and props:** Notebook stays open on kitchen table; chair and kitchen only. |
| 05 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment and props:** Folded laundry and notebook on kitchen table only; no pendant visible. |
| 06 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment and props:** Notebook, kitchen table, folded laundry only. |
| 07 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment and props:** Folded laundry, hallway wall and kitchen doorway only; no pendant or storage object. |
| 08 | Akira | Akira.png + akira_daily_outfit.md | **Environment and props:** Akira's writing desk, ordinary drawer and notebook only. Moonveil Pendant, jewelry box and pendant-storage drawer are absent. |
| 09 | Generic incidental people — NO SHEET | NO SHEET — generic extras | **Environment and props:** School gate, exterior wall, sidewalk, curb and background student bags only; no readable signage or logos. |
| 10 | Akira; Anonymous observer / silhouette — NO SHEET | Akira.png + akira_daily_outfit.md; NO SHEET — preserve anonymity | **Environment and props:** School gate, sidewalk, roadway, far-side storefront and Akira's school bag only; no phone or notebook. |
| 11 | Akira; Anonymous observer / silhouette — NO SHEET | Akira.png + akira_daily_outfit.md; NO SHEET — preserve anonymity | **Environment and props:** Storefronts, far sidewalk and a few generic pedestrians; no device, alley or new prop. |
| 12 | Akira | Akira.png + akira_daily_outfit.md | **Environment and props:** Sidewalk edge, soft indistinct pedestrian shapes and school bag only. |
| 13 | Akira; Anonymous observer / silhouette — NO SHEET | Akira.png + akira_daily_outfit.md; NO SHEET — preserve anonymity | **Environment and props:** Two sidewalks, road, storefronts, small amount of traffic and generic pedestrians; no extra story prop. |
| 14 | Akira; Anonymous observer / silhouette — NO SHEET | Akira.png + akira_daily_outfit.md; NO SHEET — preserve anonymity | **Environment and props:** Single storefront glass, subtle tint and ordinary reflections; no second pane or additional prop. |
| 15 | Akira; Anonymous observer / silhouette — NO SHEET | Akira.png + akira_daily_outfit.md; NO SHEET — preserve anonymity | **Environment and props:** Same glass pane, sidewalk light and storefront background; no phone, pendant or notebook. |
| 16 | Akira; Anonymous observer / silhouette — NO SHEET | Akira.png + akira_daily_outfit.md; NO SHEET — preserve anonymity | **Environment and props:** Glass-and-metal bus shelter, curb, far sidewalk, roadway and storefront continuation; no readable timetable. |
| 17 | Akira; Anonymous observer / silhouette — NO SHEET | Akira.png + akira_daily_outfit.md; NO SHEET — preserve anonymity | **Environment and props:** One glass pane and its metal divisions; no timetable, poster or other object. |
| 18 | Akira; Anonymous observer / silhouette — NO SHEET | Akira.png + akira_daily_outfit.md; NO SHEET — preserve anonymity | **Environment and props:** Bus shelter, curb, crosswalk markings, pedestrian signal and side-street entrance; no route overlay or hidden gate. |
| 19 | Akira; Anonymous observer / silhouette — NO SHEET; Generic incidental people — NO SHEET | Akira.png + akira_daily_outfit.md; NO SHEET — preserve anonymity; NO SHEET — generic extras | **Environment and props:** Crosswalk, curb, signal and generic pedestrian group; no other story prop. |
| 20 | Akira; Anonymous observer / silhouette — NO SHEET | Akira.png + akira_daily_outfit.md; NO SHEET — preserve anonymity | **Environment and props:** Parked vehicle, side window, curb and adjoining street; no driver or visible open door. |
| 21 | Akira | Akira.png + akira_daily_outfit.md | **Environment and props:** Soft out-of-focus urban lights only; no new clue or prop. |
| 22 | Anonymous observer / silhouette — NO SHEET | NO SHEET — preserve anonymity | **Environment and props:** Street pavement, storefront edge, wall and alley mouth only; no gate, device, weapon or faction marker. |
| 23 | Akira | Akira.png + akira_daily_outfit.md | **Environment and props:** Ordinary storefront corner, pavement, alley opening and side-street junction only. No new fixture, weapon or device. |
| 24 | Akira; Anonymous observer / silhouette — NO SHEET | Akira.png + akira_daily_outfit.md; NO SHEET — preserve anonymity | **Environment and props:** Alley mouth, pavement, plain walls and depth of passage. No portal or open threshold. |
| 25 | Akira | Akira.png + akira_daily_outfit.md | **Environment and props:** School-bag strap and attached bag edge only; no phone, notebook or pendant. |
| 26 | Akira | Akira.png + akira_daily_outfit.md | **Environment and props:** Narrow masonry alley, fixed pipe runs, one utility cabinet near far end, continuous terminal wall with closed metal service gate. One entrance only; no s |
| 27 | Akira | Akira.png + akira_daily_outfit.md | **Environment and props:** Same continuous walls, fixed pipes, utility cabinet and closed service gate. No new object or side exit. |
| 28 | Akira; Anonymous observer / silhouette — NO SHEET | Akira.png + akira_daily_outfit.md; NO SHEET — preserve anonymity | **Environment and props:** Same fixed pipe runs, cabinet, continuous wall and closed gate from P26. Cabinet is an obstacle, not a doorway. |
| 29 | Akira; Anonymous observer / silhouette — NO SHEET; No featured character | Akira.png + akira_daily_outfit.md; NO SHEET — preserve anonymity | **Environment and props:** Same fixed alley, pipework, cabinet, continuous far wall and shut gate; no new prop. |
| 30 | Akira; Anonymous observer / silhouette — NO SHEET; No featured character | Akira.png + akira_daily_outfit.md; NO SHEET — preserve anonymity | **Environment and props:** Same utility cabinet, locked gate, pipe runs and uninterrupted masonry wall. No open door, gap or altered fixture. |
| 31 | Akira | Akira.png + akira_daily_outfit.md | **Environment and props:** Same cabinet, pipework, continuous masonry and closed gate. No side passage or moved fixture. |
| 32 | Akira | Akira.png + akira_daily_outfit.md | **Environment and props:** Same continuous masonry, service gate, intact lock, utility cabinet and fixed pipes; no side door or roof access. |
| 33 | No featured character | — | **Environment and props:** Same closed gate/lock as P32; ordinary metal wear, intact latch, continuous masonry; no new mechanism. |
| 34 | Akira | Akira.png + akira_daily_outfit.md | **Environment and props:** Same gate, continuous wall and alley depth; no newly revealed object or exit. |
| 35 | Akira | Akira.png + akira_daily_outfit.md | **Environment and props:** Same unchanged walls, pipes, cabinet, gate and single entrance; no cold source visible. |
| 36 | Akira | Akira.png + akira_daily_outfit.md | **Environment and props:** School-bag strap and sleeve only; no new object; bag remains on same shoulder. |
| 37 | Akira | Akira.png + akira_daily_outfit.md | **Environment and props:** Same wall, pipes, cabinet, locked gate and single entrance; corridor entirely vacant. |
| 38 | Akira | Akira.png + akira_daily_outfit.md | **Environment and props:** Same alley blurred in background; no new object or person. |
| 39 | Akira | Akira.png + akira_daily_outfit.md | **Environment and props:** Same alley walls and fixtures; no second figure, shadow or reflection. |
| 40 | Akira; No featured character | Akira.png + akira_daily_outfit.md | **Environment and props:** All fixtures exactly as established: locked gate, cabinet, pipes, continuous wall and one entrance. |
| 41 | Akira | Akira.png + akira_daily_outfit.md | **Environment and props:** Blurred pipe/wall geometry from same alley; no new clue, injury or item. |
| 42 | Akira; Anonymous observer / silhouette — NO SHEET | Akira.png + akira_daily_outfit.md; NO SHEET — preserve anonymity | **Environment and props:** Same single alley entrance, ordinary street frontage and sidewalk; no second figure or extra exit. |
| 43 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment and props:** Apartment entrance, living-room threshold and only the minimum visible furnishings needed to establish the space. Notebook remains in Akira's hallway des |
| 44 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment and props:** Same living-room threshold and floor area; school bag now rests beside Akira and stays there through P48. Notebook remains stored away and unseen. |
| 45 | Akira | Akira.png + akira_daily_outfit.md | **Environment and props:** Softly blurred apartment interior only; bag remains off-frame on the floor, notebook stays in its drawer. |
| 46 | Amaya | Amaya.png + amaya_daily_outfit.md | **Environment and props:** Softly blurred living-room interior only. No pendant, crescent mark or lore object is shown. |
| 47 | Akira; Amaya | Akira.png + akira_daily_outfit.md; Amaya.png + amaya_daily_outfit.md | **Environment and props:** Same living-room background and bag location; no notebook, pendant or additional prop. |
| 48 | Akira | Akira.png + akira_daily_outfit.md | **Environment and props:** Soft living-room background; school bag remains on floor beside him but is outside crop; notebook remains stored in hallway desk drawer. |
| 49 | Anonymous observer / silhouette — NO SHEET | NO SHEET — preserve anonymity | **Environment and props:** Ordinary apartment façade, night sky and street frontage. Do not show people at street level, readable address, signage or a distinct apartment number. |
| 50 | Anonymous observer / silhouette — NO SHEET | NO SHEET — preserve anonymity | **Environment and props:** Deep unlocated darkness with no props, architecture, insignia or spatial clue. |

## 7. Batch 01 closeout and next batch

**Batch 01 result:** PASS WITH CARRY-FORWARD CONTROLS. All 407 active panel IDs and 407 matching visual locks are accounted for, with Field 6 and Field 9 present in every lock. The exact chapter-by-chapter and panel-by-panel subject dependency is indexed above.

**Carry-forward items:**
1. Reconcile Chapter 004's “no visitor sheet” panel-lock instruction against the indexed Alaric Voss sheet before any future visual generation for P24–P35.
2. Keep all unidentified watcher/observer appearances sheetless; never infer that any are the same person or use Veil's sheet.
3. Inspect and identify the two `Enviorment/` PNG files before assigning them to locations.
4. Keep Moonveil Pendant and ordinary props text-locked until verified dedicated prop references exist.
5. Continue exact panel-level mapping with Chapters 009–016.

