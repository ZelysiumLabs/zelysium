import test from "node:test";
import assert from "node:assert/strict";
import {
  ElysiumClient,
  networks,
  parseUnits,
  formatUnits,
  toNoteUnits,
  quantity,
} from "../packages/elysium/src/index.mjs";
test("decimal conversion is exact above JavaScript safe integer range", () => {
  assert.equal(
    parseUnits("9007199254740993.123456789012345678"),
    9007199254740993123456789012345678n,
  );
  assert.equal(formatUnits(parseUnits("17.003")), "17.003");
  assert.equal(formatUnits(12n, 0), "12");
});
test("invalid, imprecise and overflowing amounts are refused", () => {
  for (const s of ["-1", "1e18", "1.0000000000000000001", " 1", "01", "NaN"])
    assert.throws(() => parseUnits(s));
  assert.throws(() => parseUnits((2n ** 256n).toString(), 0));
});
test("note units reject rounding and signed range overflow", () => {
  assert.equal(toNoteUnits(1000000000n, 1000n), 1000000n);
  assert.throws(() => toNoteUnits(1001n, 1000n));
  assert.throws(() => toNoteUnits(2n ** 63n, 1n));
  assert.throws(() => toNoteUnits(-1n, 1n));
});
test("RPC quantities must be canonical", () => {
  assert.equal(quantity("0x1863d"), 99901n);
  for (const q of ["0x", "0x00", "99901", "0x-1"]) assert.throws(() => quantity(q));
});
const mock =
  (result, idOffset = 0) =>
  async (_url, init) => {
    const req = JSON.parse(init.body);
    return {
      ok: true,
      json: async () => ({
        jsonrpc: "2.0",
        id: req.id + idOffset,
        result: typeof result === "function" ? result(req) : result,
      }),
    };
  };
test("wrong network fails before reading a block", async () => {
  const c = new ElysiumClient({ fetch: mock("0x1") });
  await assert.rejects(c.status(), /Wrong Elysium network/);
});
test("response IDs prevent mismatched reads", async () => {
  const c = new ElysiumClient({ fetch: mock("0x1863d", 1) });
  await assert.rejects(c.assertChain(), /Mismatched/);
});
test("read-only client cannot submit transactions", async () => {
  const c = new ElysiumClient({ fetch: mock(null) });
  await assert.rejects(c.rpc("eth_sendRawTransaction", ["0x"]), /read-only/);
});
test("network status parses exact integer observations", async () => {
  const c = new ElysiumClient({
    fetch: mock((r) =>
      r.method === "eth_chainId"
        ? "0x1863d"
        : { number: "0x100", timestamp: "0x123", hash: "0x" + "a".repeat(64) },
    ),
  });
  const s = await c.status();
  assert.equal(s.blockNumber, 256n);
  assert.equal(s.chainId, 99901);
});
test("unsafe endpoints and malformed hashes fail locally", async () => {
  assert.throws(
    () => new ElysiumClient({ network: { ...networks.mainnet, rpcUrl: "http://localhost:1" } }),
  );
  const c = new ElysiumClient();
  await assert.rejects(c.receipt("not-a-hash"), /Invalid transaction hash/);
});

test("note conversion refuses out-of-range EVM inputs even when division fits", () => {
  assert.throws(() => toNoteUnits(2n ** 256n, 2n ** 255n), /Invalid conversion/);
  assert.throws(() => toNoteUnits(0n, 2n ** 256n), /Invalid conversion/);
  assert.equal(toNoteUnits(2n ** 256n - 1n, 2n ** 256n - 1n), 1n);
});
test("caller mutation cannot change a configured network", async () => {
  const network = { ...networks.mainnet };
  const client = new ElysiumClient({ network, fetch: mock("0x1863d") });
  network.chainId = 1;
  network.rpcUrl = "https://example.invalid";
  await client.assertChain();
  assert.equal(client.network.chainId, 99901);
  assert.equal(client.network.rpcUrl, networks.mainnet.rpcUrl + "/");
  assert.throws(() => {
    client.network.chainId = 1;
  }, TypeError);
});
test("malformed RPC envelopes are rejected", async () => {
  for (const payload of [
    null,
    [],
    { jsonrpc: "2.0", id: 1 },
    { jsonrpc: "2.0", id: 1, error: { code: -32603 } },
  ]) {
    const client = new ElysiumClient({
      fetch: async () => ({ ok: true, json: async () => payload }),
    });
    await assert.rejects(client.assertChain(), /RPC|Missing/);
  }
});
test("invalid transport configuration fails at construction", () => {
  for (const timeoutMs of [0, -1, NaN, Infinity, 1.5, 4294967296]) {
    assert.throws(() => new ElysiumClient({ timeoutMs }), /timeout/);
  }
  assert.throws(() => new ElysiumClient({ fetch: null }), /fetch/);
});
