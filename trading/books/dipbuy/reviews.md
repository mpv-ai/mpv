# Dip-buy paper book

Rule: see policy.json and trading/research/README.md. $3,000 book, about $750 per sleeve, four sleeves (UPRO, TQQQ, TNA, SOXL). Checked daily at about 3:50 PM ET.

## Fri Oct 30, 2026: first signals
- SPY RSI(2) 9.4 above its 200d -> bought 5 UPRO @ 141.32 ($706.60). Exit on an SPY close above its 5d SMA, or by Nov 13.
- QQQ RSI(2) 8.5 above its 200d -> bought 12 TQQQ @ 62.10 ($745.20). Exit on a QQQ close above its 5d SMA, or by Nov 13.
- IWM RSI(2) 30.8: no entry. SOXX below its 200d: no entry.
- Live: the user was offered the same trade at midday and did not reply, so nothing was placed.

## Mon Nov 2: hold both
- SPY 753.59 (5d SMA 764.13, RSI2 7.5) and QQQ 682.68 (5d SMA 707.08, RSI2 5.7) stayed below their 5-day SMAs, so no exit. Day 1 of 10.
- Marks at the bid: UPRO 139.95 (cost 141.32), TQQQ 59.87 (cost 62.10). Open loss about $33.
- QQQ is now only 0.4% above its 200-day SMA (679.82); a close below it does not force an exit under the rule, but blocks new TQQQ entries.
- IWM RSI2 42: no entry. SOXX below its 200d: no entry.

## Tue Nov 3: hold both (day 2 of 10)
- SPY 754.70 below its 5d SMA 760.84; QQQ 686.40 below its 5d SMA 699.79. No exit.
- Marks at the bid: UPRO 140.53 (cost 141.32), TQQQ 60.79 (cost 62.10). Open loss about $20.
- No new entries (RSI2 all above 30).

## Wed Nov 4: UPRO exit, TQQQ hold (day 3 of 10)
- SPY 767.33 above its 5d SMA 759.77 -> **sold 5 UPRO @ 147.56, +$31.20 (+4.4%)**, held 3 days. First closed trade: 1 win.
- QQQ 692.26 just under its 5d SMA 692.89 -> hold TQQQ (bid 62.31 vs cost 62.10, +$2.52).
- No new entries. SOXX still below its 200d.

## Thu Nov 5: hold TQQQ (day 4 of 10); no new entries
- Sharp selloff: SPY (4.1)%, QQQ (5.9)%. QQQ 651.35 closed below its 200d SMA (680.73) and its 5d SMA, so TQQQ stays (the rule exits only on a close above the 5d SMA or at 10 days; no stop). Bid 51.27 vs cost 62.10: open loss ($129.96).
- SPY RSI2 17.4 (needs < 10): no UPRO entry. IWM and SOXX are below their 200d SMAs.
- Data fix: SOXX split 3-for-1 (Nov 5 adjusted prior close 150.14 vs 450.41); research/data/SOXX_1d.csv history divided by 3.
- This is the rule's known risk: no stop, 3x leverage. Backtest worst trade (27.6)%; this one is (17.4)% so far.

## Fri Nov 6: hold TQQQ (day 5 of 10); no new entries
- QQQ 657.59 still below its 5d SMA (672.59) and its 200d (680.89). Hold TQQQ: bid 52.55 vs cost 62.10, open loss ($114.60).
- No entries: SPY RSI2 30, others below their 200d. Time exit for TQQQ: Nov 13 if no rebound.

## Mon Nov 9: TQQQ exit; book flat
- Broad rebound: QQQ 680.88 (+3.8%) closed above its 5d SMA 672.25 -> **sold 12 TQQQ @ 58.09, ($48.12) (-6.5%)**, held 6 days. It had been down (17)% at the Nov 5 low; the rule's "no stop" let it recover most of that.
- No new entries: every index is in its exit zone (RSI2 70+). QQQ (200d 681.18) and SOXX are below their 200d SMAs.
- Record: 2 closed trades, 1 win, 1 loss, net ($16.92). Book $2,983.08 all cash (start $3,000, (0.56)%).

## Tue Nov 10: flat, no entries
- No signals: RSI2 56-65 on all four indexes. QQQ (200d 681.41) and SOXX remain below their 200d SMAs. Book $2,983.08 cash.

## Wed Nov 11: flat, no entries
- Strong up day (QQQ +2.5%, SOXX +6.3%). RSI2 74-89 everywhere: no signals. QQQ is back above its 200d SMA (681.72); SOXX still below. Book $2,983.08 cash.

## Thu Nov 12: flat, no entries
- No signals. SPY/QQQ RSI2 63-68; IWM (2)% today, RSI2 32.8, now just below its 200d (279.34); SOXX below its 200d. Book $2,983.08 cash.

