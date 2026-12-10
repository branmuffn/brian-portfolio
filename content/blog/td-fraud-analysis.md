---
title: Synthetic Identity Fraud at TD Bank: The 0.25% Behind 7% of Losses
subtitle: A summer internship project, told with only the numbers already public on this site.
project: Synthetic identity fraud analysis
date: 2026-12-10
readMinutes: 2
hero: /blog/td-fraud-analysis/share.svg | Two grids: about 1 in 400 accounts highlighted, and about 7 of every 100 loss dollars highlighted | About 0.25% of accounts carried about 7% of loss dollars. Numbers are rounded.
links: Resume=https://briantea.vercel.app/Brian-Tea-Resume.pdf
stack: Python, SQL, SAS
---
In summer 2026 I was a Graduate Leadership Program Intern in Consumer Products & Credit Management at TD Bank in Boston. My project was to investigate synthetic identity fraud in the Target Circle Card portfolio. The headline finding: a high-risk segment that made up about **0.25% of accounts** but about **7% of loss dollars**.

> This was confidential work for my employer, so this post sticks to what is already on my resume and this site. No data, methods or internal details beyond that.

:::stats
~0.25% | of accounts were in the high-risk segment
~7% | of loss dollars came from that segment
:::

## What synthetic identity fraud is

The Federal Reserve [defines synthetic identity fraud](https://fedpaymentsimprovement.org/strategic-initiatives/payments-security/synthetic-identity-payments-fraud/synthetic-identity-fraud-defined/) as "the use of a combination of personally identifiable information (PII) to fabricate a person or entity in order to commit a dishonest act for personal or financial gain."

In plain words: instead of stealing one real person's identity, a fraudster stitches together details, [some fictitious and some stolen](https://www.bostonfed.org/news-and-events/news/2022/08/synthetic-identity-fraud-is-not-a-victimless-crime-costs-billions-damages-lives.aspx), into a person who only exists on paper. That person applies for credit, gets approved, and builds a good history.

That is what makes it hard to catch. The Federal Reserve's [mitigation toolkit](https://fedpaymentsimprovement.org/resources/synthetic-identity-fraud-mitigation-toolkit/how-synthetic-identities-are-used/) notes that a synthetic account's activity often mimics a normal, even upstanding, customer. In its example, a maxed-out credit line "was charged off as a credit loss and never reported as fraud." The Boston Fed adds that the theft "can go undetected for years."

## Why a small slice matters

If synthetic accounts look like good customers and their losses get booked as ordinary credit losses, they can hide inside a big portfolio. That is why where the losses concentrate matters as much as how many accounts are involved.

In this project, the high-risk segment was about 0.25% of accounts, roughly 1 in every 400. Yet it carried about 7% of loss dollars. Using those rounded numbers, its share of losses was roughly 28 times its share of accounts. A slice that small is easy to overlook, and finding it tells a team where to look first.

## What I did

At the level I can share, the work had four parts:

1. **Analyzed the data.** I worked with portfolio and credit bureau data using Python, SQL, and SAS.
2. **Segmented accounts.** I segmented the accounts (split them into groups that share something in common).
3. **Looked for what stood out.** I evaluated anomalous behaviors and loss patterns to surface potential fraud indicators for further investigation.
4. **Worked with the experts.** I partnered with a fraud SME (subject matter expert) and consumer credit stakeholders to turn the findings into insights for fraud detection and portfolio strategy.

## What I took away

- **Losses tell a different story than counts.** Counting loss dollars, not only accounts, shows where the risk really sits.
- **Data needs a domain expert.** Partnering with a fraud SME helped turn what the data showed into insights for fraud detection and portfolio strategy.
- [NEEDS BRIAN: one more takeaway in your own words, if you'd like, that reveals nothing internal.]

## Say hi

If you want to talk about fraud analytics in general (not TD's data), find me on [LinkedIn](https://www.linkedin.com/in/brian-tea) or [email me](mailto:briantea716@gmail.com).
