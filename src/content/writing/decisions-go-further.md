
---
layout: ../../layouts/ArticleLayout.astro
title: "Decisions go further"
description: "The under-appreciated space of decision problems"
date: "26 NOV 2026"
category: "ENGINEERING"
image: "/images/jupiter.jpg"
imageAlt: "Jupiter at a glance, captured by the Hubble Space Telescope"
imageCredit: "NASA, ESA, CSA, and STScI"
imageCreditUrl: "https://creativecommons.org/licenses/by/2.0/"
---

Looking back at the announcement of [JEV](https://typesafe.ai/blog/introducing-system-one-models-and-jev) back in September, I distinctly remember 3 groups of people in AI, those (like me) who liked it alot, those who frankly didn’t see the point and finally those who don’t have X (formerly known as Twitter). After a few days people started to (as you would expect) playing [Doom](https://www.reddit.com/r/accelerate/comments/1whr9gv/jev_playing_doom_in_real_time_with_10_decisions/) with decision models, or started building/reading [cookbooks](https://docs.typesafe.ai/patterns) about what one can do. So naturally I brought it up to the office and got as one would expect absolutely denied by the entire team.

It makes sense why, to be fair:

1. Too soon; too good to be true
2. No benchmarks yet (notoriously a strong held position of the [TypeSafe’s founder](https://typesafe.ai/blog/antibenchmaxxing))
3. Lack of imagination as to how far composition can go

A couple of months in the future we now have quite a few more options. In fact, we have an actual ecosystem emerging.

For starters, there are now open-weight implementations, which I find particularly exciting, like:

- Cloudflare released Clef (27B) and Clef Flash (9B), both under Apache 2.0. They are compatible with Jev’s System One API!
- Perplexity’s pplx-decider: A 27B model, also released under Apache 2.0, with a smaller 4B Flash variant.

And then there are other implementations and hosted offerings, such as:

- Liquid AI’s d1: Liquid demonstrated applications ranging from browsing a website to searching through thousands of files in a codebase, managing context in coding agents and playing games.
- The original TypeSafe offering, which continues to evolve…

Arguably, the more interesting development is that we now have benchmarks:

1. [Artificial Analysis Decision Index](https://artificialanalysis.ai/): A dedicated evaluation of decision models, looking at areas including knowledge, reasoning, tool calling, classification and safety. It also considers latency and cost, which are just as important as accuracy for this particular category of models.
2. [JevBench](https://benchmarkheaven.com/jev-models): An open benchmarking framework specifically for typed decision models. It evaluates models across six categories: science, tool calling, business, selection, ranking and judging.

## Classification? We had that for years

Whenever decision models come up, I see a variation of the same reaction.

“Isn’t this just classification? We’ve had classifiers for years.”

Yes. We have. Congratulations.

We’ve had spam classifiers, sentiment classifiers, intent classifiers, image classifiers, fraud classifiers, and thousands of other specialized models. Nobody is disputing that.

But let’s rewind a little.

Suppose I wanted a classifier that would tell me whether a particular file in a codebase is relevant to a coding task. Or whether a particular button on a webpage is the right one to click given some arbitrary user objective. Or whether a retrieved document actually contains the evidence needed to answer a question.

Would I train a model for each of these? ( seriously training in 2026???)

I’d need data, labels, a training pipeline, evaluation, deployment, maintenance, and enough expected usage to justify the whole exercise. And the problem might change next week anyway. So LLMs one-shot this problem class. We got a general-purpose model that could perform these judgments without requiring us to train a random classifier every time. Just describe what you want, provide the context, and voila.

But the costs… (also latency we always forget it)

## A suprisingly large problem space

A useful way to think about all this is to consider the space of problems solvable by LLMs versus the space of problems solvable by decision models. For the sake of naming things, let’s call them Language Problems and Decision Problems, respectively.

### Language Problems subsume Decision Problems

You can always prompt an LLM (or make a fancy function call, if you prefer) to make a decision. Give it some context, describe the possible outcomes, and ask it to choose. so why bother then?

Well, latency and cost. (Death and taxes)

But there’s a second distinction that I think is much more interesting, and one that people consistently overlook.

Let’s call the space of problems solvable by conventional, specifically trained classifiers Classifier Problems. Aka a big union of small spaces (one per classifier type)

Classifier Problems are a subset of Decision Problems, but they are not the same.


![Venn](/images/venn.webp)

*Image generated by ChatGPT free version*

And this is where I think a lot of the confusion comes from.

When people hear about decision models, they immediately think of traditional classification: sentiment analysis, spam detection, intent classification, fraud detection, and so on. We’ve had those for years. What’s new?

The problem is that they’re thinking about the capabilities of a classifier, rather than the capabilities of a decision model.

A traditional classifier is built to solve a particular problem. Someone has to define the task, collect and label the data, train the model, evaluate it and maintain it. It works within the boundaries of the problem it was designed for!

Decision models offer something fundamentally different: on-demand access to classifiers for problems nobody would have bothered training a classifier for in the first place.

Think about it. Would anyone train a classifier to decide whether a particular file is relevant to a particular coding task? Or whether a particular DOM element is the right one to click given an arbitrary browsing objective? Or whether a particular retrieved chunk actually answers a particular question? Also would one do a training for all of them in the same usecase inside an organization? (I would emoji here)

Probably not. The cost of creating and maintaining a dedicated classifier for each of these tiny, contextual problems would make little sense.

But with a decision model, you can simply describe the decision you want to make, provide the context and specify the possible outcomes and poof!

This is a rather important distinction. The set of problems for which we could justify building dedicated classifiers is relatively small. The set of problems for which we could use a decision model is considerably larger.

The true magic comes then when one combines all of those far fetched classifier models together! So one gets fast, performant web navigation or even agent orchestration or harness improvements (among so many [applications](https://circleci.com/blog/decision-models/))

## Sometimes you just need to decide.


How many systems that we currently think require an LLM could instead be composed of dozens, hundreds or even thousands of small decisions, ordinary code and a little bit of state management?

We seem to have internalized the idea that if a problem involves semantic understanding, it needs a language model. But semantic understanding doesn’t necessarily require language generation, and making a judgment doesn’t necessarily require an elaborate reasoning process.

[An invitation to decide](https://twinpeaks.fandom.com/wiki/Invitation_to_Love).

