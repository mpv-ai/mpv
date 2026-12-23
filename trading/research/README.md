# Strategy research (Oct 25, 2026)

Data: Robinhood bars saved in `data/`. Daily bars run from 2016 to Oct 23, 2026. QQQ 10-minute bars cover Feb 19 to Oct 23, 2026; that is as far back as Robinhood keeps real intraday bars. Every trade is charged slippage per side: 0.02% on index ETFs and 0.05% on 3x ETFs.

- `node trading/research/backtest.js` tests every candidate setup.
- `node trading/research/meanrev.js` runs the robustness grid and the portfolio for the setup that passed.
- `node trading/research/signals.js` shows today's signal for each sleeve.

## What failed

Opening-range breakout, the rule used in sprint days 5 to 9, loses over 169 days of QQQ data at 3x leverage. It loses in every variant tested:

| Variant | Trades | Win rate | Return per trade | t-stat |
|---|---|---|---|---|
| Current sprint rule | 169 | 46% | −0.17% | −1.2 |
| Long only | 119 | 50% | −0.06% | — |
| Short only | 101 | 40% | −0.29% | — |
| 60-minute range | 158 | — | −0.07% | — |
| 10-minute range | 172 | — | −0.24% | — |

The other intraday rules also had no edge:

- **Intraday momentum** (the last half hour follows the first half hour): −0.06% per trade.
- **Open-to-close** and **close-to-open**, trading every day: no edge after 2022.

The 9-day paper record (1 win in 7 trades) was not bad luck. The method has no edge.

## What works: buy a short dip in an uptrend, hold 1 to 10 days

**Rule:**

- **Entry:** the index (SPY, QQQ, IWM or SOXX) closes above its 200-day SMA, and its 2-day RSI is below 10. Buy that index's 3x ETF (UPRO, TQQQ, TNA or SOXL) at the close.
- **Exit:** the first close above the 5-day SMA, or the close 10 trading days after entry.

This is the Connors RSI(2) pullback rule. It was published years ago, so these results do not come from fitting the rule to this data.

| Out-of-sample, 2022 to 2026, per trade on the 3x ETF | Trades | Win rate | Return per trade | t-stat |
|---|---|---|---|---|
| UPRO | 45 | 76% | +1.74% | 3.1 |
| TQQQ | 43 | 72% | +1.91% | 2.6 |
| TNA | 34 | 71% | +1.63% | 1.9 |
| SOXL | 33 | 64% | +2.99% | 1.8 |

**Robustness:** I tried 14 variants: RSI below 5, 10, 15 or 20; 2, 3 or 4 down closes; and two exits. Almost every variant on SPY, QQQ and SOXX is positive both in-sample (2016 to 2021) and out-of-sample. Small changes to the rule don't break it. TNA in-sample is the weak spot.

**Portfolio:** four equal sleeves, each in cash when it has no signal.

| Period | CAGR | Max drawdown | Trades per year | Win rate | Days in the market |
|---|---|---|---|---|---|
| 2016 to 2021 | 7.2% | −38.6% | 33 | 64% | 24% |
| 2022 to 2026 | 17.8% | −14.3% | 32 | 71% | 22% |

**Things that made it worse:**

- A close-based stop at −10% or −15%. Mean reversion needs room, and stops cut the trades that recover.
- A 5-day maximum hold instead of 10 days.

**Risks:**

- The worst single portfolio day was −13%, in March 2020.
- The 2016 to 2021 drawdown reached −38.6%.
- The single worst trade was SOXL −27.6% in Oct 2026.
- The edge is about +0.07% a day on average across the book. It is nowhere near 1.5% a day; no tested rule comes close to that.

**Execution notes:**

- Signals are checked about 3:50 PM ET using the live price. Orders are fractional market buys or sells in regular hours.
- The backtest fills at the official close, so real fills at 3:55 will differ slightly.
- In a cash account each sleeve buys with settled cash. Sale proceeds settle the next day.

# Growth book research (Dec 22, 2026)

Question: can a rules-based ETF book average 20% a year? Run `python3 trading/research/growth_backtest.py` and `growth_stress.py`.

**Rule chosen:** monthly, 70% QLD while QQQ is above its 200-day average, 30% UGL while GLD is above its own, the rest in T-bills. Signals use the close, trades fill one day later, and each side costs 0.03%.

| 2009 to Dec 2026 | Return a year | Worst drop | Worst year | Years at 20%+ | Losing years |
|---|---|---|---|---|---|
| Growth rule (70/30) | 22.0% | −41.1% | −17.6% | 10 of 18 | 4 |
| QQQ, buy and hold | 19.7% | −35.1% | −32.6% | 9 of 18 | 2 |
| SPY, buy and hold | 13.7% | −33.7% | −18.2% | 7 of 18 | 3 |
| QLD, buy and hold | 35.9% | −63.6% | −60.4% | 12 of 18 | 2 |

- **Robustness:** averages of 100 to 250 days with 50% to 100% in QLD gave 16.5% to 25.1% a year. Trading 5, 10 or 15 days later gave 20.6% to 23.4%.
- **Stress test, 1972 to 2026:** the same rule on 2x S&P 500 and 2x gold (monthly average prices, estimated borrowing costs and fees, an extra month of delay) returned 16.5% a year with a −36.6% drop. The S&P 500 itself returned 11.1%.
- **Risk-adjusted, it is no better than QQQ** (Sharpe 0.86 against 0.93). The higher return comes from leverage and from tech's strong run. The rule's benefit is a much smaller loss in years like 2022.
- **Data faults handled:** Robinhood's dividend-adjusted prices subtract dividends, so old values go negative. Total returns were rebuilt from split-only prices plus dividends. Dividends before about 2014 are missing, which slightly understates every row. A few 2008 to 2010 split errors in SSO, UPRO and QLD were replaced with the index move times the leverage.
- `data/GLD_1d.csv` holds closes only; its open, high and low repeat the close.
