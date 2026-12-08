# The Daily Solana Research Formula — v2

[![make.fun](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![rank](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/Ktktkte/make-fun-solana-research-formula-v2-20261209/rank.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![reward](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/Ktktkte/make-fun-solana-research-formula-v2-20261209/reward.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)

Bounty: https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f

## What this is

A regime-switching daily research formula for Solana, written as ordered
steps a quant desk could run every morning at 05:30 UTC: regime check
(Pyth SOL/USD, BTC dominance, funding), universe scan (Dune/Flipside,
Tensor, Kamino, Jupiter), ranking with dual confirmation, alerting with
cooldowns and sigma-based mute, and a ClickHouse review loop with weekly
retuning. Fail safe and loud: RPC timeouts, retries, a Triton fallback,
and a dead feed that raises a banner instead of going silent.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

`main.ts` (Node built-ins only, no network at runtime) writes one text
file, `entry.txt`, to `$MAKEFUN_OUTPUT_DIR` (fallback `/output`).
The formula is 593 characters — inside the 1–600 character gate.

## License

MIT — see [LICENSE](LICENSE).
