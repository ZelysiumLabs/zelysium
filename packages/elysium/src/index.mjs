/** Read-only Elysium integration. This client does not hold keys or submit transactions. */
export const networks = Object.freeze({
  mainnet: Object.freeze({
    name: "Elysium",
    chainId: 99901,
    rpcUrl: "https://rpc.elysium.kinetiq.xyz",
    explorerUrl: "https://elysium.kinetiq.xyz/explorer",
    nativeCurrency: { name: "HYPE", symbol: "HYPE", decimals: 18 },
  }),
  testnet: Object.freeze({
    name: "Elysium Testnet",
    chainId: 99801,
    rpcUrl: "https://testnet-rpc.elysium.kinetiq.xyz",
    explorerUrl: "https://elysium.kinetiq.xyz/testnet-explorer",
    nativeCurrency: { name: "HYPE", symbol: "HYPE", decimals: 18 },
  }),
});
export function parseUnits(value, decimals = 18) {
  if (!Number.isInteger(decimals) || decimals < 0 || decimals > 36)
    throw new Error("Unsupported decimal precision");
  if (typeof value !== "string" || !/^(0|[1-9][0-9]*)(\.[0-9]+)?$/.test(value))
    throw new Error("Use a non-negative decimal string");
  const [whole, fraction = ""] = value.split(".");
  if (fraction.length > decimals) throw new Error("Amount exceeds asset precision");
  const result =
    BigInt(whole) * 10n ** BigInt(decimals) + BigInt(fraction.padEnd(decimals, "0") || "0");
  if (result >= 2n ** 256n) throw new Error("Amount exceeds uint256");
  return result;
}
export function formatUnits(value, decimals = 18) {
  if (typeof value !== "bigint" || value < 0n || value >= 2n ** 256n)
    throw new Error("Expected uint256 bigint");
  if (!Number.isInteger(decimals) || decimals < 0 || decimals > 36)
    throw new Error("Unsupported decimal precision");
  if (decimals === 0) return value.toString();
  const digits = value.toString().padStart(decimals + 1, "0");
  const fraction = digits.slice(-decimals).replace(/0+$/, "");
  return digits.slice(0, -decimals) + (fraction ? "." + fraction : "");
}
export function quantity(value) {
  if (typeof value !== "string" || !/^0x(?:0|[1-9a-f][0-9a-f]*)$/i.test(value))
    throw new Error("Invalid RPC quantity");
  return BigInt(value);
}
export function toNoteUnits(wei, scale) {
  if (
    typeof wei !== "bigint" ||
    wei < 0n ||
    wei >= 2n ** 256n ||
    typeof scale !== "bigint" ||
    scale < 1n ||
    scale >= 2n ** 256n
  )
    throw new Error("Invalid conversion");
  if (wei % scale !== 0n) throw new Error("Amount cannot be represented exactly in note units");
  const notes = wei / scale;
  if (notes > BigInt("9223372036854775807")) throw new Error("Amount exceeds payment core range");
  return notes;
}
export class ElysiumClient {
  constructor({
    network = networks.mainnet,
    fetch: fetcher = globalThis.fetch,
    timeoutMs = 10000,
  } = {}) {
    const url = new URL(network.rpcUrl);
    if (url.protocol !== "https:" || url.username || url.password)
      throw new Error("RPC requires HTTPS without URL credentials");
    if (!Number.isSafeInteger(network.chainId) || network.chainId <= 0)
      throw new Error("Invalid chain ID");
    if (typeof fetcher !== "function") throw new Error("A fetch implementation is required");
    if (!Number.isSafeInteger(timeoutMs) || timeoutMs < 1 || timeoutMs > 4294967295)
      throw new Error("Invalid RPC timeout");
    this.network = Object.freeze({ ...network, rpcUrl: url.href });
    this.fetcher = fetcher;
    this.timeoutMs = timeoutMs;
    this.nextId = 0;
  }
  async rpc(method, params = []) {
    if (
      ![
        "eth_chainId",
        "eth_blockNumber",
        "eth_getBlockByNumber",
        "eth_getTransactionReceipt",
        "eth_getCode",
      ].includes(method)
    )
      throw new Error("Method is outside the read-only client");
    const id = ++this.nextId;
    const response = await this.fetcher(this.network.rpcUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ jsonrpc: "2.0", id, method, params }),
      signal: AbortSignal.timeout(this.timeoutMs),
      redirect: "error",
    });
    if (!response.ok) throw new Error(`RPC HTTP ${response.status}`);
    const data = await response.json();
    if (
      !data ||
      typeof data !== "object" ||
      Array.isArray(data) ||
      data.jsonrpc !== "2.0" ||
      data.id !== id
    )
      throw new Error("Mismatched RPC response");
    if (data.error) throw new Error(`RPC error ${data.error.code}`);
    if (!Object.hasOwn(data, "result")) throw new Error("Missing RPC result");
    return data.result;
  }
  async assertChain() {
    if (quantity(await this.rpc("eth_chainId")) !== BigInt(this.network.chainId))
      throw new Error("Wrong Elysium network");
  }
  async status() {
    await this.assertChain();
    const block = await this.rpc("eth_getBlockByNumber", ["latest", false]);
    if (!block || typeof block.hash !== "string" || !/^0x[0-9a-f]{64}$/i.test(block.hash))
      throw new Error("Invalid block");
    return {
      chainId: this.network.chainId,
      blockNumber: quantity(block.number),
      timestamp: quantity(block.timestamp),
      hash: block.hash,
    };
  }
  async receipt(hash) {
    if (!/^0x[0-9a-f]{64}$/i.test(hash)) throw new Error("Invalid transaction hash");
    await this.assertChain();
    return this.rpc("eth_getTransactionReceipt", [hash]);
  }
}
