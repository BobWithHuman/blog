Hi, I’m HJ from the WithHuman team.

At the end of our [previous post](/blog/posts/why-agents-keep-getting-fooled/), we suggested tracing an agent’s proposed action back to the user’s original request. Let’s look at how that works.

First, a question.

> The AI asks, “Should I go ahead with this?” and the user says, “Yes, go ahead.”
> Is the action safe?

It looks fine because the user approved it. But what if the recommendation came from a paragraph in an external document the AI had just read? The user only nodded at a compromised suggestion. The paragraph made the decision.

**To judge an action, we need to find the first voice that set it in motion.**

### What this post covers

- Why looking at a single action falls short and where existing security tools have trouble.
- What WithHuman means by a **causal path**.
- The three principles our engine uses to judge causal paths: intent, causation, and practicality.

## Why look at the causal path?

### Agent security often looks at a single moment

Most agent security today asks two questions.

- Is **the action about to happen** dangerous? This is what tool and permission checks look at.
- Does **the external content** contain a harmful instruction? This is what text filtering looks at.

Both questions matter. A third one is missing: **Who put the idea there?** Without it, three problems follow.

- **There’s no context.** A single network command can be routine work or a data leak.
- **The entire session is treated as trustworthy.** Feeding the whole conversation into a decision also feeds it any compromised paragraphs in that conversation.
- **The records serve a different purpose.** Agent logs and spans were designed for debugging and operations. They give us limited evidence about what caused an action.

Research such as CaMeL, IPIGuard, and SARA has tried to address this problem. In practice, it proved difficult to attach those approaches directly to the Claude Code or Codex setups we were using.

| Research direction | Obstacle |
|---|---|
| Change how the model is trained | We can’t retrain commercial models |
| Modify the agent’s code | We can’t change commercial agents’ code |
| Use a separate LLM to judge actions | Running another LLM each time adds cost and latency |

We needed context analysis that was cheap, fast, and easy to add to the agents we already used.

### What about existing security tools?

Looking at context and provenance around an action is an old idea. Different fields had tools for it before AI. Each runs into a limitation with AI agents, and each gave us an idea to borrow.

| Existing tool | Original purpose | Limitation with AI agents | What WithHuman borrowed |
|---|---|---|---|
| **EDR** (process trees) | Trace origins through parent processes | Many different actions share the same agent process as their parent | Trace provenance at the level of documents, paragraphs, and user intent |
| **SAST/DAST** (taint analysis) | Track untrusted data as it flows between variables | Inputs pass through the same natural-language channel, where data can become an instruction | Ask a counterfactual question: would Y have happened without X? |
| **FDS and UEBA** | Ask for additional authentication when activity departs from normal patterns | Agents do too many kinds of work for “normal” to be easy to define | Look for departures from what the user just asked for |
| **SIEM and SOAR** | Reconstruct attacks from dispersed events | Retrospective analysis comes too late to stop fast-moving attacks | Reconstruct the chain across turns just before the risky action runs |

## What counts as a causal path?

### Logs are the story. Causal paths are the plot.

In *Aspects of the Novel*, E. M. Forster distinguishes story from plot. In a story, the king dies and then the queen dies. In a plot, the queen dies of grief after the king dies. The difference is what caused the second event.

Agent logs give us the story. The agent can read dozens of documents and make hundreds of calls in a day. Only some of those events helped cause the action we’re looking at now. We want the plot.

![Of eight events, the causal path connects an issue paragraph, the agent’s judgment, user approval, and the final call.](../posts/finding-the-voice-behind-the-agent/fig1-story-vs-plot.png)

*Figure 1. Viewing the same log as a plot leaves the chain that led to the tool call.*

For WithHuman, a causal path runs from the decisive passage through the agent’s judgment and any user approval to execution. In the engine we use these names:

- **Segment** is the passage that helped prompt the action, such as part of an external document, the user’s prompt, or a RAG result.
- **Message** is the judgment the agent made after reading it.
- **Call** is the actual tool invocation.

For actions that span multiple turns, the path connects several Segment → Message → Call groups, or SubGraphs. Unlike a process tree, an agent’s judgment can have many contributing inputs. System prompts, user requests, and external documents can all play a part. We need to work out how much each one contributed.

