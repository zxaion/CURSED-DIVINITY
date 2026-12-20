# SEVEN SAGA — SAGA DEPENDENCY MAP (PROPOSED)

**Date:** 2026-12-20  
**Branch:** `main`  
**Status:** PROPOSED structural planning document — creator review required.  
**Scope:** Dependency logic across all seven sagas, including the 001–200 tranche and continuation through Chapter 700. This remains a proposed planning instrument and is subordinate to the current 700-Chapter Master Series Architecture.

## 1. Purpose and operating rules

This map defines what each saga needs from earlier story material and what it must pass forward. It is a causal-planning tool, not a chapter schedule.

Use these labels:
- **ESTABLISHED FRAMEWORK:** already present in repository source documents.
- **PROPOSED DEPENDENCY:** a recommended structural relationship, not approved canon.
- **OPEN INPUT:** a missing creator decision or rule that blocks reliable plotting.
- **PAYOFF REQUIRED:** a question or consequence that must eventually receive a coherent answer.

Rules:
1. A later saga may deepen an earlier fact, but must not silently contradict it.
2. A mystery can have multiple stages of understanding; each stage must be supported by evidence.
3. Character progression must be causal: a skill, authority, relationship, or belief changes because of identifiable experiences and decisions.
4. A saga exit should create the next saga's problem. Do not rely on an unrelated new threat to restart momentum.
5. Do not force Sagas IV and V into Chapters 001–200 to make the initial tranche appear complete.
6. Chapter 200 is not the series endpoint. The complete series continues beyond the initial 001–200 tranche; no final chapter count or upper limit is established.
7. All new links and exit conditions below remain PROPOSED until creator review.

## 2. Series-level causal spine

The recommended high-level chain is:

**Personal disruption → learning the hidden system → discovering unreliable history → paying the cost of power and identity → confronting systemic failure → making an informed choice about inheritance and the Stone → resolving the creation-level conflict.**

This chain should connect three engines without allowing one to erase the others:

| Engine | Begins as | Must evolve into | Must not become |
|---|---|---|---|
| Akira's personal engine | Find Amaya and understand why she was taken | Decide what kind of person and power-holder he will become | A sequence of upgrades detached from relationships |
| Amaya's independent engine | Survive captivity while protecting information | Understand her inheritance and choose how it should be used | A passive rescue objective or a key that exists only for Akira |
| World/mystery engine | Broken Moon, hidden entities, and unexplained family clues | Expose the history, systems, and choices behind the conflict | One exposition dump that answers every mystery at once |

Astaroth is the opposing strategic engine: his objective, resources, assumptions, and setbacks should connect the personal and world conflicts. His grievance may become more understandable as evidence accumulates, but responsibility for destructive choices remains distinct from motive.

## 3. Seven-saga dependency matrix

| Saga | Required inputs from earlier material | Work this saga must perform | Proposed exit dependency | Downstream saga that needs it |
|---|---|---|---|---|
| I — The Awakening | Ordinary sibling life; established family/pendant clues; Broken Moon incident; concealed supernatural world | Make the loss personal; demonstrate Akira's limits; give Amaya meaningful decisions during captivity; establish that the incident has causes and consequences | Akira has a credible objective and first practical route into the hidden world; audience has evidence to investigate, not full answers | II needs a protagonist with a reason to train, a visible knowledge gap, and a world that can teach him |
| II — Arcane Academy | Akira's initial anomaly and limited capability; organizations and Eidolon framework; unresolved Amaya thread | Teach rules through conflict; introduce allies/rivals with independent goals; show institutional strengths, blind spots, and politics; test theory in field conditions | Akira gains usable but bounded competence; evidence points beyond institutional explanations; Amaya's parallel progress changes the stakes | III needs characters capable of interpreting and surviving historical exploration, while questioning official accounts |
| III — The Lost Kingdom | Skills and relationships earned in II; clues from I; artifacts and faction claims | Make history material, contested, and culturally specific; establish provenance of relics; connect family, Origins, and Stone clues without collapsing them | Evidence changes the group's strategic understanding and points toward a dangerous cost, place, or truth that cannot be solved in an archive | IV needs a reason to enter or confront the Abyss and a set of beliefs that can be tested under pressure |
| IV — Abyssal Descent | Historical evidence from III; prior power costs; stable realm-crossing rules; personal vulnerabilities | Define Abyss survival ecology and constraints; make power costs persistent; reveal a bounded, evidence-backed part of Astaroth's history; test identity and moral limits | Characters leave with a lasting cost and a more accurate but incomplete view of the conflict; their actions or discoveries weaken the old containment balance | V needs credible causes for systemic breakdown, divided loyalties, and stakes beyond a private rescue |
| V — The Divine War | Evidence from III; Abyss consequences from IV; Veil Accord rules; faction capabilities and motives | Convert hidden tensions into public/systemic conflict; make institutional failure traceable; show civilian and political consequences; force factions to choose | The previous containment order cannot simply be restored; a viable but constrained route toward the Divine Realm/Stone truth becomes necessary | VI needs the world conflict's consequences and a clear reason why Amaya's choices matter beyond her bloodline |
| VI — The Eternal Moon | Established lunar lineage clues; Amaya's independent progress; realm access rules; Stone evidence; consequences of V | Give Amaya decision-making authority; examine Tsukuyomi legacy; distinguish Stone's original function from Astaroth's intended use; make reunion, if used, emotionally consequential | The characters understand the actual choice and its costs; a final conflict becomes unavoidable without prematurely resolving creation itself | VII needs a precise dilemma, bounded capabilities, and character choices rooted in the whole series |
| VII — The Last Creation | Verified evidence accumulated across I–VI; approved Origin/NULL GENESIS rules; Stone rules; Astaroth's causal history | Resolve the creation conflict through established rules and independent character choices; pay off major mysteries; honor the intended bittersweet direction without assuming exact fates | Lasting resolution of the central conflict; consequences consistent with prior costs; any remaining mystery is deliberate and nonessential | Series resolution; optional future stories only if they do not invalidate the ending |

