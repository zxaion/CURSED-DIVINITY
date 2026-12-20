# AI-ASSISTED WEBTOON PRODUCTION

## Production pipeline
1. **Story planning:** define saga goals, episode outline, character beats, reveals, and continuity dependencies.
2. **Script writing:** specify each panel's scene, composition, action, dialogue, narration, SFX, and pacing. Keep the current master script English-only.
3. **Canon and continuity check:** validate plot facts, character status, timeline, locations, powers, costs, and unresolved mysteries against the source documents.
4. **Reference retrieval:** attach approved character sheets, outfit references, locations, props, and power-effect references. Do not rely on text descriptions when the actual approved image is available.
5. **Scene planning:** define shot scale and angle, pose, blocking, environment, time, lighting, atmosphere, and panel-to-panel continuity.
6. **Image generation:** apply the comic-wide anime-stylized illustration direction from `11_VISUAL_BIBLE/art_direction.md`. Keep character identity references separate from style references.
7. **Quality control:** inspect identity, hair, eyes, proportions, anatomy, hands, clothing, perspective, background geometry, lighting, text artifacts, and power accuracy. Reject or regenerate panels that break continuity.
8. **Lettering and localization:** add English lettering to the approved master. Create Indonesian localization as a separate edition only after the English master is approved; do not mix languages in one artwork edition.
9. **Assembly:** arrange the vertical scroll layout, panel spacing, balloons, SFX, pacing, and final exports.
10. **Archival and continuity update:** save approved panels, source prompts, reference mapping, script version, character status changes, new lore, unresolved questions, and production status.

## Required episode record
Each episode record must include:
- Approved script and panel list.
- Final panel artwork and approval status.
- Prompt and reference mapping for every panel.
- Character status before and after the episode.
- Power use, activation conditions, costs, limitations, and consequences.
- New canon, proposed details, and unresolved questions kept clearly separated.
- English master text and, when separately approved, Indonesian localization.

## Acceptance gates
- **Script gate:** creator approval before final artwork production.
- **Reference gate:** recurring characters and locations use approved references.
- **Panel gate:** each panel passes visual and continuity QC before assembly.
- **Episode gate:** complete episode passes lettering, pacing, continuity, and export review.
- **Canon gate:** generated details do not become canon without explicit approval.

## Repository discipline
Update the relevant episode record, continuity log, current state, next tasks, and changelog when a production decision or status changes. Never mark draft or proposed material as approved without creator sign-off.
