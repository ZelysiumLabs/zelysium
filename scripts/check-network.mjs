import { ElysiumClient, networks } from "../packages/elysium/src/index.mjs";
const name = process.argv[2] || "mainnet";
if (!Object.hasOwn(networks, name)) throw new Error("Choose mainnet or testnet");
const status = await new ElysiumClient({ network: networks[name] }).status();
console.log(JSON.stringify(status, (_, v) => (typeof v === "bigint" ? v.toString() : v), 2));
