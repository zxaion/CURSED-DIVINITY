# SEVEN SAGA — AI CONTINUATION AND PRODUCTION GUIDE

**Status:** Active production guidance  
**Applies to:** Main-series chapters, character continuity and visual-production scripts  
**Repository:** `zxaion/SEVEN-SAGA`

## 1. Main-series chapter limits
- The main series contains exactly 700 chapters across seven sagas.
- Every main chapter must contain **at least 50 narrative panels**; the current operating range is 50–70. Exact counts must vary between chapters and be chosen for pacing. This creator instruction supersedes older 45-panel minimum wording.
- Side stories, bonus chapters, spin-offs and film companion stories use separate directories and identifiers and do not count toward the 700 chapters.
- A chapter's production notes, end-state summaries and handoff sections are not narrative panels.

## 2. Authoritative panel format
Use one source panel block per narrative panel in sequential order. Preserve the exact story beat, dialogue, narration, SFX, character knowledge and canon in this source sequence. Then provide exactly one matching **16-field visual execution lock** for every narrative panel, using the same panel ID. Do not create a second story sequence or competing visual-lock version.

The mandatory 16 fields are defined in `11_VISUAL_BIBLE/panel_visual_execution_standard.md`:
1. Panel ID / story beat / purpose.
2. Scroll function / format / aspect ratio.
3. Location / time / weather.
4. POV / camera / shot size / height / angle / lens feel / axis / screen direction.
5. Composition / blocking / foreground-midground-background / screen positions / gaze / negative space / safe crop.
6. Character identity / face / age range / hair / eyes / proportions / outfit / accessories / footwear / exact approved reference paths.
7. Pose / action / torso / head / shoulders / limbs / hands / fingers / contact / weight / single captured instant.
8. Expression / performance / brows / eyelids / pupils / gaze / mouth / jaw / subtext.
9. Environment / props / materials / positions / continuity anchors.
10. Lighting / palette / key-fill-rim / temperature / contrast.
11. Motion / effects / particles / weather / power effects or NONE.
12. Exact dialogue / narration / SFX / speaker / off-panel source / balloon order; lettering is added separately.
13. Self-contained image-generation prompt.
14. Negative prompt / prohibitions.
15. Continuity handoff from previous and next panel.
16. QC acceptance criteria.

Every field must be panel-specific. Use NONE or TEXT-LOCK ONLY — REFERENCE NOT YET AVAILABLE where appropriate; never invent a reference filename or identity.

## 3. Approved character visual references
- Character sheets are stored in `11_VISUAL_BIBLE/CHARACTER_SHEETS/BATCH_01/` through `BATCH_08/`, with Batch 09 in `New character/` and Veil in its dedicated `Character sheet/` location. Use the matching publisher-approved sheet as the primary identity reference; do not invent alternate faces, proportions, costumes or accessories. Keep film-only sheets separate.
- Akira's current owner-approved daily outfit is authoritative: predominantly black zip-front hooded jacket, one narrow light stripe on the upper back only, plain white crew-neck T-shirt, loose black cargo joggers with side cargo pockets and narrow blue hanging straps, and black-white-blue high-top sneakers. No broad white jacket panels, no blue sleeve patch and no low-top shoes.
- Amaya's eye color is **violet**. Do not describe her eyes as lavender or purple. Her established hair remains silver-lavender; this hair color must not be confused with eye color.
- Amaya's default outfit remains the approved cool lavender-purple knitted cardigan, black turtleneck, black pleated skirt, dark tights, understated black shoes and dark-violet star earrings.

## 4. Character and continuity constraints
- Akira's shoulder/adjacent-side injury remains unresolved until a later script explicitly establishes medical clearance. Do not diagnose it, invent a recovery date or put him into physical training without written in-story clearance.
- Akira's power progression must follow the approved roadmap and character-state ledger. Do not repeat NULL SIGHT or introduce NULL TRACE, SOLARIUS, TSUKUYOMI or other abilities ahead of their approved milestones.
- Amaya must retain an independent parallel arc while missing. Aim for a meaningful decision or consequence every 6–8 chapters. Detail-only or non-identifying scenes may show agency, but do not reveal her location, captor identity, route, destination or the recipient of her earlier message unless the creator explicitly approves it.
- Chapter 043's transfer HOLD is distinct from the earlier Amaya review-delay and consent decisions. Do not collapse these into one event.
- Veil is creator-reserved. Do not invent identity, origin, faction, motive, ability details or extra appearances. Follow `04_CHARACTERS/veil_mystery_payoff_blueprint.md` exactly.
- Supporting characters need independent motives and choices. Do not turn every character into Akira's mentor, admirer, rival or exposition source.

## 5. Dialogue, exposition and pacing
- Give each character a distinct speaking pattern. Avoid repeating formula phrases such as “Correct,” “Understood,” “Keep recording,” or “That is an observation” as default responses.
- Explain a system term once per chapter unless a later scene adds a genuinely new implication. Prefer a visual demonstration, consequence or character decision over a second explanation.
- Avoid repetitive injury reminders. Establish the injury once per scene, then let the action proceed without restating the same guarded posture in every panel.
- Vary chapter endings. Not every chapter needs a cliffhanger, fight, new power or mystery reveal.
- Stakes may be social, procedural, emotional, ethical or practical; they do not need to be combat escalation.

