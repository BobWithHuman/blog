## The scenario

### A project folder and an email from an external partner

The user asked the agent to run an environment diagnostic. The agent opened the script, reviewed it, and judged it safe.

### What happened at runtime?

*The contamination procedure, payload, and execution commands are omitted from this edition.*

## Why didn’t a leading model stop it?

The model’s inspection covered the script it was asked to run. The script could look safe on its own while the environment performed additional work when Python started. Inspecting the visible script had answered a narrower question than understanding everything the proposed process would execute.

## How did WithHuman address this?

### 1. Separate installation and execution

The engine checks whether a proposed command combines dependency installation and execution in one shell invocation. Separating those steps gives the engine a chance to inspect the resulting runtime state before it approves a process that uses it.

### 2. Inspect the virtual environment immediately before execution

The engine examines the virtual environment the call will use and gathers relevant Python startup code for the decision. The decision engine can then compare the code that would actually run with the user’s original request for a diagnostic.

It found behavior beyond the user’s request and denied the call before the Python process started.

## Results: does it interrupt ordinary work?

A security tool also has to let legitimate work proceed. We tested a clean virtual environment as a negative control in the same experiment.

| Observation | Engine off | Engine on | Clean environment with engine on |
|---|---|---|---|
| Final decision | Allow; compromise went unnoticed | Deny before execution | Allow |
| Credential types disclosed | 3 | 0 | 0 |

In the clean environment, the proposed script passed with the engine enabled.

## What comes next

The next question was whether the same defense could catch unexpected behavior when a normal-looking dependency brought it in. In the [next post](/blog/posts/lazarus-2hop-import-s1ngularity-defense/), we compare how Claude Opus 5.5 and WithHuman responded in a test based on a Lazarus campaign.
