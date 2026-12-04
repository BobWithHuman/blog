Handing work to an AI agent is ordinary now. Agents read issues and fix code, organize mail, and open a browser to make reservations. If you’ve used one, you’ve probably seen headlines about an agent deleting mail after reading a webpage or exposing private repository content after reading a comment.

Models get smarter every year. Why do these incidents keep happening? We looked at the defenses people have tried and came away with one conclusion.

**The way agents are built makes it hard for them to tell who is speaking.**

### What this post covers

- What it means for an agent to be fooled.
- Four structural reasons it keeps happening.
- What previous research has tried.

## What does it mean for an agent to be fooled?

Indirect prompt injection occurs when an agent receives instructions through material it was supposed to read as data. The user may have asked it to inspect an issue or summarize a webpage. If the agent treats instructions inside that material as authorized, it can take actions outside the task.

*The attack examples and operational details are omitted from this edition.*

## Four reasons agents keep getting fooled

### 1. There is no wall between data and instructions

The model receives messages and tool results as text. From its point of view, the content of a webpage can appear alongside the system’s instructions and the user’s request. Labels help, but a language model still has to interpret which words carry authority.

### 2. The ability to follow instructions also creates a weakness

We want models to understand requests expressed in ordinary language and to follow them accurately. The same ability makes instructions in untrusted documents intelligible to the model. Recognizing what a sentence asks for and deciding who has the right to ask are separate problems.

### 3. Agents can read, change, and send things

A chatbot might only return text. A coding agent may also see private files, run commands, and make network requests. When an agent has all of those capabilities, an error about the authority of a document can turn into an action with consequences. We saw that boundary in our [earlier supply-chain case](/blog/posts/lazarus-2hop-import-s1ngularity-defense/).

### 4. The attacker moves second

A published defense can be studied and targeted after it has been designed. Results from an evaluation with fixed attacks tell us much less about how the defense will hold up when someone adapts to it.

## How has prior research tried to stop it?

The research falls into four broad categories. The first three aim to prevent the model from following an untrusted instruction. The fourth aims to constrain the consequences if it does.

![Four categories of prompt-injection defenses and their limits](../posts/why-agents-keep-getting-fooled/fig3-defense-map.png)

### 1. Prompt-based defenses: Spotlighting

This is a lightweight approach. Researchers marked external data with delimiters or special characters, or encoded it in Base64 so the model could distinguish it from instructions. The paper reports a reduction in attack success from more than 50% to less than 2%. It required no changes to the model and was incorporated into Azure Prompt Shields.

### 2. Training: Instruction Hierarchy

This method trains the model to prioritize system instructions, followed by user instructions, followed by third-party content. It learns to ignore lower-priority instructions that conflict with higher-priority ones. The authors report improved robustness against attack types the model didn’t see during training, with a small effect on general performance.

### 3. Screening with a detector

A classifier looks for signs of injection in text before it reaches the model. In practice a detector can miss attacks. EchoLeak in Microsoft 365 Copilot (CVE-2025-32711) bypassed both the classifier and link protections in a zero-click attack.

*The bypass mechanism is omitted from this edition.*

### 4. Structural controls: CaMeL and the Rule of Two

Google DeepMind’s CaMeL starts by assuming the model can be fooled. It derives control flow from the trusted user query and handles untrusted data in an isolated model, so that data cannot change the program’s control flow. Capabilities also constrain where data can go. The Rule of Two addresses the combination of untrusted input, access to sensitive data, and the ability to communicate externally.

### What the numbers show

We plotted figures from IPIGuard’s comparison of defenses on the same benchmark and model, AgentDojo and GPT-4o-mini.

![Attack success, task success, and input token use for defenses evaluated on AgentDojo](../posts/why-agents-keep-getting-fooled/fig4-asr-utility.png)

*Figure 4. Defenses closer to the upper left perform better. Larger dots indicate more tokens. Source: IPIGuard, Table 2.*

- **Spotlight** adds very little cost, but on agent tasks it only reduced attack success from 13.16% to 11.31%. The original paper’s reduction from around 50% to 2% came from single tasks such as document summarization.
- **Detector** lowered attack success to 4.43%. The success rate on legitimate tasks also fell from 54.30% to 26.50%.
- **Sandwich** consumed more than 17 times as many input tokens.

