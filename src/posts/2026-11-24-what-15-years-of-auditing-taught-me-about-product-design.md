---
title: "What 15 years of audits taught me about product design"
date: 2026-11-24
description: "Auditors don't ask what you intended. They ask what you can show. Five lessons from the audit table that shape how I build compliance software."
tags: [posts, unicis, audit, product, security]
# --- DRAFT: remove the next three lines to publish ---
draft: true
eleventyExcludeFromCollections: true
permalink: false
---

For about fifteen years I helped companies get through audits. Most of them were startups, and most of them had no compliance team.

When we started building [Unicis](https://unicis.tech), that experience gave me a short list of things I won't compromise on.

## 1. Auditors ask for evidence, not intentions

"We have a process for that" is not an answer. "Here is the record that the process ran last quarter" is. A compliance product has to make the second sentence easy to say.

**What I build:** evidence is a by-product of doing the work. Nobody should have to remember to collect it the week before the audit.

## 2. The same questions come back every year

Audit after audit I saw the same twenty or thirty topics: access, change management, suppliers, incidents, backups, training. Teams that treated each audit as a new project burned out. Teams that kept a living record found the audit boring, which is what you want.

**What I build:** for the second audit, not the first. Continuity beats a one-off sprint.

## 3. The spreadsheet always rots

Every team starts with a spreadsheet, and it works for about three months. Then ownership blurs, columns drift and nobody trusts the "last reviewed" dates.

When we ran compliance in Jira and Confluence, the fix was simple. Each control had one owner, access was limited to the people responsible, and a reviewer signed off on the evidence. The tool did the chasing, so the list didn't depend on anyone's good intentions.

**What I build:** every control has an owner and a review date that the system follows up on.

## 4. A passed audit is not a finished job

A certificate is a snapshot. The risk sits in the months after, when people assume the work is done and the controls quietly stop running. Security is a business function that has to keep running. It isn't a milestone.

**What I build:** a product that is most useful between audits, not only during them.

## 5. Small teams need less ceremony, not less rigour

A ten-person company doesn't need a hundred-page policy set. It needs the right ten pages, kept current, with someone responsible for each. Cutting the ceremony is fine. Cutting the substance isn't.

**What I build:** sensible defaults, plain language and as few clicks as the regulation allows.

## What this adds up to

None of this is a clever idea. It's what I wished my tools did when I was the one under pressure. I'll keep writing about the build, including the places where these principles lose to reality.

If you have been through an audit from either side, tell me what you would add to the list.

---

*Predrag Tasevski is a CISO and the founder of [Unicis](https://unicis.tech), an open-source GRC platform for EU startups and SMEs. He has spent 15+ years in cybersecurity and data protection.*
