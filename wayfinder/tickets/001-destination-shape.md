---
id: 001
title: Destination shape - blueprint plus filters, not an authored library
labels: [wayfinder:grilling]
status: closed
blocked_by: []
---

## Question

What artifact is this effort finding its way to: a blueprint repo an agent reads,
an authored component library, a filtering pipeline, or some combination?

## Resolution

A **blueprint repo plus filter specs**. Components are **curated, not authored**:
the Registry ingests components from upstream libraries rather than reinventing them.

Rejected: authoring an original component library. It freezes taste that has not been
articulated yet into code, and incurs permanent maintenance. The previous `design-system/`
attempt in this repo's history failed this way — it encoded conformance rules
("do not introduce new colors", "follow component schema exactly") that prevented
inconsistency but could not produce good output.

Conformance is the easy, mechanical half. Taste is the half with no template, and it is
what this map is for.
