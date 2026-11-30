---
title: "Why I'm building a GRC platform in the open"
date: 2026-11-30
description: "After 15 years as the person who blocked launches until the audit passed, I'm building the compliance tool I wish I'd had, and it's open source."
tags: [unicis, open-source, grc]
draft: false
---

For most of my career I was the person who said "not yet."

As a security lead I sat between product and engineering teams that wanted to ship, and an auditor, a regulator or a customer questionnaire that wanted proof. I helped teams through ISO 27001, SOC 2 Type II, PCI DSS and a banking licence, and the audits passed. But I saw the same thing every time. The work was real, and the paperwork around it was a mess. Controls lived in one spreadsheet, evidence in a shared drive, and policies in a wiki nobody had opened since the last audit.

## The tools were built for someone else

Most of the companies I worked with were startups and SMEs in the EU. They suddenly had NIS2, GDPR and DORA questions from their biggest customers, and no compliance department to answer them. They had one overloaded person, and often that person was the founder.

The GRC platforms were built for someone else. Drata and Vanta were out of reach for most early-stage budgets. Eramba and CISO Assistant removed the licence fee, but they took months to learn, and some of them still needed real money to run properly. We didn't have months. We needed to move fast.

## How Unicis started

So we used what the startups already had: Confluence and Jira.

In Confluence we put the requirements, controls, annexes, policies and procedures in one place that everyone in the company could find and understand. In Jira we built workflows that gave each control to one responsible person. They uploaded evidence every six or twelve months. A reviewer checked it, linked it to the requirement, updated the status and generated the Statement of Applicability for the audit. In most cases the reviewer was me.

It worked better than I expected. Ownership was clear, auditors could review everything in one place, and every change and every piece of evidence was traceable. It started as a way to save money and turned into a workflow people actually liked.

That led us to build apps for the Atlassian Marketplace. The first was an awareness programme app for Confluence, built at an Atlassian hackathon. We didn't win. The feedback was still useful. Teams wanted security and compliance inside the tools they already used every day. After that we built a Record of Processing Activities (RoPA) app for GDPR and a Cyber Security Controls (CSC) app, both for Jira.

Most of this happened during the COVID-19 lockdowns. Remote work grew, Atlassian prices kept going up, and relying on a single vendor started to feel risky. So we began building our own platform, one that could import the Atlassian apps into a standalone backend and keep the same core functions and user experience.

Then we looked at the open-source GRC tools and saw the gap. They were too technical, too hard to learn or too heavy for a small team. Unicis is our attempt to fill it.

Making it open source was an easy decision. I've used and contributed to open-source software since the mid-1990s, when I first got my hands on a personal computer.

European regulation was getting stricter, and the demand for affordable compliance tools kept growing. So we went after EU funding. After six months of preparation we launched [OSCRAT](https://oscrat.eu/), an EU-funded project built on the Unicis vision. It gives European SMEs that build products with digital elements an open-source way to comply with the Cyber Resilience Act.

## Why open source

I made [Unicis](https://unicis.tech) open source (Apache 2.0) for three reasons.

**1. Compliance tooling should be inspectable.** If a platform tells you a control is covered, you should be able to read how it decided that. A black box is a poor foundation for something an auditor will examine.

**2. No lock-in.** Your risk register, your records of processing and your evidence are yours. You should be able to take them and leave. If you self-host, nobody can switch them off.

**3. Sovereignty is a real requirement here.** For many EU organisations, where the data lives and who runs it is part of the compliance question. EU hosting or self-hosting should be an option, not a premium tier.

## What open source doesn't fix

Giving away the code doesn't make a company run itself. Someone still has to make the decisions. A good tool just makes them cheaper to document. I won't sell you software that promises to make compliance disappear, because it doesn't.

It also doesn't make the project free to run. Hosting, support and the people who build it cost money. I'll be open about how Unicis pays for itself as that part takes shape.

## What's next

I'll write about the build as it happens: the decisions, the dead ends and what it takes to turn real regulations into software. Next up is how one set of controls can serve NIS2, DORA, ISO 27001 and more at once.

If you've been the lone compliance person at a small company, I'd like to hear what you wish your tools did. As I always say, cybersecurity is everyone's responsibility, so the tooling should be within everyone's reach.

---

*Predrag Tasevski is a CISO and the founder of [Unicis](https://unicis.tech), an open-source GRC platform for EU startups and SMEs. He has spent 15+ years in cybersecurity and data protection.*
