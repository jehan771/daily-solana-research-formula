// The Daily Solana Research Formula — make.fun entry
// Writes the final formula text (B-v3, 593 chars) to /output/entry.txt.
// Deterministic: no network, no randomness, no timestamps.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Ingest→score→alert, every 15 min 00:00-23:45 UTC. " +
  "1) Ingest: DexScreener new pairs + volume, Helius webhooks whale txs, " +
  "Dune SQL holder growth, CoinGecko SOL price. " +
  "2) GPT-4o-mini scores 0-100: vol spike 30, holder growth 25, whale flow 25, " +
  "sentiment 20 (LunarCrush). " +
  "3) Tier: ≥85 Telegram, 70-84 Discord #research, <70 log only. " +
  "4) Dedup token+signal hash, 4h window; max 10/day/token. " +
  "5) Birdeye 100 req/min, backoff 60s on 429, retry 2x, breaker after 5 errors/10 min; " +
  "stale data >15 min flagged; $5/day cap, skip if no new data; " +
  "DLQ + Slack #ops on 2 failed runs, halt alerts, fail closed.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote /output/entry.txt (${[...ENTRY].length} chars)`);
