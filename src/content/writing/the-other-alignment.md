
---
layout: ../../layouts/ArticleLayout.astro
title: "The Other Alignment"
description: "The quest to reach human-machine homonoia"
date: "03 AUG 2026"
category: "DEVELOPMENT, ALIGNMENT"
image: "/images/webb-galaxies-collision.jpg"
imageAlt: "Galaxies Colliding, captured by the James Webb Space Telescope"
imageCredit: "NASA, ESA, CSA, and STScI"
imageCreditUrl: "https://creativecommons.org/licenses/by/2.0/"
---

A few weeks ago some colleagues and I finished a ticket-to-PR agent pipeline. You give it a ticket, it comes back with a pull request. It works, truly. The first few times felt like magic, then the PRs started landing at two, three, five hundred lines and I lost track of where I was. Not “is this correct” (I could review that, eventually & painfully). What I couldn’t get back was the hundred small decisions made along the way. A default chosen over another default. An edge case handled this way instead of that way, because something had to be decided and the coding agent simply acted. None of that shows up in the diff. It shows up as behaviour, already resolved and shipped.

Do that ten times, the code still works. Do it fifty times, and I’m the nominal owner of a system I couldn’t explain if you asked me why it does what it does in the cases that actually matter.

## Alignment vs homonoia

Reviewing harder doesn’t fix this. The thing you’d need to review was never written down, because it never occurred to anyone that it needed writing down. Alignment discourse, all of it, is about getting the machine to track the human. Do what I meant, want what I want. Almost nobody talks about the other direction: me tracking it, staying inside the mental model of what it actually did while it did it. There’s an old Greek word for that kind of mutual understanding, homonoia. Alignment gets the agent to do the task as expected. Homonoia is what lets you still work with it in fullness afterward. You need the first to deploy the thing. You need the second to still own what you built with it.

I’m not the only one circling this. Thariq’s [unreasonable effectiveness of HTML](https://x.com/trq212/status/2052809885763747935) piece isn’t framed as an alignment problem at all, it’s framed as an output format problem, markdown is the wrong medium once you stop hand-editing every line an agent writes. But look at what the fix actually is: give humans something richer to hold in their heads, collapsible, navigable, shareable with other people who weren’t in the room. That’s homonoia showing up from the artifact side instead of the process side. Nobody’s calling it that yet. The instinct is there before the word is.

## Two families, same blind spot

This isn’t a dramatic one-time failure for me, it’s the ordinary shape of working with Claude day to day. I interrupt it constantly, mid-execution, to walk something back because it made a reasonable-sounding assumption I never clarified. Not a bug in my prompting. It’s what happens when you hand a loosely specified task to someone who doesn’t share your tacit context, because they were never in the room where that context got formed in the first place. Think of a talented junior under a seasoned expert. The junior isn’t stupid, the junior is missing information the expert doesn’t even know they’re withholding, because the expert never had to say it out loud to another expert before. You fix that with a conversation and not a better ticket.

The tools we have split into two families, and both assume the moment of misunderstanding is knowable ahead of time or visible after the fact.

- Front-load: interview yourself hard before you start, grill-me style, extract everything you already know you don’t know.
- Back-load: review the artifact once it’s done.

Both solve the problem from opposite ends of the clock, and both miss the thing that actually bites you: the unknown unknown, the assumption nobody thought to name because naming it never seemed necessary. At spec time it doesn’t exist yet. By review time it’s already been resolved without us knowing, baked into the behaviour instead of surfaced as a choice.

## The meeting, again

Which is the whole case for the meeting. I don’t think it’s a new idea, it’s an old one we already trust, just newly available on demand and without needing a second human free at the same time. Humans do meetings constantly and most of them look, in the room, like a waste of time. The value isn’t legible while it’s happening. It shows up later, when you’re the one person holding the small piece of context nobody wrote down, because you happened to be there when it surfaced. We tolerate a lot of noise for that occasional payoff. An agent doesn’t invent the mechanism, it just removes the scheduling cost.

Grill-me is closer to this than it looks. Same deep, unhurried meeting of minds, just collapsed into one session before anything starts. What’s missing isn’t the meeting itself, it’s that we only get one of them. Unknown unknowns need that same depth to recur, summoned whenever something escalates mid-execution, not scheduled once up front and never touched again.

## Where the tech actually is

Some of the plumbing already exists, more than I expected. Claude Code shipped voice mode with barge-in, you can talk to it and interrupt it out loud. But it’s voice as faster typing so far, not voice as meeting. Nothing marks a session as set aside for thinking without a conclusion yet. Nothing distinguishes a quick correction from something that genuinely needs to be worked out together. The interrupt is there. The room around it isn’t, not yet.

I don’t know yet if homonoia is something you build tooling for, or something you just have to keep choosing, meeting by meeting, eating the cost of looking inefficient every single time. But alignment alone was never going to get me there. Without homonoia, whatever I want to call the gains I’m getting from AI is really just authorship I’ve been giving away without me knowing it.
