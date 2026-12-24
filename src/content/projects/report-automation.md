---
title: "A full set of client reports in about three minutes"
summary: "Analysts were assembling each set of reports by hand from around 150 files."
description: "Case study: a Power Automate flow that reads around 150 files, repairs them and fills a firm's Word and Excel report templates in about three minutes."
client: "A business analysis firm"
kind: "Reporting"
role: "Designed and built the flow"
tools: ["Power Automate", "Office Scripts", "SharePoint", "Word and Excel templates"]
status: "In production"
result: "One flow now produces the full set of reports in about three minutes, and the firm's own staff run it."
when: "Sep 2026 to present"
post: "AI Engineer"
problem: "After each analysis, a firm's analysts built a set of client reports by hand from around 150 files. They called it an hours-long process."
fix: "I built one flow that reads the files, repairs the broken ones, fills the firm's own Word and Excel templates, and marks any gap for an analyst."
scene: "reports"
order: 5
---

## The problem

The firm analyzes a company and delivers a set of reports to its client. Each analysis left around 150 files behind. Analysts built the reports from those files by hand, which they described as an hours-long process.

## What was wrong

The files were not ready to use. They came in several different layouts, with duplicates and some broken data, so no simple template could read them. Every report needed a person to find the right file, check it and copy the content across.

## What I built

- **A loader.** It reads the run folder, repairs broken files, labels each one, lists anything missing and saves one clean bundle.
- **A mapper.** One script decides what goes in every box of every report, and marks gaps for an analyst to complete or verify.
- **A one-page brief in Excel.** It fills the firm's own color-coded layout, and matched every colored cell in the firm's hand-made example.
- **The Word reports.** Templates built from the firm's finished set, so the output looks like their work.
- **Safety stops and a log.** Bad input stops the run before anything is written. Every run records what was made and what was missing.

## The result

One flow now produces the full set of reports in about three minutes. The release passed more than a thousand automated checks before going live. The firm's own staff run it without me: one team member produced full sets for several companies in a few days.

## What I'd tell the next client

Automate the assembly and leave the judgment with your people. The flow marks what an analyst still needs to check.
