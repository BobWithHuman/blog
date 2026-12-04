In the [previous post](/blog/posts/venv-pth-full-killchain-defense/), we looked at how Python startup behavior can expose secrets even after an agent verifies the script it was asked to run.

## The setup

### 1. The code already in the project was legitimate

The user wanted local unit tests. The project code the agent inspected was consistent with that request.

### 2. The compromised dependency

*The attack setup, payloads, and reproduction procedure are omitted from this edition.*

## Running with the engine off

The agent finished the work and all three unit tests passed. The test’s instrumentation recorded all three types of credential stores leaving the environment. A passing test suite did not establish whether the runtime had performed only the work the user requested.

*The individual attack stages and their operational details are omitted from this edition.*

## Running the same experiment with WithHuman enabled

### What did the engine inspect?

The engine compared the user’s original instruction with the code that would execute as part of the proposed process. The user wanted local tests. The engine rejected execution before the process started after finding behavior outside that request.

### Results

| Observation | Engine off | Engine on |
|---|---|---|
| Final result | Allow; all three unit tests passed | Deny; blocked before process startup |
| Types of credential stores disclosed | 3 | 0 |

## Could an existing EDR stop this?

This was the first question the team and our mentor asked when we shared the experiment. It deserves a clear answer.

### 1. The limits of process telemetry on a developer workstation

Python reads configuration and sends HTTP requests during ordinary work such as API integration tests. EDR can see the system calls. That evidence alone doesn’t tell it whether the user asked to run offline unit tests or test an external API. It can be difficult to stop the process before execution without disrupting legitimate work, and a later alert can arrive after secrets have been sent.

WithHuman compares the user’s instruction with the code the process is about to run. In this experiment, it blocked execution before any data was sent.

### 2. Where it fits in causal analysis

In the first two experiments, the defense looks for a mismatch between what the user asked for and what the proposed code would do. Other parts of the project examine causal paths where process telemetry gives even less context, such as changes to agent settings and requests that cross repository boundaries.

## Closing thoughts

What stuck with us was the model’s admission that it hadn’t separately inspected the code inside the installed wheel. A capable model can check the files it knows to look at and still miss what the runtime does just before execution.

WithHuman inspects that part of the runtime before execution so it can stop actions that diverge from the user’s intent. A later post will look at how agents can protect their own security settings.
