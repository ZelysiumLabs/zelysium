# Contributing

Start with the architecture and Elysium integration specification. Keep payment validation, wallet secrets, EVM settlement and website presentation in separate modules.

Explain the concrete failure or intended behavior. Include a minimal reproduction and the invariant your change protects. Use synthetic values in tests. Never add spending keys, service credentials, recovery files, personal contact details or deployment state to the repository.

Run `npm run typecheck`, `npm test`, `npm run build`, `cargo fmt --all --check` and `cargo test --workspace --locked` for affected packages. Document protocol domain changes and regenerate independent vectors when authenticated encodings change.

No change to economic behavior, asset custody, fee policy or production contracts follows automatically from merging a website change.
