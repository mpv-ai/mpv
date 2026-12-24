#!/usr/bin/env node
"use strict";
// Builds the data files behind the private "Daily trading report" page.
// Usage: node trading/dashboard/daily_report.js <input.json> <outdir>
// input: { date, asOf, px: {SYM: close}, prev?: {date, px}, live: {cash, positions: {SYM: {qty, avg}}} }
//   px needs VTI VXUS BND SGOV CB GD COP SPY QQQ IWM SOXX BTC ETH GLD QLD UGL, plus any 3x ETF the dip-buy book holds.
// Output holds real account values: write it to the scratchpad, never into git.
// closes.json (public prices only) is updated in place and is safe to commit.
const fs = require("fs"), path = require("path");
const { sma, rsi, load } = require("../research/backtest");
const T = path.join(__dirname, ".."), rd = f => JSON.parse(fs.readFileSync(path.join(T, f), "utf8"));
const inp = JSON.parse(fs.readFileSync(process.argv[2], "utf8")), out = process.argv[3];
const r2 = x => Math.round(x * 100) / 100, pct = (a, b) => r2((a / b - 1) * 100);
const die = m => { console.error("FAIL: " + m); process.exit(1); };

const cf = path.join(__dirname, "closes.json"), closes = JSON.parse(fs.readFileSync(cf, "utf8"));
if (inp.prev) closes[inp.prev.date] = { ...closes[inp.prev.date], ...inp.prev.px };
closes[inp.date] = { ...closes[inp.date], ...inp.px };
const sorted = Object.fromEntries(Object.keys(closes).sort().map(d => [d, closes[d]]));
fs.writeFileSync(cf, "{\n" + Object.entries(sorted).map(([d, p]) => `"${d}": ${JSON.stringify(p)}`).join(",\n") + "\n}\n");
const days = Object.keys(sorted), last = inp.date, prevDay = days[days.indexOf(last) - 1];
if (days[days.length - 1] !== last) die("input date is not the newest date");
const px = (d, s) => { const p = sorted[d][s]; if (!(p > 0)) die(`no ${s} price for ${d}`); return p; };

// Paper positions and cash as of the end of day d, replayed from a ledger.
function replay(ledger, start, d) {
  let cash = start; const pos = {};
  for (const t of ledger) if (t.date <= d) {
    const buy = t.action === "buy", q = +t.qty, p = pos[t.symbol] || (pos[t.symbol] = { qty: 0, cost: 0, asset: t.asset });
    cash += (buy ? -1 : 1) * q * t.price - (t.fee || 0);
    if (buy) { p.qty += q; p.cost += q * t.price; } else { p.cost -= p.cost * q / p.qty; p.qty -= q; }
    if (p.qty < 1e-9) delete pos[t.symbol];
  }
  return { cash, pos };
}
const mark = (b, d) => Object.entries(b.pos).reduce((n, [s, p]) => n + p.qty * px(d, s), b.cash);

// Closed round trips, average cost, one row per time a position goes back to zero.
function trips(ledger, book) {
  const o = {}, rows = [];
  for (const t of ledger) {
    const p = o[t.symbol] || (o[t.symbol] = { qty: 0, cost: 0, got: 0 });
    if (t.action === "buy") { p.qty += t.qty; p.cost += t.qty * t.price; }
    else { p.qty -= t.qty; p.got += t.qty * t.price; }
    p.cost += t.fee || 0;
    if (p.qty < 1e-9) { rows.push({ id: `${book}-${rows.length + 1}`, book, date: t.date, symbol: t.symbol.startsWith("KX") ? "Kalshi GDP bet" : t.symbol, pnl: r2(p.got - p.cost), raw: p.got - p.cost }); delete o[t.symbol]; }
  }
  return rows;
}

