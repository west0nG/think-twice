# Think Twice

[Open the prototype](https://think-twice-theta.vercel.app)

Both cases use the Think Twice Card ending in 4821.

- **Routine payment.** Karen → Wallet → Tap to pay at Oak Market. The $18.42 payment completes immediately and Emily receives no alert.
- **Suspicious payment.** Karen → Messages → open the thread → open the link → Pay $12.75. Think Twice pauses the payment. Emily can inspect the evidence, ask Karen for more information, allow one retry, or decline. Approval alone does not send money. Karen can return to checkout and complete the payment herself or cancel the request.

Karen’s Settings includes three text sizes and the review arrangement, which explains what Emily can see. The reset button clears the demo. Both roles share state in the same browser profile, including across tabs. Payments, risk detection, and notifications are simulated. All names, phone numbers, and domains in the scenarios are fictional.

Run locally with `python3 -m http.server 8080 --directory public`.