## Fri Nov 13: flat, no entries
- Mild pullback; RSI2 25-37, none below 10. Only SPY is above its 200d; QQQ (682.24), IWM and SOXX are below. Book $2,983.08 cash.

## Mon Nov 16: UPRO entry
- Selloff: SPY (2.1)%, QQQ (2.8)%, SOXX (5.4)%. SPY 738.65 still above its 200d (732.15) with RSI2 9.3 -> **bought 5 UPRO @ 129.90 ($649.50)**. Exit on an SPY close above its 5d SMA (751.97 now), or by Dec 1.
- IWM RSI2 8.4 and QQQ 10.6, but both are below their 200d SMAs: no entry. SOXX below its 200d.
- Note: SPY is only 0.9% above its 200d; the rule does not exit if it closes below it.
- Live: offered to the user; nothing placed without a yes.

## Tue Nov 17: hold UPRO (day 1 of 10)
- SPY (1.3)% to 730.39, below its 5d SMA (748.33): no exit. SPY also slipped below its 200d (732.33); the rule doesn't exit on that, but it blocks new UPRO entries.
- Mark at the bid: UPRO 125.44 vs cost 129.90, open loss ($22.30).
- No new entries: QQQ, IWM, SOXX all below their 200d SMAs despite RSI2 4-10.

## Wed Nov 18: hold UPRO (day 2 of 10)
- SPY 730.43, below its 5d SMA (742.86) and its 200d (732.55): no exit. Mark UPRO 125.41 bid vs 129.90 cost, open loss ($22.45).
- No entries: all four indexes below their 200d SMAs.

## Thu Nov 19: hold UPRO (day 3 of 10)
- SPY (1.9)% to 716.54, now 2.2% below its 200d (732.70) and below its 5d SMA (734.70): no exit (the rule has no stop). Mark UPRO 118.22 bid vs 129.90, open loss ($58.40), (9.0)%.
- No entries: all four indexes below their 200d SMAs.

## Fri Nov 20: hold UPRO (day 4 of 10); sharp selloff
- SPY (3.2)% to 693.14 (5.4% below its 200d), QQQ (5.0)%, SOXX (10.1)%. SPY below its 5d SMA (722.32): no exit; the rule has no stop.
- Mark UPRO 106.56 bid vs 129.90 cost: open loss ($116.70), (18.0)%. Backtest worst trade was (27.6)%. Time exit Dec 1.
- No entries: all four indexes below their 200d SMAs. Book $2,866.38, (4.5)% since start.

## Mon Nov 23: UPRO exit; book flat
- Sharp rebound: SPY +5.0% to 724.10, above its 5d SMA (718.48) -> **sold 5 UPRO @ 120.50, ($47.00) (-7.2%)**, held 5 days. It was (18.9)% at Friday's close; the exit rule recovered most of that.
- No entries: all four indexes still below their 200d SMAs.
- Record: 3 closed trades, 1 win, 2 losses, net ($63.92). Book $2,936.08 all cash, (2.1)% since start.

## Tue Nov 24: flat, no entries
- No signals: all four indexes below their 200d SMAs (SOXX (8.2)% today). Book $2,936.08 cash.

## Wed Nov 25: flat, no entries
- No signals: all four indexes below their 200d SMAs. Book $2,936.08 cash. Market closed Thu Nov 26 (Thanksgiving).

## Fri Nov 27: half day, check ran after the 1:00 PM close; flat
- Up day (SPY 728.73 +1.7%, QQQ +2.7%): no RSI2 dip possible, and all four indexes are still below their 200d SMAs. No trade. Book $2,936.08 cash.

## Mon Nov 30: flat, no entries
- Rebound continues (SPY 734.28). No RSI2 dips; book $2,936.08 cash. Data: Nov 25 and Nov 27 (half day) bars added.

## Tue Dec 1: flat, no entries
- Rally continues (SPY 739.82, QQQ +1.9%, SOXX +5.4%). RSI2 high everywhere: no signals. Book $2,936.08 cash.

## Wed Dec 2: flat, no entries
- Quiet day (SPY 740.06). No RSI2 dips; book $2,936.08 cash.

## Thu Dec 3
- 3:47 PM check: no signal. RSI(2) 76–81 on all four indexes; only SPY is above its 200-day SMA. Book flat, $2,936.08 cash.

## Fri Dec 4
- 3:47 PM check: no signal. A sharp down day (SPY −1.5%, QQQ −2.6%, SOXX −6.4%) pushed SPY below its 200-day SMA (728.18 vs 734.65), so its RSI(2) of 13.2 is not an entry. All four indexes are now in downtrends, and the rule stays out. Book flat, $2,936.08 cash.

