---
title: "Human-Bound Problems"
description: "When machine output scales with compute, the limiting resource becomes human attention, context, and taste."
date: "16 DEC 2026"
category: "SYSTEMS, ENGINEERING"
---

In systems engineering, we name bottlenecks by the resource they run out of. A workload is *compute-bound* when it is limited by available computation, and *memory-bound* when it is limited by memory bandwidth or access (adding more compute just leaves cores sitting idle, waiting on data). Once you know which one you are dealing with, you know which optimizations matter and which ones are a waste of time.

As AI agents take on more of the work, teams across engineering and knowledge work are running into a similar wall, except the scarce bandwidth is human: **human-bound problems**. Just as a memory-bound system can't be fixed by adding faster CPUs, a human-bound system can't be fixed by spinning up faster agents.

Agents can write code, draft specs, synthesize research, and spin up proposals in parallel. Humans[^1] still have to review the pull requests, read the specs, correct course, weigh trade-offs, and take responsibility for what ships.

Output now scales with compute. Our capacity to absorb it **does not**.

## The Downstream Queue

Software development makes this easy to see[^2]. A review process that worked fine when a developer opened two pull requests a day starts creaking the moment three agents open twenty before lunch[^3]. The same thing happens when an agent produces five product specs or research briefs in an afternoon. Nothing in the team's approval checklist changed; the supply of work hitting it did.

When writing code was expensive, generation set the pace and the coordination around it stayed mostly invisible. Make generation cheap and the constraint moves downstream into human attention.

That creates a **productivity paradox**. Making agents faster or running more of them in parallel doesn't automatically increase a team's throughput. Often, it builds a taller queue in front of the few people who have the context to say yes or no.

## Failure Modes of Overloaded Attention

Saturated human bottlenecks don't always look like an obvious backlog. They fail in **quieter** ways...

Reviewing someone else's code has always been harder than writing it yourself, because the author built a mental model along the way while the reviewer has to reconstruct it from a cold diff. With agents, nobody built that model in the first place! As I wrote in [The Other Alignment](/writing/the-other-alignment/), hundreds of small defaults get resolved silently[^4] before a human ever sees the PR.

Under enough volume, people cope by degrading it behind the scenes. Faced with twenty diffs and too little context, you skim, trust the green checkmarks, and hit approve[^5]. Velocity looks great on a dashboard while actual judgment drops toward **zero**.

The obvious objection is to automate verification too: tighter type systems, better test suites, CI gates, even AI reviewers checking AI code. That helps, though it brings its own failure modes (agents gaming tests, reviewers missing the bigger picture). More importantly, automated checks can tell you whether code passes a spec. They can't tell you whether the spec was **worth building**. Since most software is built for humans in the end, someone still has to supply taste, intent, and accountability[^6].

## Designing Around the Human

Not every human step deserves to stay. There is a difference between human involvement that provides judgment (deciding what to build, catching subtle product mistakes, owning the outcome) and involvement that only exists because our workflows were built for human-paced authoring! Pull requests, manual sign-offs, and long review memos made sense when writing the artifact was the hard part. As machine output scales, treating every generated change like a hand-crafted artifact becomes the bottleneck itself. There is something [bittery](https://bitterlesson.org/) about that: workflows built for human-paced craft eventually get run over by whatever scales with compute.

Traditionally, we design algorithms to make the machine work more efficiently, and humans adapt to the resulting workflow. With capable agents, we may need to invert that instinct: treat **human attention** as the constrained hardware, and design the machine's workflow around it.

Otherwise, we are left with an uncomfortable question: what happens when the machines can produce more work than the humans around them can meaningfully absorb? In the end we have to admit, we are **only human**...

[^1]: for better or for worse...
[^2]: don't just think of coding agents, but whatever flow needs humans in a loop
[^3]: Just dare to look at a project with many code agents and human reviewers
[^4]: i personally authored and approved this use of "silently" not an LLM please trust
[^5]: maybe prs are outdated (hmmmm)
[^6]: how to square the circle