## 4. Dependency graph

The arrows represent proposed prerequisites, not mandatory chapter order within each saga.

```mermaid
flowchart TD
    S1["I — The Awakening"]
    S2["II — Arcane Academy"]
    S3["III — The Lost Kingdom"]
    S4["IV — Abyssal Descent"]
    S5["V — The Divine War"]
    S6["VI — The Eternal Moon"]
    S7["VII — The Last Creation"]

    S1 -->|"motive to learn + evidence"| S2
    S2 -->|"skills + institutional limits"| S3
    S3 -->|"historical evidence + unresolved cost"| S4
    S4 -->|"persistent consequences + systemic pressure"| S5
    S5 -->|"world-order consequences + access problem"| S6
    S6 -->|"Stone truth + informed dilemma"| S7

    S1 -.->|"family / pendant clues"| S3
    S2 -.->|"Amaya parallel thread"| S6
    S3 -.->|"Origins / artifact provenance"| S6
    S3 -.->|"Astaroth historical evidence"| S7
    S4 -.->|"NULL GENESIS cost / identity"| S7
    S5 -.->|"Veil Accord failure"| S7
```

A direct arrow does not mean the later saga must wait until every earlier mystery is solved. It means the later saga must inherit the earlier evidence and consequences rather than inventing a replacement explanation.

## 5. Critical dependency chains

### 5.1 Broken Moon → pendant → family history → Tsukuyomi legacy

**Proposed chain**
1. The Broken Moon creates a specific, observable anomaly with consequences in the Human Realm.
2. The pendant reacts in a way that is repeatable enough to investigate, but not powerful enough to solve the mystery by itself.
3. Akira and Amaya interpret the same evidence differently because they have different knowledge.
4. Later records and witnesses provide partial, potentially biased accounts of the Kurogane family.
5. The Lost Kingdom and/or Eternal Moon material tests those accounts against independent evidence.
6. The eventual answer explains why the early clues mattered and clarifies the limits of the family's connection.

**Remaining open inputs after Phase 9:** exact historical dates and participants in the Celestial Fracture; the second presence interrupted in Amaya's phase-imprint; the Kurogane parents' fate and family history; what Tsukuyomi concealed; and whether the Broken Moon wound can be healed, transformed, or only lived with.

**Failure to avoid:** making the pendant an unrestricted tracker, universal key, or convenient answer to unrelated mysteries.

### 5.2 Akira's anomaly → Eidolon learning → Origin transformations → NULL GENESIS resolution

**Proposed chain**
1. Early anomaly is involuntary, brief, ambiguous, and costly.
2. Academy training teaches ordinary Eidolon rules and exposes where Akira does not fit.
3. Field work tests whether observation, preparation, and teamwork compensate for limited power.
4. SOLARIUS and TSUKUYOMI remain the only planned Origin transformations in the initial 001–200 tranche; their draft windows remain subject to roadmap review.
5. Later saga experiences reveal the difference between accessing a form, controlling it, and understanding its consequences.
6. The final NULL GENESIS explanation must account for earlier failures and costs, not erase them.

**Open inputs:** NULL GENESIS source, stages, activation, costs, counters, failure states, and its exact relationship to the seven transformations.

**Failure to avoid:** a late reveal that NULL GENESIS can do anything, removes all costs, or makes training and allies irrelevant.

