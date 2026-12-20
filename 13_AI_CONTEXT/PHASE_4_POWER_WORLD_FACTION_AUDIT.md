# PHASE 4 — POWER SYSTEM, WORLD RULES & FACTION AUDIT

**Audit date:** 2026-12-20  
**Repository:** `zxaion/CURSED-DIVINITY`  
**Branch reviewed:** `main`  
**Status:** Foundational categories are coherent; detailed operating rules remain incomplete.

## Executive result

The current framework separates three different systems correctly:
- **Six Eidolon paths** classify supernatural methods/affinities.
- **Seven Divine Origins** represent cosmic principles and the approved concept for Akira's seven transformation states.
- **Six realms** are locations/planes of existence.

These categories should never be used interchangeably. The framework also correctly states that ranks are administrative estimates, domains are contestable, and neither NULL GENESIS nor Amaya's Lunar Authority is unrestricted.

The primary issue is not a proven contradiction in the category model. It is that many plot-critical mechanics are described at concept level rather than as testable rules. The audit records those missing specifications without filling them in as canon.

## Severity

- **P1:** required before a major power, artifact, or realm-crossing event is scripted.
- **P2:** required before the relevant faction/world arc is locked.
- **P3:** terminology and documentation precision.

## Findings

### P1-01 — NULL GENESIS and Origin transformations lack an interaction contract
**Sources:** `05_POWER_SYSTEM/eidolon_system.md`, `04_CHARACTERS/akira_kurogane.md`, `02_MYTHOLOGY/cosmology.md`.

NULL GENESIS is defined as an anomaly outside ordinary Eidolon paths. Akira's seven Origin transformations are separately defined as high-complexity combat states. Their exact source, relationship, activation, duration, costs, counters, and combination rules remain OPEN.

**Risk:** A transformation could be mistaken for a NULL GENESIS stage, or NULL GENESIS could become a universal explanation for every Origin ability.

**Required specification:** define whether Origin states are accessed through resonance, inheritance, borrowed authority, external synchronization, or another approved mechanism; identify what NULL GENESIS does and does not contribute; define independent and shared costs; define whether forms can be chained/combined; specify interruption and recovery. All mechanisms remain undecided until approved.

### P1-02 — Plot-critical ability balance sheets are not yet present
**Sources:** `05_POWER_SYSTEM/eidolon_system.md`, Akira and Amaya character files, roadmap.

The Eidolon file lists mandatory balance fields: source/path, activation, range/duration, energy cost, physical/mental/soul consequences, counters/failure states, and affected targets. The framework does not yet contain completed ability sheets for the techniques named in the roadmap or Amaya's proposed lunar abilities.

**Risk:** Abilities may change range, cost, or capability between scenes, or bypass obstacles without setup.

**Required action:** before scripting a major ability use, create a specification using every mandatory field. Add tell/wind-up, interrupt conditions, recovery/cooldown, environmental interactions, and collateral effects where relevant. Do not assume a technique works outside its recorded scope.

### P2-01 — Eidolon energy model and recovery economy remain broad
**Source:** `05_POWER_SYSTEM/eidolon_system.md`.

Eidolon is described as capacity/energy formed through body, mind, and soul, but there is no agreed model for reserve, regeneration, depletion, overdraw, recovery time, or how training changes capacity versus control.

**Risk:** Characters may recover or expend power according to plot convenience.

**Required action:** define the minimum shared resource model and distinguish capacity, output, control, efficiency, and recovery. Avoid numerical power levels unless they improve consistency and are approved.

### P2-02 — Rank scale needs assessment criteria
**Source:** `05_POWER_SYSTEM/eidolon_system.md`.

The E–EX scale is explicitly administrative rather than universal, which is a useful safeguard. However, the criteria for assigning ranks, reassessment, cross-path comparison, and unclassifiable anomalies are not documented.

**Risk:** Rank labels may be treated as exact combat power or create false comparisons between different abilities.

**Required action:** define institutional assessment dimensions (control, output, range, versatility, risk, reliability, and demonstrated performance) and explicitly state that matchup, environment, preparation, and counters can override rank expectations.

### P2-03 — Domain counterplay is conceptual, not operational
**Source:** `05_POWER_SYSTEM/eidolon_system.md`.

A domain has a core, boundary, authority/effect, and maintenance cost and can be disrupted, contested, outlasted, or countered. No concrete general rules exist for boundary escape, overlapping domains, anchor destruction, outside interference, or user interruption.

**Required action:** define general domain interaction rules before the first major domain battle. Individual domains still need unique constraints; do not create a universal “stronger domain wins” shortcut.

### P1-03 — Realm crossing and realm laws are not defined
**Source:** `03_WORLD_BUILDING/six_realms.md`.

The six realms have thematic identities, but entry/exit conditions, travel methods, time differences, environmental effects, communication, tracking, and return conditions remain OPEN. The document itself requires crossings to have clear conditions and consequences.

**Risk:** Characters may enter or exit a realm whenever the plot requires, weakening stakes and geography.

**Required action:** define a realm-crossing matrix for every pair of relevant realms: access method, key/permission/threshold, cost, travel time, environmental hazard, detection risk, communication limits, return condition, and whether passage can be blocked.

