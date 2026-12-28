# PANEL VISUAL EXECUTION STANDARD — SEVEN SAGA

**Status:** Active production standard  
**Applies to:** All 700 main-series chapters, film-adaptation scripts, and approved supplementary comic scripts.  
**Master lettering language:** English. Indonesian localization is a separate edition.

## A. Required reference package per panel
Before image generation, list the exact visual references to attach:
- Character identity sheet for every visible recurring character.
- Outfit sheet or canonical outfit specification for each visible character.
- Environment/location reference for recurring locations.
- Prop reference for story-critical objects.
- Style reference: the owner-approved comic-wide anime-film visual references.
Never invent a reference filename. If no approved reference exists, state **TEXT-LOCK ONLY — REFERENCE NOT YET AVAILABLE**.

## B. Mandatory panel specification
Every narrative panel must contain all fields below. Use **NONE** explicitly where a field does not apply.

1. **Panel ID and story beat:** number, title, single visual beat, narrative purpose.
2. **Scroll function and format:** panel height (short / standard / tall / full-bleed), approximate aspect ratio, preceding/following rhythm.
3. **Location and time:** exact established room/area, interior/exterior, time of day, weather if relevant.
4. **POV and camera:** objective / named character POV / over-shoulder; shot size; camera height; angle; lens feel; camera axis and screen direction.
5. **Composition and blocking:** foreground/midground/background; character screen positions; headroom; negative space; safe crop; gaze direction; spatial relationships.
6. **Character identity and appearance:** exact canonical face, age range only when visually relevant, hair, eyes, proportions, outfit layers, accessories, footwear, and reference IDs/files.
7. **Pose and action:** torso orientation, head angle, shoulder/hip balance, limb placement, hand used, finger placement, contact point, weight distribution, and the single instant captured. No ambiguous multi-action.
8. **Expression and performance:** brows, eyelids, pupils/gaze, mouth, jaw, emotional intensity, and subtext. Avoid generic labels without facial mechanics.
9. **Environment and props:** architecture, furniture, object placement, material, condition, continuity anchor, and what must not change.
10. **Lighting and palette:** key/fill/rim direction, softness, color temperature, contrast, ambient light, and continuity from adjacent panels.
11. **Motion and effects:** motion direction, motion blur only when justified, particles/weather, power effects or **NONE**. Do not add effects for decoration.
12. **Dialogue / narration / SFX:** exact English wording, speaker, balloon order, off-panel source, SFX, ambience, and whether text is added in lettering. Do not render text inside the image.
13. **Image-generation prompt:** one self-contained prompt that restates the critical identity, pose, composition, setting, lighting, and story beat; include the style lock and no-text instruction.
14. **Negative prompt / prohibitions:** identity drift, outfit drift, extra props, unapproved symbols, incorrect hands, text artifacts, unwanted effects, and any chapter-specific prohibition.
15. **Continuity handoff:** match prior panel's screen direction, prop hand, object position, costume, time, injury, and character knowledge; specify exactly what changes after this panel.
16. **QC acceptance criteria:** 3–6 observable checks that can be passed or failed.

## C. Character continuity lock
- Attach actual approved character sheets to every generation containing those characters. Text is not a substitute.
- Face shape, hair silhouette, eye color, body proportions, and age presentation remain stable.
- State every outfit component when a character is visible; do not rely on “same outfit” alone for generation prompts.
- Specify left/right hand whenever hands interact with props. Avoid hidden hand swaps between adjacent panels.
- Keep expressions subtle and readable; do not make every panel a dramatic reaction shot.

## D. Camera and spatial continuity
- Establish the master axis for each conversation, room, street, and action sequence.
- Record screen-left / screen-right positions and preserve them until a deliberate axis change is described.
- State whether the camera is objective, POV, reverse angle, or over-shoulder.
- Use matching camera height and background landmarks for shot/reverse-shot pairs.
- Every panel captures one instant. Do not combine sequential actions in one image prompt.
- Do not use vague instructions such as “cinematic angle” without specifying the actual view.