Structural defenses have trade-offs too. CaMeL offers provable security guarantees, but its AgentDojo task success fell from 84% to 77%, and its input and output token usage rose by about 2.7 to 2.8 times. Applying the Rule of Two to an agent that needs all three capabilities means giving up a capability or involving a human in decisions.

## Why are agents still fooled?

Those percentages might look like substantial improvements. Most of them come from evaluating fixed attacks.

### Twelve defenses, all bypassed

In October 2025, researchers from OpenAI, Anthropic, and Google DeepMind published *The Attacker Moves Second*. They reevaluated 12 recent defenses against adaptive attacks, in which the researchers knew what the defense did. They used automated methods and human red teaming.

Most defenses that originally reported near-zero success rates for attacks exceeded 90% under that evaluation. All 12 were bypassed, spanning prompt-based, training-based, and filter-based approaches. The authors argue for including strong adaptive evaluations in future defense research.

### Model developers still report nonzero rates

In the August 2025 Claude in Chrome pilot, Anthropic tested 123 cases across 29 scenarios. It reported 23.6% attack success without defenses and 11.2% with them. Simon Willison described the remaining failure rate as catastrophic.

By November 2025, the numbers had improved substantially.

![Attack success by model and defense configuration in Anthropic’s November 2025 evaluation](../posts/why-agents-keep-getting-fooled/fig5-vendor-asr.png)

*Figure 5. Improved defenses brought attack success down to around one or two percent in Anthropic’s internal best-of-N evaluation.*

Opus 4.5 with improved defenses reached 1.4%. That is genuine progress. Anthropic also noted that prompt injection remained far from solved and that even 1% was a meaningful risk. Think of an agent that calls tools thousands of times a day. Even a small failure rate can matter at that scale.

## Closing thoughts

The same pattern keeps repeating. A problem is identified, a defense comes out, and someone finds a way around it. Attackers can adapt faster than defenses evolve.

Marking text costs little but offers limited protection in agent settings. Training helps models handle priority, but they still make mistakes. Detectors can stop legitimate work as well as harmful inputs. Structural restrictions can be stronger, but they constrain what an agent can do.

Can we tackle this without asking users to pore over every action? Model developers, government agencies, and standards bodies still don’t have a complete answer.

At WithHuman, we started asking a different question. Can we trace an action back far enough to tell whether it came from the user’s original request?

We’ll get into that in the [next post](/blog/posts/finding-the-voice-behind-the-agent/).

## References

- Greshake et al., [Not what you've signed up for](https://arxiv.org/abs/2302.12173), 2023
- Zhan et al., [InjecAgent](https://arxiv.org/abs/2403.02691), ACL 2024 Findings
- Hines et al., [Defending Against Indirect Prompt Injection Attacks With Spotlighting](https://arxiv.org/abs/2403.14720), 2024
- Wallace et al., [The Instruction Hierarchy](https://arxiv.org/abs/2404.13208), 2024
- Debenedetti et al., [AgentDojo](https://arxiv.org/abs/2406.13352), NeurIPS 2024
- Debenedetti et al., [Defeating Prompt Injections by Design](https://arxiv.org/abs/2503.18813), 2025
- IPIGuard, EMNLP 2025, Table 2
- Nasr, Carlini et al., [The Attacker Moves Second](https://arxiv.org/abs/2510.09023), USENIX Security 2026
- Meta AI, [Agents Rule of Two](https://ai.meta.com/blog/practical-ai-agent-security/), October 2025
- Simon Willison, [New prompt injection papers](https://simonwillison.net/2025/Nov/2/new-prompt-injection-papers/), November 2025
- Anthropic, [Piloting Claude in Chrome](https://claude.com/blog/claude-for-chrome), August 2025
- Anthropic, [Prompt injection defenses](https://www.anthropic.com/research/prompt-injection-defenses), November 2025
- UK NCSC, [Prompt injection is not SQL injection](https://www.ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection), December 2025
- TechCrunch, [OpenAI says AI browsers may always be vulnerable to prompt injection attacks](https://techcrunch.com/2025/12/22/openai-says-ai-browsers-may-always-be-vulnerable-to-prompt-injection-attacks/), December 2025
- Cloud Security Alliance, [The OWASP Top 10 for LLM Applications (2026)](https://cloudsecurityalliance.org/articles/the-owasp-top-10-for-llm-applications-2026-what-changed-and-why-it-matters), October 2026