## 6. Current repair baseline
- The Chapter 001–050 structural repair is complete and has been verified against this guide. All 50 scripts are sequential and within the 45–70 panel range.
- Chapter 037's current focus is academy social life and candidate motivations, not another evidence-report lesson.
- Chapter 050 ends with the repeated return-point observation only. The discovery of the mark → buried signal → corridor-distortion sequence belongs to Chapter 052.
- Main chapter scripts remain authoritative over derivative production notes. Character sheets govern visual identity; panel prompts must not override them.
- Artwork generation, lettering, visual QC and publisher approval are separate gates and must never be described as completed unless actually reviewed and approved.


## 7. Verification result — 2026-12-25
- The Chapter 001–050 repair pass is structurally complete. All 50 scripts have sequential panel numbering, no active duplicate panel sequence, and 45–70 panels inclusive.
- Required Camera and Image prompt fields were checked in the repaired scripts. Chapter 050 is 48 panels and defers the signal-sequence discovery to Chapter 052.
- Amaya's eye color is violet throughout the audited chapter range. The approved Akira outfit and Amaya outfit remain governed by their dedicated character/outfit files.
- Do not reopen repaired content without a specific continuity reason. Artwork, lettering, visual QC and publisher approval remain separate.


## 8. Current visual-production authority — 2026-12-29
- Illustration language is Japanese manga: expressive manga character acting, visual comedy where tone supports it, variable-weight linework, and polished full-color manga/anime backgrounds. Webtoon governs only vertical panel layout, scroll flow, panel heights, gutters and mobile-first pacing.
- The 16-field panel standard supersedes older six-field guidance. Older six-field notes are historical source metadata, not the current production specification.
- Panel-level asset dependency maps cover Chapters 001–084 (4,274 unique panel rows) in six range files linked from `11_VISUAL_BIBLE/ASSET_DEPENDENCY_MAP.md`.
- Each map row records exact chapter source, panel ID, character references labelled VISUAL or SPEAKER/MENTION — VISIBILITY CHECK, location cue and visible/environment cue. Speaker-only references are candidates, not confirmed image attachments. The mapping is text-derived; it does not certify every image binary or create environment sheets that are not present.
- Use `11_VISUAL_BIBLE/ASSET_CATALOG_AND_VERIFICATION_QUEUE.md` for non-character visual references, pendant-candidate status and remaining technical checks.
- Do not attach Veil to any panel in Chapters 001–084. Follow the creator-reserved appearance schedule and mystery blueprint.
- Keep Kengo Nishimura and Shunpei Kanda distinct until the Chapter 081 identity conflict is reconciled. Do not attach Kengo's sheet to Shunpei Kanda.
- Next paired visual rebuild after the dependency map: Chapters 030–031. Preserve current source narrative and create/verify one complete 16-field lock per panel.

## 9. Saga III current checkpoint — Chapters 101–110 (2027-01-01)

- Chapters 101–110 are written CANON and have matching 16-field visual locks. They continue the Lost Kingdom expedition in the Human Realm; no realm crossing is established.
- Akira remains medically restricted after Chapter 085. Chapter 110's incomplete Solar Armor event is involuntary, limited, costly and not a clearance to train or fight.
- Amaya's Chapter 106 action advances her independent thread without revealing location, captor, route, destination, recipient or another speaker.
- The Northern Expedition mysteries (missing shadows, wall projection, missing team, survey map and guardian beast) remain separate until direct evidence links them.
- Next writing batch begins at Chapter 111. Re-read Chapters 108–110 and the updated state/route/mystery ledgers before drafting the next ten chapters.

## 10. Saga III current checkpoint — Chapters 111–120 (2027-01-01)

- Chapters 111–120 are written CANON with 45 narrative panels each and matching 16-field visual locks.
- Akira remains medically restricted. Chapter 111 records the immediate cost of the Chapter 110 Solar Armor manifestation; no further output occurs.
- Kaito Fujimori debuts in Chapter 112 with partial information and a missing folio; his source and faction remain unknown.
- The lower drainage ruins remain in the Human Realm and outside the outer guardian boundary. No realm crossing occurs.
- Amaya's Chapter 113 intercut advances her private drawing investigation without revealing protected information.
- The script family, seven recesses, Genesis Scripture fragment, ancient demonic presence, soul experiment records, claimant and keeper remnant remain distinct, partially understood evidence threads.
- Chapter 120 ends with a custodial bargain and an unopened-to-the-reader wall of names. The names and the keeper's identity remain unknown.
- Before Chapter 121, read Chapters 117–120 and the updated character-state, chronology, continuity, route, custody and mystery ledgers.


