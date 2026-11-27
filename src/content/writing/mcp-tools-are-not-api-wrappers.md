
---
layout: ../../layouts/ArticleLayout.astro
title: "MCP tools are not API wrappers"
description: "The client is different this time … and forever"
date: "25 JUL 2026"
category: "ENGINEERING"
image: "/images/carina-nebula.jpg"
imageAlt: "The Cosmic Cliffs in the Carina Nebula, captured by the James Webb Space Telescope"
imageCredit: "NASA, ESA, CSA, and STScI"
imageCreditUrl: "https://creativecommons.org/licenses/by/2.0/"
---

When you’re building an MCP server on top of an existing service, the obvious move is to map your tools to your endpoints. One endpoint so one tool. Makes sense, right?

Wrong, duh.

“API mirroring” (what people are starting to call this pattern) assumes the client consuming your tools has the same needs as a frontend calling your REST API.

A UI knows exactly what sequence of calls to make and why. An LLM agent sees a flat list of tools and has to figure out what to do with them (up to some context window shenanigans). If your tools are atomic operations designed to be composed in specific sequences, the agent will try to compose them, fail, and fill the gap with whatever its training suggests.

## Could we actually map API calls to tool calls?

![The 2 patterns of API construction (yes they can be considered one)](/images/1-n.jpg)

*The 2 patterns of API construction (yes they can be considered one)*

### 1 → 1

Read operations are mostly 1→1: one API call, one tool, but with response massaging. Raw API responses are designed for code to parse and not for a model to reason about. Strip the IDs, pagination tokens, and fields the LLM will never use. What you return is context, and context has a cost (more on that in a bit).

### n → 1

Write operations are less obvious. Two patterns worth naming.

The first is routing. If “create a project” behaves differently depending on who’s calling (admin creation hits a different endpoint than user creation, say), you don’t expose that to the agent. One tool, `create_project`, takes a role argument and routes internally. The agent’s mental model is the thing that matters. POST vs PUT, idempotency conventions, role-based endpoint splits, none of that is the agent’s problem.

The second is sequencing. If creating a project means POST to `/projects`, then PUT to `/projects/{id}/settings`, then POST to `/projects/{id}/members`, that’s one tool. The agent shouldn’t have to know that step two requires the ID from step one. That’s protocol knowledge, not task knowledge. Collapsing sequential calls into a single tool keeps that knowledge in the implementation, not in the agent’s context window.

Both fail for the same reason: you exposed implementation topology to something that can’t reason about it reliably.

### 1 → n

One API call deconstructed into n tools doesn’t make sense context-wise (see what I did there). If you think you need this, it’s a signal the underlying API wasn’t designed for agentic use. That’s a different problem, addressed below.

## Error handling

API errors bubble up as status codes. Tool errors go back into the context window. A bare 404 tells a developer where to look; it tells an agent nothing actionable. The user of your error message is an LLM, not a human. An LLM-legible error says what failed, what was expected, and what to try next. A raw HTTP error hands the agent a number and hopes it figures it out. A nice article to get the juices flowing…

## Context cost

Every tool definition burns tokens before the agent does anything. Tool granularity is implicitly a token budget decision (few frame it that way, but it is).

![Two different tool call behaviours](/images/coco.jpg)

*Two different tool call behaviours*

Say you have a retrieval tool that returns K documents averaging N tokens each. Context cost per call: O(NK). Call that tool M times across a task: O(MNK). That number gets bad fast. Build a tool that returns summaries or semantic chunks instead of full documents plus their id for retrieval, bring N down to n where n << N then you can have a second tool for READ(id) which costs about N tokens, and tada:

O(MNK) becomes O(Mnk + N). The tool design is the optimization.

## When tool design isn’t enough

Sometimes wrapping a bad API with good tools only gets you so far. If the underlying service was never designed for agentic use, no amount of tool design fixes the mismatch. At that point you bite the bullet: build a separate agentic service (one that exposes the operations an agent actually needs, not the resources a REST client expects). Two services, two clients, two design philosophies. The UI still needs its atomic endpoints. The agent needs something shaped around what it’s trying to accomplish.

One surface can’t serve both, and pretending it can is where we get to accidents.

What you put in the context window, and whether the model can act on it, is the design. Tool definitions, response shapes, error messages (all context).

**An MCP server isn’t an API with a different transport.**