const books = {
  live: { start: "2026-10-12" }, long: { start: "2026-10-09", cap: 100000, l: rd("ledger.json") },
  dipbuy: { start: "2026-10-29", cap: 3000, l: rd("books/dipbuy/ledger.json"), h: rd("books/dipbuy/history.json") },
  growth: { start: "2026-12-22", cap: 10000, l: rd("books/growth/ledger.json") },
  sprint: { start: "2026-10-12", cap: 10000, l: rd("books/sprint/ledger.json"), h: rd("books/sprint/history.json") },
};
// The live account is walked back from today's cash and shares through the filled orders.
const orders = rd("live/ledger.json").filter(o => o.symbol && o.quantity);
const dividends = rd("dashboard/dividends.json");
function liveAt(d) {
  let cash = inp.live.cash; const q = {};
  for (const [s, p] of Object.entries(inp.live.positions)) q[s] = p.qty;
  for (const o of orders) if (o.date > d) {
    const k = o.side === "buy" ? 1 : -1;
    cash += k * o.quantity * o.price + (o.fees || 0); q[o.symbol] = (q[o.symbol] || 0) - k * o.quantity;
  }
  // Dividends count from the day they were paid. Add new ones to dividends.json (public per-share amounts).
  for (const v of dividends) if (v.paid > d) cash -= v.perShare * (inp.live.positions[v.symbol]?.qty || 0);
  return Object.entries(q).reduce((n, [s, x]) => Math.abs(x) < 1e-4 ? n : n + x * px(d, s), cash);
}
const nav = [], summary = [], holdings = [], trades = [...trips(books.sprint.l, "sprint"), ...trips(books.dipbuy.l, "dipbuy")];
for (const [id, b] of Object.entries(books)) {
  const ds = days.filter(d => d >= b.start), vals = {};
  for (const d of ds) {
    if (id === "live") vals[d] = liveAt(d);
    else if (d === b.start && d !== last) vals[d] = b.cap;
    else {
      const r = replay(b.l, b.cap, d), rec = b.h && b.h.find(x => x.date === d);
      vals[d] = rec ? rec.total : Object.keys(r.pos).length ? mark(r, d) : r.cash;
    }
  }
  const v0 = b.cap || vals[b.start], s0 = px(b.start, "SPY"); let peak = -Infinity, dd = 0;
  for (const d of ds) {
    peak = Math.max(peak, vals[d]); dd = Math.min(dd, vals[d] / peak - 1);
    nav.push({ account: id, date: d, value: r2(vals[d]), ret: pct(vals[d], v0), spy: pct(px(d, "SPY"), s0) });
  }
  const now = id === "live" ? { cash: inp.live.cash, pos: Object.fromEntries(Object.entries(inp.live.positions).map(([s, p]) => [s, { qty: p.qty, cost: p.qty * p.avg }])) } : replay(b.l, b.cap, last);
  const v = vals[last], y = vals[prevDay] || v0, tr = trades.filter(t => t.book === id);
  if (Math.abs(mark(now, last) - v) > 0.02) die(`${id}: cash plus positions ${mark(now, last)} is not the value ${v}`);
  for (const [s, p] of Object.entries(now.pos)) {
    const c = px(last, s), c0 = px(prevDay, s);
    holdings.push({ id: `${id}-${s}`, account: id, symbol: s, qty: Math.round(p.qty * 1e4) / 1e4, avg: r2(p.cost / p.qty), price: r2(c), value: r2(p.qty * c), weight: r2(p.qty * c / v * 100), day: r2(p.qty * (c - c0)), gain: r2(p.qty * c - p.cost) });
  }
  const ret = pct(v, v0), spy = pct(px(last, "SPY"), s0);
  summary.push({ account: id, asOf: last, value: r2(v), day: r2(v - y), dayPct: pct(v, y), startDate: b.start, startValue: r2(v0), gain: r2(v - v0), ret, spy, vsSpy: r2(ret - spy), maxDrawdown: r2(dd * 100), cash: r2(now.cash), cashPct: r2(now.cash / v * 100), positions: Object.keys(now.pos).length, closed: tr.length, wins: tr.filter(t => t.pnl > 0).length, realized: r2(tr.reduce((n, t) => n + t.raw, 0)) });
}
for (const id of ["sprint", "dipbuy"]) {
  const s = summary.find(x => x.account === id);
  if (!s.positions && Math.abs(s.realized - s.gain) > 0.05) die(`${id}: trades ${s.realized} do not add up to ${s.gain}`);
}
const signals = [["SPY", "UPRO"], ["QQQ", "TQQQ"], ["IWM", "TNA"], ["SOXX", "SOXL"]].map(([s, buys]) => {
  const c = load(`${s}_1d.csv`).filter(x => String(x.date || x.t).slice(0, 10) < last).map(x => x.close); c.push(px(last, s));
  const i = c.length - 1, a = sma(c, 200, i), r = rsi(c, 2)[i];
  return { index: s, buys, close: r2(c[i]), avg200: r2(a), gap: pct(c[i], a), rsi2: Math.round(r * 10) / 10, day: pct(c[i], c[i - 1]), state: c[i] > a ? (r < 10 ? "Buy signal" : "Uptrend, waiting for a dip") : "Blocked: below its 200-day average" };
});
const trend = [["QQQ", "QLD", 70], ["GLD", "UGL", 30]].map(([s, buys, share]) => {
  const c = load(`${s}_1d.csv`).filter(x => x.date < last).map(x => x.close); c.push(px(last, s));
  const i = c.length - 1, a = sma(c, 200, i);
  return { index: s, buys, share, close: r2(c[i]), avg200: r2(a), gap: pct(c[i], a), day: pct(c[i], c[i - 1]), state: c[i] > a ? `Uptrend: holds ${share}% ${buys}` : `Downtrend: holds T-bills, not ${buys}` };
});
for (const t of trades) delete t.raw;
for (const [f, rows] of Object.entries({ summary, nav, holdings, trades, signals, trend })) fs.writeFileSync(path.join(out, f + ".json"), JSON.stringify({ rows, meta: [{ label: "Prices as of", value: inp.asOf }] }));
console.table(summary); console.table(signals); console.table(holdings); console.log(trades.length, "trades;", nav.length, "nav rows");
