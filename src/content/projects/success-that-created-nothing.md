---
title: "The workflow that said “success” 1,328 times and created nothing"
summary: "Every run was green. Not one record had ever been created."
description: "Case study: a Make.com workflow that reported success 1,328 times without creating a single record, and the redesign that makes a run that does nothing say so."
client: "A US property-management company"
kind: "Automation rescue"
role: "Led the investigation and the redesign"
tools: ["Make.com", "Monday.com API", "Buildium API"]
status: "In production"
result: "Redesigned and live since November 2026. Both test paths passed, and a run that does nothing now says so."
when: "Sep 2026 to present"
post: "AI Engineer"
problem: "A workflow meant to create each new property and its owner showed 1,328 successful runs. Staff were still entering the records by hand."
fix: "I checked which steps had actually run, redesigned the flow to create the property first, and replaced silent stops with named errors."
scene: "runs"
order: 5
---

## The problem

A property-management company ran its owner onboarding through an automation. When a new agreement was signed, a workflow was meant to create the property and its owner in the accounting system. The history showed 1,328 runs, all marked successful. Staff were still entering the records by hand.

## What was wrong

Nobody had looked past the green tick. When I checked which steps had actually run, the ones that create records had never run once. Two faults sat behind that:

- A filter in the flow was set up so that it could never be true. Every run stopped there quietly and reported success.
- Even without the filter it would have failed. The accounting system needs a property to exist before an owner can be attached, and the workflow did it the other way round.

## What I did

- Redesigned the flow to create the property first, then the owner.
- Saved each new record's ID the moment it was created.
- Replaced silent stops with named errors, so a run that does nothing now says so.
- Tested both paths, a new owner and an existing one, before switching it on.

I designed it with AI assistance. A senior colleague reviewed the design and caught an owner-matching bug before it went live.

## The result

Both test paths passed, and the new version has been live since November 2026. At the time of writing, no new agreement had come through it yet, so its first real run is still ahead.

## What I'd tell the next client

A green status is not proof. Ask which steps ran, and how many records exist because of them.
