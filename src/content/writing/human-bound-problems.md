---
title: "Human-Bound Problems"
description: "When machine output scales, the limiting resource becomes human processing..."
date: "16 DEC 2026"
category: "SYSTEMS, ENGINEERING"
---

In systems engineering, we name bottlenecks by what runs out first. A workload is *compute-bound* when limited by computation, and *memory-bound* when limited by memory bandwidth (adding more cores just leaves them idle, waiting on data).

AI agents are pushing teams into a similar wall, except we get **human-bound problems**. Just as faster CPUs don't fix a memory-bound system, faster agents don't fix a human-bound one.

Agents can write code, draft specs, and spin up proposals in parallel. Humans[^1] still have to review the PRs, weigh trade-offs, and own what ships.

Output now scales with compute. Our capacity to absorb it **does not**.

## The Downstream Queue

Software makes this easy to see[^2]. A review process built for two pull requests a day starts creaking when three agents open twenty before lunch[^3], or drop five specs in an afternoon. The approval checklist didn't change; the supply of work hitting it did.

When writing code was expensive, generation set the pace. Make generation cheap and the constraint moves downstream into human attention.

That creates a **productivity paradox**: running more agents in parallel often just builds a taller queue in front of the few people with context to say yes or no.

## Failure Modes of Overloaded Attention

Saturated human bottlenecks don't always look like an obvious backlog. They fail in **quieter** ways...

Reviewing someone else's code has always been harder than writing it: the author built a mental model along the way, while the reviewer reconstructs it from a cold diff. With agents, nobody built that model at all. As I wrote in [The Other Alignment](/writing/the-other-alignment/), hundreds of small defaults get resolved silently[^4] before a human sees the PR.

Under enough volume, people cope by skimming: trust the green checkmarks and hit approve[^5]. Velocity looks great on a dashboard while actual judgment drops toward **zero**.

Automating verification (tighter types, better tests, AI reviewers) helps, though it brings its own failure modes. More importantly, automated checks can tell you whether code passes a spec, not whether the spec was **worth building**. Since software is built for humans, someone still has to supply taste, intent, and accountability[^6].

## Designing Around the Human

Not every human step deserves to stay. There's a difference between **judgment** (deciding what to build, catching subtle mistakes, owning outcomes) and **rituals** that only exist because authoring used to be slow. Pull requests, manual sign-offs, and long memos made sense when writing was the hard part. Treating every generated change like a hand-crafted artifact becomes the bottleneck itself. There is something [bittery](https://bitterlesson.org/) about that: workflows built for human-paced craft get run over by whatever scales with compute.

Usually we optimize algorithms for the machine and ask humans to adapt. With capable agents, we need to invert that: treat **human attention** as the constrained hardware, and design the machine's workflow around it.

Otherwise, we're left with an uncomfortable question: what happens when machines produce more work than we can meaningfully absorb? In the end, we have to admit we are **only human**...

[^1]: for better or for worse...
[^2]: don't just think of coding agents, but whatever flow needs humans in a loop.
[^3]: Just dare to look at a project with many code agents and human reviewers.
[^4]: i personally authored and approved this use of "silently" not an LLM please trust.
[^5]: maybe prs are outdated (hmmmm).
[^6]: how to square the circle?
