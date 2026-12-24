#!/usr/bin/env node
// Growth book targets: 70% QLD while QQQ is above its 200-day average, 30% UGL while GLD is.
// Anything switched off sits in SGOV. Checked on the last trading day of each month.
// Usage: node trading/research/growth_signal.js <prices.json with today's QQQ, GLD, QLD, UGL, SGOV>
const fs = require("fs"), path = require("path"), { load, sma } = require("./backtest");
const px = JSON.parse(fs.readFileSync(process.argv[2], "utf8")), B = path.join(__dirname, "../books/growth/");
const w = {};
for (const [s, t, q] of [["QQQ", "QLD", 0.7], ["GLD", "UGL", 0.3]]) {
  const c = load(`${s}_1d.csv`).filter(b => b.date < px.date).map(b => b.close); c.push(px[s]);
  const a = sma(c, 200, c.length - 1); w[t] = px[s] > a ? q : 0;
  console.log(`${s} ${px[s]} vs 200-day ${a.toFixed(2)}: ${w[t] ? "UP, hold" : "DOWN, skip"} ${t}`);
}
const led = JSON.parse(fs.readFileSync(B + "ledger.json")), pol = JSON.parse(fs.readFileSync(B + "policy.json"));
let cash = pol.startingCash; const pos = {};
for (const t of led) { const k = t.action === "buy" ? 1 : -1; cash -= k * t.qty * t.price + (t.fee || 0); pos[t.symbol] = (pos[t.symbol] || 0) + k * t.qty; }
const v = cash + Object.entries(pos).reduce((n, [s, q]) => n + (q ? q * px[s] : 0), 0);
w.SGOV = 1 - w.QLD - w.UGL;
console.log("book value", v.toFixed(2));
for (const s of ["QLD", "UGL", "SGOV"]) console.log(`${s}: target ${(w[s] * 100).toFixed(0)}% = ${Math.floor(v * w[s] * 0.998 / px[s])} shares, holding ${pos[s] || 0}`);
