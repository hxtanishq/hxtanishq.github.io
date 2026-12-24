---
title: "A WordPress website for a Minnesota attorney"
summary: "Intake forms, online booking, new hosting, working email and spam protection for a law practice."
description: "Case study: a WordPress website for an attorney in Minnesota, with intake forms, Setmore booking, Cloudflare, email authentication and spam protection."
client: "An attorney in Minnesota"
kind: "Website and intake"
role: "Built it as the developer"
tools: ["WordPress", "Elementor", "Gravity Forms", "Setmore", "Cloudflare", "Nexcess", "Google Workspace"]
status: "In production"
result: "Live since October 2026. Inquiries arrive through a 12-field intake form, consultations are booked online, and email from the site passes its authentication checks."
when: "Sep 2026 to present"
post: "AI Engineer"
problem: "An attorney in Minnesota needed a new website that explains the practice, takes inquiries properly and lets a client book a paid consultation."
fix: "I built it in WordPress with a 12-field intake form and Setmore booking, moved it to hosting in the client's name, and blocked the fake inquiries that came after launch."
scene: "site"
order: 4
---

## The problem

An attorney in Minnesota needed a new website. It had to explain the practice, take inquiries properly and let a client book a paid consultation. The site also had to sit on hosting in the attorney's own name, and email sent from it had to arrive.

## What I did

I built the site in WordPress and handled everything around it:

- **The site.** One page built around three practice areas, with a contact form and paid consultation booking through Setmore.
- **Intake.** I extended the contact form to 12 fields, including a conflict check. An old field was hidden instead of deleted, which kept 331 past inquiries readable.
- **A second form.** A five-step request for a flat-fee review. It stops at the firm, so a person checks for conflicts before any agreement goes out.
- **Hosting.** I moved the site to Nexcess hosting in the client's name, behind Cloudflare, switched DNS and confirmed the change from three US cities.
- **Email.** I connected site email through Google Workspace, replaced an outdated SPF record, published DKIM and turned on DMARC reports. A later report showed every message passing.

## When the fake inquiries came

After launch, fake inquiries started arriving through the forms. I used AI agents and Cloudflare's tools to block them, one layer at a time:

- Closed comments, and added a hidden trap field that people never see and bots fill in.
- Added Cloudflare Turnstile to the forms and the login when spam still got through.
- Wrote a rule that sends inquiries containing links to spam.
- Hid usernames from the public.

## The result

The site has been live since October 9, 2026. Inquiries come in through the intake form, consultations are booked online, and email from the site passes its checks.

## What I'd tell the next client

A contact form is part of your intake. Decide where a person has to look before anything goes out, and build the stop there.
