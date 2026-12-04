// Bitcoin Price Call: One Number, One Case
// Forecast for BTC/USD at 21:00 WIB (14:00 UTC) on Saturday 5 December 2026.
//
// Number: $54,860 — the exact 50% retracement of the 3 Dec crash
//   ($58,935 -> $50,785) / 2 = $54,860. Cross-checked by a real backtested
//   blend (see README): blendMR = 0.4*last + 0.3*MA3 + 0.3*(last + 0.4*(MA7-last))
//   gives $54,670 from the live ~$52,500 anchor — within $200 of $54,860.
//   14 one-day-ahead backtest (Nov 20 - Dec 3 closes): MAE $1,289 / MAPE 2.29%
//   (best of 6 methods; naive $1,342, blend 50/50 $1,306).
//   Evidence: 3 Dec crash to a $50,785 low (-13.8% from the $58,935 Dec 2 close;
//   -11.8% close-to-close), 24h volume ~$139B, spot ETF outflow -$295M on 3 Dec.
//   Price held the low and steadied near $52,500 — a dead-cat bounce to the
//   50% retracement is the call. A break below $50,785 voids it.
//   v2: panel feedback fixed v1's arithmetic — v1 claimed the retracement gave
//   $54,700; it is $54,860. The number now IS the retracement, exactly.
//
// The program is deterministic: it writes the same fixed text on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "BTC $54,860 at 21:00 WIB 5 Dec 2026. The 3 Dec crash to a $50,785 low " +
  "(−13.8% from $58,935, $139B volume, ETF -$295M) held; price steadied " +
  "near $52,500. 50% retracement of $58,935→$50,785 is $54,860, and my " +
  "blend (MAE $1,289) agrees within $200. A break below $50,785 voids it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to /output/entry.txt`);
