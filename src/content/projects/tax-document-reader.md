---
title: "Reading tax documents without losing text"
summary: "The AI got a salary figure wrong. The cause was the document reader, not the model."
description: "Case study: a shared document reading library for an AI platform for tax advisors. Tables keep their structure and most pages skip paid text recognition."
client: "A European AI platform for tax advisors"
kind: "AI product"
role: "Software engineer on a small team"
tools: ["Python", "AWS Lambda", "Amazon Textract", "FastAPI", "PostgreSQL"]
status: "In production"
result: "In production. Tables keep their structure, and in a sample of real documents more than nine pages in ten skip paid text recognition."
when: "Sep 2026 to present"
post: "AI Engineer"
problem: "An AI platform for tax advisors answered a salary question wrongly. It looked like the model's fault."
fix: "I built one shared reading library, rebuilt tables from word positions the recognition service already returned, and sent only unreadable pages to paid recognition."
scene: "reader"
order: 3
---

## The problem

Tax advisors upload client documents to this platform and ask questions about them. Some answers were wrong in ways that looked like the AI's fault: a raise dated to the wrong month, a yearly total that was off.

## What was wrong

The model was reading what it had been given. The trouble was earlier:

- Two separate pieces of code read documents and gave different results.
- Tables came out as a flat run of numbers, so nothing showed which rate belonged to which threshold.
- Every PDF went to paid text recognition, even when it already contained text.
- Some pages lost text on the way through.

## What I did

- **One reader.** A shared library for PDF, Office and scanned files, with one format for headings, tables and page positions.
- **Tables rebuilt.** The recognition service already returned the position of every word. I used those positions to rebuild rows and columns, at no extra cost, with checks that stop it inventing tables from normal text.
- **Page-by-page routing.** Digital pages are read directly, and only unreadable pages go to paid recognition. In a sample of real documents, more than nine pages in ten could skip it.
- **Text recovered.** I fixed the text loss. On two real documents, the same files then gave about 80% more text.

I worked on this platform as one of a small team of engineers, and merged more than 130 pull requests on it.

## The result

The library is in production. Tables keep their structure, and a long document is no longer refused because one page is an image.

These are improvements measured on specific documents, not an overall accuracy figure.

## What I'd tell the next client

When an AI answer is wrong, check what it was given before you blame the model.
