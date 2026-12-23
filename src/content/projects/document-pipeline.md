---
title: "500,000 documents at $0.015 to $0.15 a page"
summary: "A client named the price they would pay per document. Every off-the-shelf route came in above it."
description: "Case study: a document extraction pipeline that read about 500,000 documents at $0.015 to $0.15 a page, with open-source Python ahead of Amazon Textract."
client: "A US print and document services client"
kind: "Document AI"
role: "Designed the pipeline and led the team of 15"
tools: ["Python", "AWS Textract", "EKS", "n8n", "PostgreSQL"]
status: "Delivered"
result: "About 500,000 documents processed, on a design built for millions, at $0.015 to $0.15 a page."
when: "Nov 2025 to Sep 2026"
post: "AI Automation Manager"
problem: "A client named the price they would pay per document. Sending every page to a paid reading service cost more than that."
fix: "Free tools read the easy pages, paid reading takes the hard ones, and a person checks the rest. I designed it and led the team of 15."
scene: "docs"
order: 1
---

## The problem

The client had documents arriving in bulk: insurance claims that mixed scans with digital files, and school records going back to the 1900s. They told us what they would pay per document. Sending every page to a paid reading service cost more than that before we had built anything.

## What was wrong

The usual design treats reading a document as one decision: pick a service, send everything to it. At this volume that turns an engineering question into a pricing question. Most pages did not need the expensive route. They were being sent there because it was the default.

## What we did

I designed the pipeline and led the team of 15 that built it, with AWS as project partner.

- **Free tools first.** Open-source Python read the easy pages on our own cluster, where the cost is a machine we control and not a fee per page.
- **Paid reading only where needed.** Amazon Textract handled the pages the free tools could not read, sent in parallel batches.
- **A low-cost model to tidy up.** Small, cheap AI models cleaned the output on the paths that needed it. We chose them by price.
- **People for the rest.** Anything still uncertain went to a review screen for a person to check.
- **Every record traceable.** Each one carried a batch number and a file number, so a large run could be followed and repeated.

Two kinds of work ran through it. For insurance claims, it pulled patient details and drug codes, matched each code against a drug database and produced the claim amount. For school records, the files were named only by number, so it read each student's name off the page, then grouped, renamed and filed that student's pages together.

## The result

About 500,000 documents processed, on a design built for millions, at $0.015 to $0.15 a page.

## What I'd tell the next client

The expensive tool isn't wrong. It's a bad default. Price the job first, then decide which pages deserve it.
