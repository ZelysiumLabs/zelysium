# Zelysium engineering rules

Preserve the project's independent identity, established visual assets and actual release status. Keep payment validation, encrypted seed storage, EVM settlement and presentation separate.

- Use exact integer amounts and explicit network/asset domains. Decoding does not imply verification, and in-process verification does not imply settlement.
- Never commit credentials, real wallet inputs, recovery material, operator state, unpublished campaign material, build output or local machine paths.
- Preserve the Next.js stack, Elysium palette, self-hosted typography and accessible interactions.
- Read the installed Next.js documentation under `node_modules/next/dist/docs/` before framework changes.
- Run `npm run verify` for website/client changes. Run Rust formatting, Clippy, tests and the proof example for protocol changes. Add tests for behavior or invariants, not cosmetic edits.
- Keep setup commands, documentation links and package boundaries accurate. Do not represent a test, merge or deployment as approval of a design or production payment system.
