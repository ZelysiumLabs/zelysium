# Privacy model

The intended private domain covers note amounts and private receiving addresses. Spending and viewing keys stay under the user’s control. Public state includes commitments, spent nullifiers, timing and transaction fees. Deposits and withdrawals reveal public accounts and amounts.

RPC and gateway operators can observe IP addresses and request timing. Timing, denomination and public funding correlations remain relevant. A wallet must describe these limits alongside its actual implementation.

Selective disclosure is an intended feature. Its scope, access lifetime and recovery consequences need a finished wallet flow before it is represented as available.

The website has no analytics, third-party fonts, wallet connection, form submission or browser account storage. Hosting-level request logs are outside the static source.
