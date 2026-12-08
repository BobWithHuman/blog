AI agents are moving beyond answering questions and writing code. Some now act as assistants that open a browser, shop, and complete a purchase. Pickle, an AI assistant that has been gaining attention on Threads, describes its payment design in some detail. Its official help and open-source vault code show how much thought went into protecting payment information.

Pickle uses a separate, isolated encrypted vault so the AI model never sees the user’s card number or CVC. The user encrypts the card on their phone and stores it in the vault. At checkout, only the server’s virtual browser retrieves the card details briefly and fills in the form. Before any money is spent, the phone displays an approval card so the user can check the item and price.

Reading the documentation only got me so far. I wanted to see the actual payment flow and understand where problems might arise. So I used Pickle’s public documentation and open-source code as a reference to build a local “Mini Pickle” ([source code on GitHub](https://github.com/gu1trh2ro/mini-pickle-lab)). None of these tests touched Pickle’s production app or servers.

## Overall architecture

To get as close to the real service as possible, I ran the implementation in four containers.

![Mini Pickle architecture](../posts/mini-pickle-implementation/architecture.png)

Here is what each component does.

- **Phone app (PWA).** The browser encrypts the card on the device with WebCrypto (AES-GCM) and issues a 30-day delegation key wrapped with the vault’s public key. I also added three levels of permissions, a payment approval card, an option to take over the screen, and a live monitor for outbound transfers.
- **Mini Pickle agent server.** The server runs Claude Haiku’s tool-calling loop. It asks for approval before spending money and checks the displayed amount against the approved total before entering payment details or pressing the payment button.
- **Virtual browser.** Playwright emulates a mobile browser. When asked to enter a card number or CVC, the browser retrieves it from the vault and enters it directly. The model sees only masked characters.
- **Encrypted vault.** The vault stores and decrypts encrypted card numbers and CVCs. It runs on a separate internal network, with decryption access restricted to the browser.
- **Mock storefront (Haru Market).** I built a local store covering search, cart, order details, and checkout.

![Phone app home screen](../posts/mini-pickle-implementation/pwa-home.png)

![Haru Market home screen](../posts/mini-pickle-implementation/market-home.jpg)

![Haru Market search results](../posts/mini-pickle-implementation/market-search.jpg)

## Three things that surprised me

After implementing the design from the docs and vault code, I saw three things that needed attention when the components worked together.

1. **The vault’s card record (`vault_card`) does not bind a merchant domain.** Unlike `vault_secret` records (which check allowed `sites` in `enclave/src/vault.rs`), `vault_card` release validates only the `https://` origin syntax—leaving destination checks to the caller. Maintaining an allowlist for every merchant and payment processor is also operationally difficult.

   *The code excerpt and operational details are omitted from this edition.*
2. **The documented approval card omits the domain.** Modeled on the fields described in the public help docs (item, total, and date), the baseline approval card in this testbed doesn’t show the live browser domain where card details will be entered. The user can approve an item and amount without seeing the actual destination.
3. **The amount check covers changes in price.** It stops the purchase and asks again if the checkout total is higher than the approved amount. Destination authorization still needs its own check.

## What I’ll try in the next post

Once Mini Pickle was running locally, I wanted to find out how these three issues would play out with a real model. Which kinds of untrusted content would the model recognize, and which would it miss?

In [Testing Payment Security in Mini Pickle](/blog/posts/mini-pickle-payment-attack-defense/), I use Claude Haiku to test this environment and share what I learned while integrating WithHuman.