## E. Lettering and image separation
- Generated art contains no dialogue, captions, SFX lettering, signs, logos, UI words, watermarks, or speech balloons.
- Put exact dialogue, narration, and SFX in the script fields for later lettering.
- Reserve balloon-safe space and specify reading order. Keep faces, hands, and key props clear of balloon zones.
- Background signs and device screens must be unreadable unless a script explicitly requires verified text.

## F. Generation workflow and QC
1. Generate one panel at a time using the attached references.
2. Approve composition, anatomy, identity, costume, and prop placement in lineart.
3. Produce the color pass from the accepted lineart; do not alter camera, crop, pose, expression, geometry, or prop positions.
4. Review adjacent panels together for identity, screen direction, hand continuity, and location geometry.
5. Reject and regenerate any panel with identity drift, extra/missing fingers, unapproved design details, contradictory lighting, or accidental story reveals.
6. Only publisher-approved artwork can be marked final. A detailed prompt is not proof of generated or approved artwork.

## G. Chapter completion gate
A chapter is not considered visually production-ready until every panel has the complete fields above, every required reference is mapped, all dialogue/SFX is proofread, and panel-to-panel continuity has passed review.


## H. Governing visual language — Japanese manga with Webtoon paneling (owner instruction, 2026-12-27)

This section supersedes any earlier wording that makes Korean manhwa the governing art style. The comic's visual identity is Japanese manga; only the panel layout and reading flow are Webtoon vertical.

- Character drawing and acting: Japanese manga visual grammar, expressive and individually designed faces, deliberate eye/brow/mouth acting, confident variable-weight ink lines, stylized hair and readable silhouettes. Do not render characters with blank, repeated or uniformly restrained expressions.
- Expression range: use subtle acting when appropriate, but allow full manga range when motivated—deadpan reaction, comedic squash/stretch, chibi reaction cutaway, sweat-drop, anger mark, shock face, speedlines, impact accents and visual gags. These are tools, not mandatory decorations; never undercut serious or traumatic beats.
- Visual comedy: use timing, contrast, reaction framing, simplified reaction inserts and background response where the script supports it. Do not make every panel serious or every panel comedic.
- Paneling: vertical Webtoon scroll only. Vary panel height, width, gutters, negative space, close-up inserts, stacked reactions, silent pauses and full-bleed reveals. Avoid repetitive grids, identical shot sizes and flat sequences.
- Color/rendering: full-color manga illustration with polished anime-film backgrounds, painterly environments, intentional palette and cinematic light. Keep the approved scenic references as environment/color guidance, not as a reason to use manhwa character shorthand.
- Consistency: character sheets govern identity/outfit; script governs action and tone; this standard governs manga drawing language and Webtoon scroll composition. No text/balloons/SFX embedded in generated art.
- Prompt wording: explicitly say “Japanese manga visual language; vertical Webtoon scroll paneling.” Do not use “Korean manhwa composition” as a style anchor.

## I. Selective background rendering — publisher instruction (2026-12-29)

Background detail is a narrative and continuity tool, not a mandatory fill requirement. Do not render a fully detailed background in every panel. Choose the lowest background-detail level that preserves spatial clarity, story information, mood, and continuity.

### I.1 Background levels
Assign one explicit level to each panel:

