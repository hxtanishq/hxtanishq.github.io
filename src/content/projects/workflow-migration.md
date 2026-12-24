---
title: "Moving 40 live workflows off a former developer's login"
summary: "Every workflow ran through one former developer's personal login. Removing that person would have stopped everything."
description: "Case study: restoring a paused Make.com account and moving 40 live workflows from a former developer's personal login to the company's own account, one at a time."
client: "A US property-management company"
kind: "Migration"
role: "Led the recovery and the move"
tools: ["Make.com", "Monday.com API (GraphQL)", "PandaDoc", "Python"]
status: "In production"
result: "All 40 active workflows now run on the company's own account. The workflow behind the outage went from about 670 operations a day to 1."
when: "Sep 2026 to present"
post: "AI Engineer"
problem: "A property-management company's automations were paused, and every one of them connected through a former developer's personal login."
fix: "I led the recovery, then moved the workflows to the company's own account one at a time, keeping each old route until a real run had passed through the new one."
scene: "move"
order: 6
---

## The problem

When I took over this company's automations from its previous developers, the platform was paused. It had used up its monthly allowance. Leasing, renewals, move-ins and move-outs all depended on it.

Underneath that sat a bigger risk. Every workflow connected to the company's work board through a former developer's personal login.

## What was wrong

- **The outage.** One workflow checked for changes every 15 minutes whether or not anything had changed, using about 670 operations a day.
- **The ownership.** The company did not control the connection its business ran on. Nobody could change that login without breaking every workflow at once.

## What I did

First, the outage. I traced the usage to that one workflow and reworked it, which cut it from about 670 operations a day to 1.

Then I led the move, one workflow at a time:

- Read the old triggers through the board's API and matched each one to its workflow. There were 87 in all.
- Recreated each trigger under the company's own account. The first new ones received nothing, because editing the old automation did not change where it sent data. I rebuilt them through the API.
- Switched one workflow, waited for a real run to pass through it, and only then removed the old trigger.
- Kept a register of every trigger and a change log, so the next person can see what is connected to what.

I worked with AI assistance throughout, and a senior colleague reviewed the live changes.

## The result

All 40 active workflows now run on the company's own account, with 37 of 37 new triggers verified in a single check. One measured switch took under a minute.

## What I'd tell the next client

Check whose login your automations run on. Then move them in small steps, and keep the old route until the new one has carried real work.
