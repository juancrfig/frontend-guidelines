# Frontend Taste Blueprint

The blueprint an agent reads before building a web interface, so that what it produces
matches Juanes' taste by default rather than by review.

## Language

### The system

**Blueprint**:
This repo as a whole — everything an agent reads before building an interface.
_Avoid_: design system, framework, boilerplate

**Rule**:
One atomic, standalone taste constraint, living in exactly one file.
The unit of taste in this system.
_Avoid_: guideline, convention, standard, principle

**Filter**:
A check that rejects output violating a Rule. Specified here, implemented per-harness.
_Avoid_: linter, validator, gate, check

**Harness**:
An external environment that runs Filters against real code. The Blueprint describes
Filters; harnesses implement them.
_Avoid_: runner, CI, pipeline

### Components

**Registry**:
The curated set of components Juanes has chosen, one Registry Entry per component.
_Avoid_: library, component library, design system

**Registry Entry**:
A record of which Upstream component was chosen for a given job, and how it is styled.
_Avoid_: component, module

**Upstream**:
A third-party package a Registry Entry draws from, e.g. Base UI.
_Avoid_: library, dependency, vendor

### Enforcement

**Enforcement tier**:
Where a Rule is currently checked: `lint` (mechanical), `review` (agent-judged),
or `human` (Juanes looks). Rules migrate `human` -> `review` -> `lint` over time.
_Avoid_: severity, level, priority

**Proposal**:
A draft Rule written by an agent into `rules/proposed/`, not yet approved.
Becomes a Rule only when a human moves it into `rules/`.
_Avoid_: suggestion, candidate, draft rule

**Genre**:
A class of interface with internally consistent taste, e.g. web apps versus
content/marketing sites. Rules may eventually be scoped per Genre.
_Avoid_: category, type, kind, vertical
