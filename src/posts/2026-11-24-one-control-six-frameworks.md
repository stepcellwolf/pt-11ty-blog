---
title: "One control, six frameworks: stop doing compliance twice"
date: 2026-11-24
description: "NIS2, GDPR, DORA, ISO 27001, the CRA and ISO 42001 overlap far more than they differ. Here's how to map your controls once and reuse the work."
tags: [posts, unicis, nis2, dora, iso27001, compliance]
# --- DRAFT: remove the next three lines to publish ---
draft: true
eleventyExcludeFromCollections: true
permalink: false
---

If you run a small EU company, you are probably answering the same question six times.

"How do you control who has access to your systems?" shows up in your ISO 27001 audit, in a NIS2 readiness review, in a DORA assessment from a financial customer and in a vendor questionnaire. Each one asks in different words and wants a different format. The answer is the same control.

I learned this working with startups on GDPR, ISO 27001, PCI DSS, NIST and SOC 2 Type II, and later on financial licences in Germany and the Netherlands. The frameworks were different. The work underneath was mostly the same.

## The frameworks overlap more than you'd think

They are different instruments with different legal weight:

- **NIS2** sets cybersecurity risk-management and reporting duties for essential and important entities.
- **GDPR** governs personal data.
- **DORA** applies to financial entities and their ICT providers.
- **ISO 27001** is a certifiable management system standard.
- **The Cyber Resilience Act (CRA)** covers products with digital elements.
- **ISO 42001** is the management system standard for AI.

In practice they all ask for a risk assessment, a record of assets and data, access control, supplier oversight, incident handling, training and evidence that the work happens regularly. The wording changes. The substance repeats.

## Map once, then reuse

This is how we ran it for startups, first with Confluence and Jira and later in Unicis:

1. **Write each control once**, in plain language, with one owner and one place for evidence.
2. **Link it to every requirement it satisfies**, across all the frameworks you care about.
3. **Collect evidence once.** The owner uploads it every six or twelve months and a reviewer checks it.
4. **Report from the mapping.** Each framework's view, including the Statement of Applicability, is generated and not rewritten by hand.

A single "access reviews are done quarterly" control with one export as evidence can support an ISO 27001 audit, a NIS2 review and a customer questionnaire.

## Where the frameworks really differ

Mapping is not a free pass. Some obligations don't merge:

- **Incident reporting runs on different clocks.** NIS2, GDPR, DORA and the CRA each define their own triggers, recipients and deadlines. You need one incident process that can serve several of them. You don't get one deadline for all.
- **Scope differs.** ISO 27001 certifies the scope you choose. NIS2 applies to the entity. The CRA applies to the product.
- **Legal status differs.** A certificate is not proof of legal compliance, and the reverse is also true.

A good mapping marks partial matches, so nobody ticks a box they haven't earned.

## What to do this week

You don't need new software to start. List your ten most-asked controls, write each one once and note which frameworks it touches. If you are still keeping that list in a spreadsheet after a quarter, that's when a tool starts to pay for itself.

That's the idea behind [Unicis](https://unicis.tech): one control library mapped across frameworks, with evidence collected once. The method works with any tool, even if you never use mine.

---

*Predrag Tasevski is a CISO and the founder of [Unicis](https://unicis.tech), an open-source GRC platform for EU startups and SMEs. He has spent 15+ years in cybersecurity and data protection.*