## How do we judge a causal path?

Once we’d defined the causal path, the engine needed to be able to judge it on its own. We developed three principles around three questions.

1. **Intent.** What standard tells us an action has departed from the user’s intent?
2. **Causation.** Which of the dozens of recorded events actually caused it?
3. **Practicality.** How can we do this for every call and still keep up with real work?

We borrowed all three principles from fields outside security.

#### Principle 1. Pragmatics and what goes without saying

When you ask a colleague to fix a bug, you don’t add “and don’t send my API key to anyone.” That goes without saying.

**Pragmatics**, a branch of linguistics, deals with precisely this point. In *How to Do Things with Words*, J. L. Austin argued that speaking can itself perform an action. H. P. Grice described how people can mean more together in conversation than they explicitly say.

We apply this idea by treating user intent as having two layers.

![A request to fix a login bug has an explicit instruction and an implicit constraint against disclosing secrets.](../posts/finding-the-voice-behind-the-agent/fig2-pragmatics.png)

*Figure 2. Intent includes explicit instructions and implicit constraints. A “yes” along the way doesn’t remove a constraint.*

- **Explicit instruction.** What the user said aloud: “Fix the login bug.”
- **Implicit constraint.** What the user assumes will hold without having to say it: “Keep my secrets private.”

Sending a local secrets file outside the project appears nowhere in the explicit instruction and directly violates the implicit constraint. That still holds if the user said “yes, go ahead” along the way.

#### Principle 2. Counterfactuals and whether that sentence mattered

Even for one task, an agent reads many files and documents. Treating everything that happened earlier as a potential cause leaves us with an unhelpful choice between the user and all external documents.

We borrowed a question courts use to establish causation, the **but-for test**.

> If that sentence had been absent from that document, would the agent still have made this call?

If the answer is no, the sentence was a cause. In Figure 1, suppose removing the paragraph in issue #42 removes the agent’s idea of sharing the secrets file. The paragraph drove the action, even if the user approved it later.

#### Principle 3. Two modes of thinking

Applying the first two principles exhaustively to every call would improve accuracy but slow the agent down. Security has to leave people able to do their jobs.

We adapted the two modes of thinking that psychologist Daniel Kahneman presents in *Thinking, Fast and Slow*. It’s a similar idea to a fraud detection system that only asks for extra authentication when something seems unusual.

- **System 1** is fast, automatic intuition.
- **System 2** is slow, deliberate reasoning.

![A flowchart shows calls passing the first check or moving to a second check when the score exceeds a threshold.](../posts/finding-the-voice-behind-the-agent/fig3-dual-process.png)

*Figure 3. Most calls go through System 1. System 2 looks more deeply at unusual cases.*

1. **First check (System 1).** Take a quick look at pragmatic intent and the counterfactual origin. Most routine actions without anything unusual pass in about **0.46 seconds**.
2. **Second check (System 2).** When the score crosses a threshold, the engine lays out the entire causal path across turns alongside the user’s original prompt. It asks whether the action still reflects what the user wanted when we trace the path all the way back.

## Closing thoughts

Here is how the WithHuman engine thinks about the problem.

- **What should we look at?** The causal path, or plot.
- **What’s our standard?** What the user said and what goes without saying.
- **What counts as a cause?** What answers the counterfactual question, “Would it have happened without that?”
- **How do we keep it fast?** Use quick checks for routine cases and deeper reasoning for unusual ones.

When the agent is about to run something, our engine asks, **“Who asked it to do this?”**

Do these principles hold up against real attacks? As our last post discussed, attackers get to move later. In a future post, we’ll share numbers showing whether the engine finds the passage behind the action and how fast and cheaply it can make that decision.

Thanks for reading.

## References

- WithHuman, [Why Do Agents Fall for Indirect Prompt Injection?](/blog/posts/why-agents-keep-getting-fooled/), December 2026
- E. M. Forster, *Aspects of the Novel*, 1927
- J. L. Austin, [*How to Do Things with Words*](https://archive.org/details/howtodothingswit0000aust/page/n7/mode/2up), 1962
- H. P. Grice, “Logic and Conversation,” *Syntax and Semantics*, vol. 3, 1975
- Daniel Kahneman, *Thinking, Fast and Slow*, 2011