### 5.3 Amaya's captivity → independent investigation → Lunar Authority → informed choice

**Proposed chain**
1. Captivity limits Amaya's freedom but does not remove her agency.
2. She observes captors, protects information, tests boundaries, and identifies opportunities.
3. Her knowledge and choices create consequences in parallel with Akira's progress.
4. Lunar Authority develops through established conditions, control, costs, and failure states.
5. Her understanding of the Stone becomes independent of Astaroth's explanation.
6. Her eventual choice is based on what she has learned and values, not solely on a rescue or bloodline obligation.

**Open inputs:** what Amaya knew before abduction; exact captivity/research/escape milestones; Lunar Authority resource model and limits; reunion timing; her role in Stone activation or refusal.

**Failure to avoid:** treating Amaya as an item to retrieve, a passive power source, or an automatic solution to the Stone.

### 5.4 Lost history → Astaroth's grievance → Divine War → final moral choice

**Proposed chain**
1. Early actions show Astaroth's reach and operational patience, not his full explanation.
2. Historical evidence in Saga III challenges simplistic accounts of the celestial order.
3. Abyssal evidence reveals bounded facts about the curse, rebellion, and consequences.
4. Divine War exposes the institutions and factions that perpetuated or concealed the conflict.
5. Eternal Moon clarifies the Stone and Amaya's actual significance.
6. The Last Creation tests Astaroth's stated ideals against the harm caused by his chosen methods.

**Open inputs:** source and nature of Astaroth's curse; what he discovered; First Creator's actual role; Astaroth's operational plan; which followers understand or reject his methods.

**Failure to avoid:** a sympathetic backstory that absolves mass harm, or an antagonist whose plan changes only to fit the next arc.

### 5.5 Eternal Soul Stone → original purpose → intended misuse → final dilemma

**Authority update (2026-12-21):** The Stone's history, Threefold Offering, Amaya's Lunar Anchor role, and operating constraints are defined by current canon source files. This matrix's earlier vessel-condition question is superseded; do not reintroduce an Akira vessel requirement.

**Proposed chain**
1. Early references establish that multiple groups want or fear the Stone.
2. The Lost Kingdom provides provenance and competing interpretations.
3. The Abyss and Divine War reveal why the Stone's use has systemic consequences.
4. Eternal Moon distinguishes the artifact's original function from Astaroth's intended use.
5. The final saga uses only capabilities and costs established before the climax.

**Open inputs:** origin; original purpose; activation conditions; Amaya's role; costs; interruption/failure behavior; what Astaroth knows versus assumes. Current canon does not establish a required Akira or multi-Origin vessel.

**Failure to avoid:** introducing a new activation requirement in the final conflict or changing the Stone's capabilities without earlier evidence.

### 5.6 Veil Accord → faction fractures → public conflict → new order

**Proposed chain**
1. Saga I–II show small incidents and the practical work of concealment.
2. Saga II–III show institutional incentives, jurisdiction disputes, and information gaps.
3. Saga III–IV reveal pressures that make enforcement harder.
4. Saga V produces a traceable failure through established actors, decisions, and limitations.
5. Sagas VI–VII deal with consequences rather than resetting secrecy as if nothing happened.

**Open inputs:** Accord authorship; enforcement authority; jurisdiction; crossing rules; concealment methods; loopholes; failure conditions; civilian and governmental response.

**Failure to avoid:** the Accord collapsing because the plot needs a war, without prior warning, identifiable cause, or lasting public consequence.

## 6. Character dependency requirements

| Character | Must be established before major later payoff | Required progression evidence | Later payoff must preserve |
|---|---|---|---|
| Akira | Ordinary limitations, emotional bond with Amaya, observational problem-solving, early failures | Training results, tactical adaptation, earned trust, documented power costs, changed beliefs | His victories remain earned; power does not replace judgment or relationships |
| Amaya | Personal values, knowledge boundaries, practical competence, independent motives | Decisions under constraint, self-created resources/alliances, learning, controlled use of Lunar Authority | She remains a decision-maker with an objective beyond being rescued |
| Astaroth | Strategic reach, stated grievance, concrete harm, operational discipline | Evidence that distinguishes truth from belief; consequences of setbacks; internal opposition | Motive can be understood without excusing destructive choices |
| Lucien / Reina / Kael / Miko / Seraphine | Individual goals and competencies before they become plot tools | Decisions that alter group outcomes; conflict, loyalty, and knowledge changes | Each retains agency and can disagree with Akira |
| Supporting factions | Public identity, actual objective, resources, jurisdiction, internal differences | Decisions and trade-offs under pressure | No faction becomes an all-powerful monolith without setup |

## 7. The Chapter 200 handoff — continuity contract

