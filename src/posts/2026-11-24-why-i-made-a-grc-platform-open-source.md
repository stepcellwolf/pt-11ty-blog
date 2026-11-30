---
title: "Why I'm building a GRC platform in the open"
date: 2026-11-30
description: "After 15 years as the person who blocked launches until the audit passed, I'm building the compliance tool I wish I'd had, and it is an open-source."
tags: [unicis, open-source, grc]
draft: false
---

For most of my career I was the person who said "NOT YET."

As a security lead I sat between a product and engineering teams that wanted to ship and an auditor, a regulator or a customer questionnaire that wanted proof. I helped teams through ISO 27001, SOC 2 Type II, PCI DSS and a banking licence, and every audit passe with flying colors. I also watched the same thing happen every time: the work was real, but the paperwork around it was a mess. Controls lived in one spreadsheet, evidence in a shared drive, and policies in a wiki nobody had opened since the last audit.

## The tools were built for someone else

The GRC platforms I tried were built for enterprises with a compliance department. The price assumed a team. The setup assumed a consultant. And the data lived in a black box I couldn't inspect, move or fix.

Also the learning curf to use the platforms required time and resources. Which we did not had them. We need to do it fast and quick.

Most of the companies I care about are small. They're startups and SMEs in the EU that suddenly have NIS2, GDPR and DORA questions from their biggest customers. They don't have a compliance department. They have one overloaded person, and often that person is the founder.

## How Unicis started

Over the years I helped startups through GDPR, ISO 27001, PCI DSS, NIST and SOC 2 Type II. I also helped some of them get eIDAS approvals and the financial licences they needed to offer services in Germany, the Netherlands and across the EU.

The tooling was the recurring problem. Platforms like Drata and Vanta were out of reach for most early-stage budgets. Open-source options like Eramba and CISO Assistant removed the licence fee, but they still took months to learn, and some of them needed real money to run properly.

So we used what the startups already had: Confluence and Jira.

In Confluence we organised requirements, controls, annexes, policies and procedures so everyone in the company could find and understand them. In Jira we built workflows that gave each control to one responsible person. They uploaded evidence every six months or every year. A reviewer checked it (in this case me), linked it to the requirement, updated the status and generated the Statement of Applicability for the audit.

It worked better than I expected. Ownership was clear, auditors could review everything in one place, and every change, activity and piece of evidence was traceable. What began as a way to save money turned into a workflow people liked using.

That led us to build apps for the Atlassian Marketplace. The first was an awareness programme app for Confluence, built at an Atlassian hackathon. We didn't win. The feedback still told us that teams wanted security and compliance inside the tools they already used every day. We went on to build a Record of Processing Activities (RoPA) app for GDPR and a Cyber Security Controls (CSC) app, both for Jira.

Most of that work happened during the COVID-19 lockdowns. Remote work grew, Atlassian prices kept rising, and depending on one vendor started to look risky. So we began building our own platform. It could import the Atlassian apps into a standalone backend and keep the same core functions and user experience.

When we looked at the open-source GRC tools, we saw the gap clearly. They were too technical, too hard to learn or too heavy for a small team. That is the gap Unicis aims to fill.

Open source was an easy call. I have used and contributed to open-source software since the mid-1990s, when I first got my hands on a personal computer.

European regulation was getting stricter, and demand for affordable compliance tools was growing with it. We went after EU funding. After six months of preparation we launched [OSCRAT](https://oscrat.eu/), an EU-funded project built on the Unicis vision. It gives European SMEs that build products with digital elements an open-source way to comply with the Cyber Resilience Act.

## Why open source

I made [Unicis](https://unicis.tech) open source (Apache 2.0) for three reasons.

**1. Compliance tooling should be inspectable.** If a platform tells you a control is covered, you should be able to read how it decided that. A black box is a poor foundation for something an auditor will examine.

**2. No lock-in.** Your risk register, your records of processing and your evidence are yours. You should be able to take them and leave, and if you self-host, nobody can switch them off.

**3. Sovereignty is a real requirement here.** For many EU organisations, where the data lives and who runs it is part of the compliance question, not a side note. EU hosting or self-hosting should be an option, not a premium tier.

## What open source doesn't fix

Giving away the code doesn't make a company run itself. Someone still has to make decisions, and a good tool only makes the decisions cheaper to document. I'd rather say that plainly than sell you software that promises to make compliance disappear.

It also doesn't make the project free to run. Hosting, support and the people who build it cost money, so I'll be open about how Unicis earns its keep as that part takes shape.

## What's next

I'll write about the build as it happens: the decisions, the dead ends and what it takes to map real regulations into software. Next up is how one set of controls can serve NIS2, DORA, ISO 27001 and more at once.

If you've been the lone compliance person at a small company, I'd like to hear what you wish your tools did. And as I always say, cybersecurity is everyone's responsibility, so the tooling should be within everyone's reach.

---

*Predrag Tasevski is a CISO and the founder of [Unicis](https://unicis.tech), an open-source GRC platform for EU startups and SMEs. He has spent 15+ years in cybersecurity and data protection.*
