import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// The Daily Solana Research Formula — regime-switching daily loop.
// Runs 05:30 UTC; regime first, then universe, rank, alert, review.
// Steps: 1) REGIME switch on Pyth + funding, 2) UNIVERSE scan via
// Dune/Flipside + Tensor/Kamino/Jupiter, 3) RANK top 5 with dual
// confirmation, 4) ALERT with cooldown + sigma mute, 5) REVIEW in
// ClickHouse with weekly retune. Fail safe AND loud throughout.
const FORMULA =
  "DAILY SOLANA RESEARCH FORMULA — 05:30 UTC. " +
  "1) REGIME: Pyth SOL/USD, BTC dom., funding; TREND if SOL >20d EMA and funding <0.05%, else RANGE. " +
  "2) UNIVERSE: Dune/Flipside — holders +5%/day, volume 3x 7d median; Tensor floors, Kamino yields, Jupiter depth. " +
  "3) RANK: momentum z-score, holder velocity, liquidity depth; top 5 only, 2 confirmations. " +
  "4) ALERT: Slack #sol-research + Opsgenie sev-2; 4h cooldown/token; mute repeats unless >1 sigma move. " +
  "5) REVIEW: log hit/miss to ClickHouse; retune weekly. " +
  "FAIL SAFE: RPC 5s timeout, retry x3, fallback Triton; dead feed = loud banner; LLM cap $4/day.";

// Gate: entry must be 1–600 chars of non-whitespace text.
if (FORMULA.length < 1 || FORMULA.length > 600 || FORMULA.trim().length === 0) {
  throw new Error(`formula length ${FORMULA.length} outside 1–600 chars`);
}

// Write ONLY to $MAKEFUN_OUTPUT_DIR (fallback /output). Never write
// into this script's own directory; never delete the output dir.
const scriptDir = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const resolvedOut = resolve(outDir);
if (resolvedOut === scriptDir || resolvedOut.startsWith(scriptDir + "/")) {
  throw new Error("refusing to write into the script directory");
}
mkdirSync(resolvedOut, { recursive: true });
writeFileSync(join(resolvedOut, "entry.txt"), FORMULA, "utf8");
