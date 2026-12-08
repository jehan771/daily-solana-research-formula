# The Daily Solana Research Formula

[![competition](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![rank](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/jehan771/daily-solana-research-formula/rank.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![reward](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/jehan771/daily-solana-research-formula/reward.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)

## About

Entry for the make.fun bounty [The Daily Solana Research Formula](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f).

A compact, repeatable ingest → score → alert pipeline for daily Solana market research: DexScreener new pairs, Helius whale webhooks, Dune holder-growth SQL and CoinGecko SOL price feed a GPT-4o-mini 0–100 composite score (volume spike 30, holder growth 25, whale flow 25, sentiment 20), routed in tiers — ≥85 to Telegram, 70–84 to Discord #research, below 70 logged only — with dedup, rate limits, backoff, a circuit breaker and fail-closed alerting.

## Run

`node main.ts` writes the 593-character formula to `/output/entry.txt` (gate: 1–600 characters). Deterministic: identical output on every run.
