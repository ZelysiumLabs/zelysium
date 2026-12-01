# Pool property tests

`cargo test --workspace --locked` exercises pool transitions and anchor history against an independent model. It checks backing conservation, note count, Merkle roots, anchor eligibility, capacity limits and byte-preserving failure behavior across deterministic generated sequences.

The model tests do not execute EVM contracts or establish production privacy. Their value is in checking the independent state machinery before its eventual settlement adapter is built.