## Mon Dec 7
- 3:47 PM check: no signal. The selloff continued (SPY −1.0%, QQQ −1.6%, IWM −1.6%, SOXX −4.2%). RSI(2) is oversold on SPY (6.1) and IWM (7.6), but all four indexes are below their 200-day SMAs, so the trend filter blocks entries. Book flat, $2,936.08 cash.

## Tue Dec 8
- 3:47 PM check: no signal. A small bounce in SPY (+0.5%) and QQQ (+0.9%); IWM is still oversold (RSI(2) 6.1). All four indexes remain below their 200-day SMAs, so the trend filter keeps the book out. Book flat, $2,936.08 cash.

## Wed Dec 9
- 3:47 PM check: no signal. A mixed, quiet day; all four indexes are still below their 200-day SMAs, so the trend filter keeps the book out. Book flat, $2,936.08 cash.

## Thu Dec 10
- 3:50 PM check (the 3:47 trigger arrived late, at 3:50, so the check ran then): no signal. Another heavy down day (SPY −2.7%, QQQ −2.8%, IWM −2.9%). SPY is now 4% below its 200-day SMA with RSI(2) at 4.9; all four indexes are in downtrends, so the rule stays out. Book flat, $2,936.08 cash.

## Fri Dec 11
- 3:50 PM check (run at the sprint-close wake): no signal. A small rebound in QQQ (+1.2%) and SOXX (+3.7%); IWM still oversold (RSI(2) 9.0). All four indexes remain below their 200-day SMAs, so the book stays out. Book flat, $2,936.08 cash.

## Mon Dec 14
- 3:50 PM check (run at the sprint-close wake): no signal. SPY fell another 0.8% and is now 4.8% below its 200-day SMA; IWM's RSI(2) is 5.7. All four indexes are in downtrends, so the book stays out. Book flat, $2,936.08 cash.

## Tue Dec 15
- 3:50 PM check (run at the sprint-close wake): no signal. SPY −0.9%, IWM −1.2% (IWM and SOXX went ex-dividend today, which shaves a little off the raw change). SPY is 6% below its 200-day SMA; IWM's RSI(2) is 1.9, the most oversold reading of this slide. All four indexes remain in downtrends, so the book stays out. Book flat, $2,936.08 cash.

## Wed Dec 16
- 3:50 PM check (run at the sprint-close wake): no signal. A sharp rebound: SPY +1.2%, QQQ +2.2%, SOXX +7.4%. RSI(2) has bounced out of oversold everywhere, and all four indexes are still below their 200-day SMAs, so there is nothing to buy. Book flat, $2,936.08 cash.

## Thu Dec 17
- 3:50 PM check (run at the sprint-close wake): no signal. A big rally: SPY +3.0%, QQQ +4.0%, IWM +2.1%, SOXX +7.3%. RSI(2) is overbought everywhere and all four indexes are still below their 200-day SMAs, so there is nothing to buy. Book flat, $2,936.08 cash.

## Fri Dec 18
- 3:50 PM check (run at the sprint-close wake): no signal. The rebound continued: SPY +1.4% (it went ex-dividend today), QQQ +1.4%, IWM +0.7%, SOXX −0.5%. SPY is now only 1.2% below its 200-day SMA (726.71 vs 735.88), but all four indexes are still in downtrends and RSI(2) is overbought, so there is nothing to buy. Book flat, $2,936.08 cash.

## Mon Dec 21
- 3:50 PM check (run at the sprint-close wake): no signal. SPY +0.5%, QQQ −0.1% (it went ex-dividend today), IWM +0.2%, SOXX −2.3%. SPY is now just 0.7% below its 200-day SMA (731.05 vs 736.18), but all four indexes are still in downtrends and none is oversold, so there is nothing to buy. Book flat, $2,936.08 cash.

## Tue Dec 22
- 3:50 PM check (run at the sprint-close wake): no signal. A pullback: SPY −0.5%, QQQ −1.4%, IWM −0.8%, SOXX −4.9%. SOXX's RSI(2) fell to 20.5, but it is 14% below its 200-day SMA, and all four indexes are still in downtrends, so there is nothing to buy. Book flat, $2,936.08 cash.

## Wed Dec 23
- 3:50 PM check (run at the sprint-close wake): no signal. SPY +0.7%, QQQ +1.0%, IWM +0.4%, SOXX +1.1%. SPY is 0.4% below its 200-day SMA (733.59 vs 736.71), but all four indexes are still in downtrends and none is oversold, so there is nothing to buy. Book flat, $2,936.08 cash.

## Thu Dec 24 (early close, 1:00 PM ET)
- 12:45 PM check (run early for the short session): no signal. SPY +0.7%, QQQ +0.5%, IWM +0.6%, SOXX −0.8%. SPY is back above its 200-day SMA (739.26 vs 737.03), so UPRO can be bought again, but only when SPY's RSI(2) drops below 10; it is 92 now. The other three indexes are still in downtrends. Book flat, $2,936.08 cash.