### P2-04 — Veil Accord has no operating model
**Sources:** `03_WORLD_BUILDING/six_realms.md`, `06_FACTIONS/factions.md`.

The Veil Accord is proposed as a pact concealing the supernatural and regulating crossings, but authorship, jurisdiction, enforcement, penalties, information control, and collapse conditions are open.

**Risk:** Modern society's lack of awareness may become implausible after major public incidents, especially as technology and social media record events.

**Required action:** decide what the Accord actually controls, who enforces it, how evidence is contained or explained, what cannot be hidden, and what happens when an incident becomes public. Do not use universal memory erasure as an assumed fix.

### P2-05 — Faction frameworks lack operational boundaries
**Source:** `06_FACTIONS/factions.md`.

Eclipse Order, Arcane Academy, Shadow Guild, Divine Watchers, Abyss Cult, and Black Seraphim have broad roles, but leadership, jurisdiction, resources, recruitment, command, intelligence, logistics, alliances, and internal factions are not sufficiently defined.

**Risk:** Organizations may behave as all-powerful plot devices, or their members may have inconsistent authority and access.

**Required action:** build a faction profile with public identity, secret purpose, leadership, territory/jurisdiction, recruitment, resources, operational capabilities, limits, internal schisms, allies/enemies, and relationship to the Veil Accord. Keep Black Seraphim membership and ranks PROPOSED.

### P1-04 — Eternal Soul Stone activation and capability boundaries remain unresolved
**Sources:** `07_ARTIFACTS/artifacts.md`, `02_MYTHOLOGY/cosmology.md`, `04_CHARACTERS/astaroth.md`, roadmap.

The Stone is central to Astaroth's plan and Amaya's bloodline is required under the current premise. The vessel-compatible-with-multiple-Origins condition is only proposed. The Stone's original purpose, activation, failure state, cost, interruption, and limits remain open.

**Risk:** It may become a plot device capable of doing whatever the current scene needs.

**Required action:** establish a capability boundary document before any definitive activation scene. Distinguish the Stone's original function from Astaroth's intended use, and distinguish what Astaroth believes from objective truth.

### P2-06 — Relic records are missing provenance and handling rules
**Source:** `07_ARTIFACTS/artifacts.md`.

Other relics are listed by name and potential function, but prior owners, provenance, condition, custody, activation, limitations, and costs are not defined.

**Required action:** do not introduce a relic as a solution until its function, provenance, current holder, transfer history, and limits are specified. Keep listed relic concepts PROPOSED until individually approved.

### P2-07 — Amaya's Lunar Authority needs an explicit relationship to Eidolon
**Sources:** `05_POWER_SYSTEM/eidolon_system.md`, `02_MYTHOLOGY/cosmology.md`, `04_CHARACTERS/amaya_kurogane.md`.

Amaya's Lunar Authority is described as a bloodline-linked Divine expression, not an unrestricted source of power. It is not yet clear whether it uses ordinary Eidolon reserves, a separate lunar resource, or a constrained interaction between the two.

**Risk:** Her powers may bypass the shared body/mind/soul limitations or have costs unrelated to other characters without explanation.

**Required action:** decide the resource model, activation conditions, inheritance constraints, training needs, costs, failure states, and counterplay. Preserve her agency and avoid making bloodline status equal automatic mastery.

## Confirmed consistency checks

1. Six Eidolon paths are not seven Origins and are not six realms.
2. Hybrid disciplines require compatibility, training, and control; they are not automatically stronger.
3. Ranks are administrative estimates, not universal power measurements.
4. Domains are bounded and contestable; no domain guarantees victory.
5. NULL GENESIS is not an ordinary Eidolon path or an eighth Origin.
6. Amaya's Lunar Authority is not unrestricted.
7. Akira's seven Origin transformation concept is approved, but access and mechanics remain open; do not give him free access to all seven at the beginning.
8. The Eternal Soul Stone's multi-Origin vessel condition remains proposed, not confirmed.

## Required specification templates

### Ability sheet
- Ability name and status.
- User/source/path/Origin.
- Preconditions and activation tell.
- Target, range, area, duration.
- Resource cost and recovery.
- Physical, mental, and soul consequences.
- Failure and interruption states.
- Counters and environmental interactions.
- Collateral effects and forbidden use cases.
- First appearance and approved mastery stage.

### Realm-crossing sheet
- Origin and destination realm.
- Entry method and required key/permission.
- Travel time and route stability.
- Cost, risk, and environmental effect.
- Detection and pursuit risk.
- Communication constraints.
- Return conditions and failure state.
- Known exceptions and who knows them.

### Faction sheet
- Public identity and secret purpose.
- Leadership and command authority.
- Territory and jurisdiction.
- Recruitment and training.
- Resources and logistics.
- Intelligence and operational capability.
- Limits, liabilities, and internal schisms.
- Allies, enemies, and Veil Accord relationship.

## Audit boundary

This report does not invent the origin of Eidolon, decide the source of NULL GENESIS, define how the seven transformations are accessed, establish the Veil Accord's authors, define the Stone's true purpose, or lock any faction hierarchy. All remain OPEN/PROPOSED.