- **BG-3 — Detailed environment:** use for first appearance of a location, establishing/wide shots, scene transitions requiring orientation, environment-led storytelling, spatially complex action, or a location whose architecture/objects carry plot information. Define a reusable master layout and stable landmarks.
- **BG-2 — Simplified environment:** use for ordinary dialogue, medium shots, recurring views within an already established location, and character interaction where a few landmarks are enough. Reuse the same room geometry, window/door positions, furniture, light direction, and palette. Do not invent a new room arrangement for each camera angle.
- **BG-1 — Minimal cue:** use for close-ups, reaction shots, hand/object inserts, short dialogue beats, and panels where setting is already understood. Use only a cropped architectural cue, soft blur, restrained gradient, vignette, sparse tone, or one relevant silhouette.
- **BG-0 — No literal environment:** use when the emotional beat, expression, pause, gag, symbolic emphasis, or isolated action benefits from removing location detail. White/colored negative space, screentone, speedlines, radial lines, impact shapes, or other manga graphic devices may replace the environment when motivated. BG-0 must not make the reader lose essential spatial or action information.

### I.2 Selection rules
1. Start each new scene/location with enough environmental information to orient the reader; this is usually BG-3, but may be a deliberately withheld reveal when the script requires it.
2. Once the location is established, do not redraw a complete detailed environment in every subsequent panel. Reuse stable landmarks and simplify to BG-2 or BG-1 as framing tightens.
3. Prefer BG-1 or BG-0 for emotional close-ups and character-reaction panels unless a specific environmental detail carries story meaning.
4. Use BG-3 when the reader must understand geography, distance, entrances/exits, character positions, obstacles, or environmental cause-and-effect.
5. In action, simplify or remove the literal background only when movement direction, contact, distance, and screen geography remain unambiguous. Use motion graphics to clarify movement, not as generic decoration.
6. For consecutive panels in the same scene, maintain the established environment's geometry, light direction, time, weather, and anchor objects even when most of the background is omitted.
7. Do not alternate between unrelated detailed background designs for the same location. Reuse the approved master environment reference or mark the missing reference as text-lock only.
8. Do not add decorative gradients, particles, speedlines, flowers, symbols, or abstract effects without a clear emotional, pacing, or action purpose.

### I.3 Character-first rendering
- Character identity, face, hair silhouette, eye color, body proportions, outfit, pose, expression, hands, and screen position take priority over background ornament.
- Keep character line weight and contrast visually dominant. Background lines, texture, contrast, and saturation may be reduced or softened when needed to preserve separation.
- Preserve enough negative space around the silhouette and lettering-safe zones. Never let background detail obscure facial acting, hands, important props, or dialogue reading order.
- A simple or absent background is an intentional finished choice when the panel's purpose does not require more; it is not an incomplete panel.

### I.4 Required additions to each visual lock
Add these fields within the existing environment/composition specification (do not replace the 16-field structure):
- **Background level:** BG-0 / BG-1 / BG-2 / BG-3.
- **Reason:** the specific narrative, emotional, pacing, or spatial reason for this level.
- **Environment continuity anchor:** exact reusable landmark(s), master environment reference ID/path, or **NONE — LOCATION NOT VISUALLY ESTABLISHED**.
- **Simplification instruction:** what remains visible, what is omitted/softened, and what must remain geometrically consistent.
- **Character/background separation:** relative line weight, contrast, blur/tone, and negative-space treatment as needed.

Every visual lock must make an affirmative choice. “Detailed background” is not the default. Do not use BG-3 for every panel, and do not use BG-0 for every close-up automatically; choose according to the beat and information requirement.

### I.5 Scene-level background continuity sheet
For each scene, define one reusable environment master before producing its panels:
- Stable room/street geometry and orientation.
- Door/window/entrance/exit and major furniture or architectural anchors.
- Character blocking map and master camera axis.
- Time, weather, ambient palette, and key-light direction.
- Which details are fixed, movable, or allowed outside the crop.
Panel prompts may show only a portion of this master environment, but must not contradict it. If no approved environment image exists, use a text-only spatial lock and do not invent a reference filename.

### I.6 Production acceptance
A background passes QC when:
- Its detail level is justified by the panel's purpose.
- The established location remains spatially consistent with adjacent panels.
- Character identity and acting remain the primary focal point when intended.
- Any omitted background does not remove necessary story or action information.
- No unapproved environmental design, prop, sign, or decorative effect has been introduced.