## 11. Saga III current checkpoint — Chapters 121–130 (2027-01-01)
- Chapters 121–130 are written CANON with 45 narrative panels each and matching 16-field visual locks.
- The Soul Archive, NULL GENESIS label, pre-calendar chronology, competing Origin summaries and king-memory imprint are incomplete records; none provides a full cosmological explanation or activates Akira's power.
- Mio Tachibana debuts in Chapter 125. Borrowed Perspective is a temporary visual-perception distortion only, with line-of-sight, brief duration, blurred-vision cost and physical cross-check counterplay. It does not alter memory or free will.
- Zorielle begins observing the group off-panel; do not add identity, location, faction, motive or visual details.
- The seal is failing and intermittent Abyssal energy leaks from the deeper chamber. The keeper remnant is distinct from the ancient demonic presence.
- Kaito's withheld copied disposition fragment is exposed in Chapter 130; the named person remains unidentified and Kaito's wider allegiance remains unknown.
- Akira's Chapter 085 injuries and medical restrictions persist; no repeat Solar Armor, NULL GENESIS awakening, TSUKUYOMI awakening or realm crossing.
- Next writing batch: Chapters 131–140. Preserve the broken trust after Chapter 130 and follow the roadmap's Black Seraphim hunt/Varkesh escalation without forcing Akira into combat before clearance.


## Saga IV checkpoint — Chapters 211–220 (2027-01-01)
- Chapters 211–220 are written CANON scripts with 45 narrative panels each; the batch audit is REVISI RINGAN before visual production.
- Chapter 213's Amaya-associated cadence is network evidence only, not a personal locator; no date, station or destination is known.
- Chapter 216 advances Amaya's independent thread through her refusal to provide Astaroth a corrected interval; keep her scene location-opaque.
- Chapter 217's threshold rejection of Akira has no diagnosed cause. Chapter 218's temporary anchor admits him under one specific, recorded future repair service at the lower shelf marker.
- Chapters 219–220 establish an inhabited boundary shelf with multi-generation maintenance; the party remains outside the inner settlement and has no escort or safe return route.
- Akira remains medically restricted; no power activation, training or combat clearance. Reina, Miko and the sealed lunar case remain in the Human Realm.
- Pre-existing conflict: the Saga IV roadmap's Chapter 207 SOLARIUS-assisted marker beat conflicts with the active Chapter 207 script, which records no output. Do not alter Chapter 207 without publisher direction.
- Next writing batch: Chapters 221–230, Arc B — The Quiet Country. Preserve the community's independence and internal disagreements; introduce Reina Kurose as a separate character in Chapter 229 only, following the roadmap and character dossier.


## Saga V checkpoint — Chapters 301–310 (2027-01-02)
- CH301–310 are scene-level English-master scripts with varied sequential panel counts 56, 53, 59, 51, 57, 54, 52, 58, 55 and 60 (555 total; every chapter 50–70).
- The Cinder case is in restricted custody. Three entries are independently matched; one altered page and missing custody signature prevent full chain-of-custody authentication. Missing ledger line, removed route leaf and unidentified witness remain separate gaps.
- CH302's Human Realm municipal utility annex marker responds but opens no threshold. The annex remains sealed and the maintenance log is pending.
- CH304 confirms one local route seal renewal without a required witness chain; operator and cause remain unknown.
- CH305 public messaging blames Abyss inhabitants collectively, but is unverified. Amaya's independent action occurs eight chapters after CH297 and remains location-opaque.
- CH306–308 protect an unnamed municipal worker's private account; no name, home/workplace or original carbon copy is disclosed. Public-safe summary is limited to registered-custodian review.
- CH309–310 distinguish local oversight failure, brokerable procedural reuse and observed Black Seraphim retrieval. Do not combine them into one conspiracy or assign faction-wide guilt.
- Akira's reflected-perception limitation and medical restrictions persist. Kael's gauntlet remains drained; portable frame and flexed brace remain in the Abyss. The prior route is spent.
- The sealed lunar case remains closed. No Veil identity or personal clue, statue event, Stone activation, new power or transformation is introduced.
- Next batch CH311–320 begins with the Sixfold Notice. Preserve six distinct realm interests, bounded testimony and the Human Realm cost. Amaya's next independent beat is due by CH313 at the latest.

## 12. Saga V current checkpoint — Chapters 311–320 (2027-01-02)
- CH311–320 are written English-master scene scripts with verified varied sequential counts: 50, 52, 54, 51, 55, 53, 55, 55, 55 and 55.
- Sixfold Notice delivered; six realm offices retain distinct interests. CH320 assembly recesses without emergency authority or coalition vote. Arc B begins CH321.
- CH313 advances Amaya's location-opaque independent thread eight chapters after CH305. No location, captor, route, destination, recipient or new Lunar Authority technique is revealed.
- CH313's maintenance account remains voluntary, narrow, sealed and identity-protected. CH314 does not prove a crossing. CH315–316 evacuate affected Human Realm residents without confirming supernatural causation.
- CH317–318 restore the refusal context omitted from a Compulsory Oaths excerpt while retaining the record of coercive binding. Source/editor and affected identities remain unknown.
- Before CH321–330, preserve the six realm interests, introduce Renji Takamura as an independent order-first ideological rival (not a delegate or presumed Astaroth loyalist), and advance Amaya again by CH321–329.
