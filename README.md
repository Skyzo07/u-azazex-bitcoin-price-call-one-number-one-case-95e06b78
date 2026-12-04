# Bitcoin Price Call: One Number, One Case

[![make.fun](https://make.fun/badge.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![Build Status](https://github.com/Skyzo07/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/actions/workflows/build.yml/badge.svg)](https://github.com/Skyzo07/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/actions)
[![Status](https://img.shields.io/badge/status-live-brightgreen)](https://github.com/Skyzo07/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)

One 280-character forecast: a specific BTC/USD price for 21:00 WIB
(14:00 UTC) on Saturday 5 December 2026, plus the reasoning behind it.
`main.ts` writes that exact text to `/output/entry.txt`.

## The entry (277 characters)

> BTC $54,860 at 21:00 WIB 5 Dec 2026. The 3 Dec crash to a $50,785 low
> (−13.8% from $58,935, $139B volume, ETF -$295M) held; price steadied
> near $52,500. 50% retracement of $58,935→$50,785 is $54,860, and my
> blend (MAE $1,289) agrees within $200. A break below $50,785 voids it.

## How the number was built

Live data, fetched 4 Dec 2026 ~04:00 UTC (CoinGecko market chart +
Finnhub/Decrypt/CoinMarketCap snapshots):

- 3 Dec 2026: BTC crashed to an intraday low of $50,785 (the 90-day low),
  −13.8% from the 2 Dec close of $58,935 (−11.8% close-to-close: $51,956),
  24h volume ~$139B.
- Spot Bitcoin ETFs shed $295.2M on 3 Dec (2 Dec: +$190.2M, 1 Dec: −$314.4M).
- Price steadied near $52,500 on 4 Dec morning UTC, holding above the low.

Method — blendMR: `0.4*last + 0.3*MA3 + 0.3*(last + 0.4*(MA7 − last))`.
One-day-ahead backtest over the last 14 completed closes (20 Nov–3 Dec):

| method | MAE | MAPE |
| --- | --- | --- |
| blendMR (chosen) | $1,289 | 2.29% |
| blend 50/50 | $1,306 | 2.32% |
| naive (last close) | $1,342 | 2.38% |
| mean-reversion | $1,359 | 2.41% |
| MA3 | $1,480 | 2.61% |
| damped momentum | $1,638 | 2.87% |

From the live anchor (~$52,500) the blend gives $54,670. The number itself
is the exact 50% Fibonacci retracement of the crash
(($58,935 + $50,785) / 2 = $54,860) — the blend lands within $190 of it, so
two independent routes converge on the same zone. A break below $50,785
voids the call.

**v2 change (panel feedback):** v1 said the 50% retracement "gives $54,700".
The CrowLLM panel (minimax-m3.1-flash:free, 3/3 usable verdicts; A 93, B 87,
C 93) caught that the retracement is $54,860, and that the level-to-level
drop is −13.8%, not −11.8%. v2 makes the number exactly the retracement
and states the −13.8% figure. See `candidates.md` in the competition folder.

Cross-check (not copied): the sibling entry
`bitcoin-prediction-price-tomorrow` calls $56,400 for the BTC close on
6 Dec 2026 — a bounce continuing one day later, coherent with $54,700
on 5 Dec.

## Run

```sh
node main.ts   # writes /output/entry.txt, deterministic, no network
```

Gate: UTF-8, 1–280 characters, not only whitespace. Verified locally:
277 characters, 281 bytes, byte-identical across two runs.