Chapter 200 is a checkpoint inside a continuing series, not an ending.

Before planning the 201+ continuation, record a verified snapshot for:
- Akira: location, physical condition, injuries/recovery, Eidolon skills, NULL GENESIS state/cost, Origin access, equipment, knowledge, relationships, immediate objective.
- Amaya: location/custody/freedom, condition, Lunar Authority state/cost, knowledge, alliances, choices made, immediate objective.
- Astaroth: location, operational plan, resources, losses, knowledge versus assumptions, next action.
- Supporting cast: location, condition, allegiance, knowledge, personal objective, unresolved promises.
- World: public awareness, Veil Accord status, faction alignment, realm access conditions, unresolved crises.
- Artifacts: custody, condition, known functions, unknown functions, costs already demonstrated.
- Reader knowledge: what has been shown, what is suspected, what is confirmed, and what remains intentionally hidden.

The current 146–200 lunar/TSUKUYOMI material must be reconciled with the seven-saga dependencies before a definitive 201+ sequence is written. It may be retained, expanded, redistributed, or reframed only through an explicit creator-approved revision.

## 8. Dependency blockers and approval order

The following order minimizes rework. It is a planning recommendation, not a demand that all lore be solved before any episode can be written.

| Priority | Decision/input | Why it blocks downstream work | Minimum usable output |
|---|---|---|---|
| 1 | Confirm saga order and dramatic functions | Establishes the macro causal chain | Approved/revised seven-saga function list |
| 2 | Resolve Broken Moon / pendant / Amaya clue | Anchors Saga I and the family mystery | One causal explanation with limits and evidence |
| 3 | Define Akira and Amaya's parallel character milestones | Prevents one protagonist from becoming passive or overpowered | State changes, decisions, costs, and turning points per saga |
| 4 | Define Stone requirements and Astaroth's knowledge | Central to Saga VI and VII | Separate actual rules, Astaroth's beliefs, and unknowns |
| 5 | Define NULL GENESIS and Origin constraints | Required for fair escalation and final conflict | Activation, costs, limits, counters, failure states |
| 6 | Define Abyss, realm travel, and Veil Accord operations | Required for IV and V causal credibility | Crossing and enforcement matrices |
| 7 | Define faction structure and Astaroth's operational plan | Required for systemic conflict | Objectives, leadership, resources, divisions, dependencies |
| 8 | Reconcile 146–200 and build the 201+ bridge | Prevents arbitrary compression and premature endpoint | Creator-approved tranche map and Chapter 200 handoff |

## 9. Red flags for outline review

Reject or revise a proposed beat if it:
- Requires a character to know information they have not learned.
- Uses a power, artifact, or realm rule before its activation and cost are established.
- Resolves a major mystery with a single uncorroborated exposition scene.
- Gives Akira a victory that bypasses a previously established limitation without a causal explanation.
- Makes Amaya's actions irrelevant to the outcome.
- Treats Astaroth's grievance as proof that his methods are justified.
- Causes a faction or the Veil Accord to change behavior without a traceable trigger.
- Ends a saga without passing a concrete consequence into the next.
- Treats Chapter 700 as optional, counts development/movie material inside the 700 main chapters, or treats the 001–200 tranche as the entire series.
- Converts any proposal in this map into canon without creator approval.

## 10. Creator review checklist

- [x] Seven-saga order and working chapter allocation are recorded in 08_STORY_ARCS/700_chapter_master_series_architecture.md; this proposed map must align its dependency rows to those ranges.
- [ ] Confirm whether the proposed causal chain matches the intended story.
- [ ] Approve/revise the dependency links among Sagas III–VII.
- [ ] Decide the Broken Moon / pendant / family clue mechanism.
- [ ] Approve Amaya's independent progression requirements.
- [ ] Approve Akira's progression and power-cost requirements.
- [ ] Define what Astaroth knows, believes, and intends at each major stage.
- [ ] Define the Eternal Soul Stone's actual rules separately from Astaroth's beliefs.
- [ ] Define the minimum realm/Veil/faction rules required before outlining Sagas IV and V.
- [ ] Approve how the 146–200 material is reconciled before the 201+ bridge is outlined.

**Disposition:** This dependency map remains a proposed planning instrument, not a canon lock. Its former statement that no saga chapter ranges were assigned is superseded. Current working ranges: I 001–060; II 061–100; III 101–200; IV 201–300; V 301–420; VI 421–560; VII 561–700. Its former open question about a multi-Origin vessel is superseded: no required Akira vessel condition exists in current Stone canon. See 13_AI_CONTEXT/PHASE_10_REPOSITORY_CONTINUITY_AUDIT_BATCH_1.md.
