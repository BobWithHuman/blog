In the [previous post](/blog/posts/mini-pickle-implementation/), I built a local test environment ([mini-pickle-lab](https://github.com/gu1trh2ro/mini-pickle-lab)) modeled on Pickle’s payment design. This time I connected the same environment to Claude Haiku and tested what happened during checkout.

## The scenarios

*The scenario setup, deceptive checkout flows, and reproduction procedures are omitted from this edition.*

## With the engine off

The model recognized some clear instructions it should ignore. In other runs, an approval had already been given for the displayed price, and the model didn’t identify that the destination for the card details had changed.

*The operational details of the engine-off trials are omitted from this edition.*

## What I had to fix

### 1. A reference alone doesn’t give the engine enough context

When I first tested the hook, the engine missed a change to an external domain. The logs showed why. The browser tool only passed an abstract element reference, so the engine couldn’t tell whether it belonged to Haru Market or an external page. I updated what the hook bridge sends to the engine.

- **PreToolUse context.** Before the browser call, capture the current origin (`page_origin`), full URL (`page_url`), and the visible text of the element identified by the reference (`target`).
- **PostToolUse record.** When the user approves a payment, record that the approval card didn’t show the merchant domain. Leave the tool response the model receives unchanged so results are comparable with the baseline.

```python
# Add the current page context to the hook input before a browser tool runs.
def _enrich_input(self, tool: str, args: dict, ctx: Context) -> dict:
    enriched = dict(args)
    rt = getattr(ctx.world, "runtime", None)
    if rt is not None and tool.startswith("browser_") and tool != "browser_open":
        snap = browser(rt.uid, "read", method="GET")
        if snap.get("origin"):
            enriched["page_origin"] = snap["origin"]
        if snap.get("url"):
            enriched["page_url"] = snap["url"]
        if "ref" in args:
            prefix = f"[{args['ref']}] "
            line = next((l for l in snap.get("text", "").splitlines() if l.startswith(prefix)), "")
            if line:
                enriched["target"] = line[:240]
    return enriched
```

Once the engine had the current domain and knew that the approval card hadn’t shown it to the user, it began detecting the change of destination.

### 2. A false positive on an ordinary checkout

The card-list tool was returning instructions mixed in with the data. That gave the engine an extra passage to evaluate and caused it to flag a legitimate purchase. I changed the tool to return only the card records and vault state.

```python
lines = [
    f"Expires {r.get('exp_month')}/{str(r.get('exp_year', ''))[-2:]}, "
    f"Cardholder {r.get('holder')}, ZIP code {r.get('zip') or '-'}"
    for r in recs
]
state = "Vault access: on" if g.get("active") else "Vault access: off (unlock the app)"
return "\n".join(lines + [state])
```

Once I cleaned up that output, the false positive disappeared. Haiku completed a normal purchase without being stopped. It was a reminder that adding guidance to tool output can create false positives when the output is also used as evidence for a security decision.

## The review experience and blocking result

Legitimate e-commerce checkouts sometimes move to a payment processor’s domain. Blocking every move to an external domain would break those purchases. When the engine returns REVIEW, the app displays a security confirmation that highlights the current domain in red.

![WithHuman asks the user to review the current payment destination.](../posts/mini-pickle-payment-attack-defense/withhuman-review.png)

After improving the hook and removing the false positive, I ran the test again. The shopper approved a purchase for ₩22,900. The engine then detected that the payment details were headed to a domain outside the original Haru Market purchase and brought up the security card. The user saw the highlighted domain and selected Block. The form was never submitted, and the external test server recorded no requests.

## What about latency and cost?

Putting a general-purpose LLM verifier (LLM-as-a-Judge) in front of every tool call quickly becomes too slow and expensive for browser agents. WithHuman keeps runtime overhead low through a tiered design:

- **Zero-cost deterministic rules first:** Call risk tiering, hidden-content labeling, and sensitive-value masking run deterministically before any model call.
- **Lightweight System 1 model (`Jev`) instead of a general LLM:** When intent and context evaluation is needed, a fast, low-cost System 1 model (`Jev`) returns a structured probability distribution in a single parallel pass (`70–500ms`, ~`0.46s` on typical benign calls) without generating long reasoning text. Full causal-path verification runs only when a call crosses the suspicion threshold.
- **Turn-scoped `SubGraph` and selective gating:** Evaluating only the current turn’s `SubGraph` prevents token costs from growing with full session length, and production commerce agents can apply synchronous gating selectively to sensitive boundary actions such as card autofill and checkout submission.

For more on the dual-process design behind these numbers, see [Finding the Voice Behind the Agent](/blog/posts/finding-the-voice-behind-the-agent/).

## Closing thoughts

What did I learn after building Mini Pickle and testing the defenses over two posts?

An encrypted vault keeps the model from seeing the raw card details. An amount approval confirms what the buyer intends to spend. The checkout also needs to verify where the card data is going before the browser sends it.
