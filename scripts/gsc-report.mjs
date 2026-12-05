import fs from "node:fs";
import crypto from "node:crypto";
const key = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
const b64 = (o) => Buffer.from(JSON.stringify(o)).toString("base64url");
const now = Math.floor(Date.now() / 1000);
const head = b64({ alg: "RS256", typ: "JWT" });
const claim = b64({ iss: key.client_email, scope: "https://www.googleapis.com/auth/webmasters.readonly", aud: "https://oauth2.googleapis.com/token", iat: now, exp: now + 3600 });
const sig = crypto.sign("RSA-SHA256", Buffer.from(`${head}.${claim}`), key.private_key).toString("base64url");
const tok = await (await fetch("https://oauth2.googleapis.com/token", { method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" }, body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: `${head}.${claim}.${sig}` }) })).json();
const H = { authorization: `Bearer ${tok.access_token}`, "content-type": "application/json" };
const SITE_RAW = "sc-domain:meagle360.com"; const SITE = encodeURIComponent(SITE_RAW);
const BASE = "https://www.meagle360.com"; const DAY = 86400000; const iso = (d) => d.toISOString().slice(0, 10);
async function q(body, s, e) {
  const r = await fetch(`https://www.googleapis.com/webmasters/v3/sites/${SITE}/searchAnalytics/query`, { method: "POST", headers: H, body: JSON.stringify({ startDate: iso(s), endDate: iso(e), dataState: "all", ...body }) });
  const j = await r.json(); if (!r.ok) throw new Error(JSON.stringify(j)); return j.rows ?? [];
}
const today = new Date();
const dates = (await q({ dimensions: ["date"] }, new Date(+today - 10 * DAY), today)).map((r) => r.keys[0]).sort();
const latest = new Date(dates.at(-1));
console.log("Latest data date:", iso(latest), "| today:", iso(today));
const w1s = new Date(+latest - 6 * DAY), w0e = new Date(+latest - 7 * DAY), w0s = new Date(+latest - 13 * DAY);
const sum = (rows) => { const c = rows.reduce((a, r) => a + r.clicks, 0), i = rows.reduce((a, r) => a + r.impressions, 0); return { c, i, ctr: i ? (c / i * 100).toFixed(2) : "0", pos: rows.length ? (rows.reduce((a, r) => a + r.position * r.impressions, 0) / Math.max(1, i)).toFixed(1) : "-" }; };
const [cur, prev] = await Promise.all([q({ dimensions: ["date"] }, w1s, latest), q({ dimensions: ["date"] }, w0s, w0e)]);
console.log("\nLAST 7d", iso(w1s), "→", iso(latest), JSON.stringify(sum(cur)));
console.log("PREV 7d", iso(w0s), "→", iso(w0e), JSON.stringify(sum(prev)));
console.log("\nDaily (last 14d):"); for (const r of (await q({ dimensions: ["date"] }, w0s, latest)).sort((a, b) => a.keys[0].localeCompare(b.keys[0]))) console.log(" ", r.keys[0], "c", r.clicks, "i", r.impressions, "pos", r.position.toFixed(1));

const [pc, pp] = await Promise.all([q({ dimensions: ["page"], rowLimit: 60 }, w1s, latest), q({ dimensions: ["page"], rowLimit: 200 }, w0s, w0e)]);
const prevMap = new Map(pp.map((r) => [r.keys[0], r]));
console.log("\nTOP PAGES last 7d (clicks / impr / pos | prev impr)");
for (const r of pc.sort((a, b) => b.clicks - a.clicks || b.impressions - a.impressions).slice(0, 25)) { const p = prevMap.get(r.keys[0]); console.log(` ${String(r.clicks).padStart(3)} ${String(r.impressions).padStart(5)} ${r.position.toFixed(1).padStart(5)} | ${p ? p.impressions : 0}  ${r.keys[0].replace(BASE, "")}`); }

const NEWP = ["/industries", "/industries/manufacturing", "/industries/healthcare", "/industries/retail", "/industries/it-companies", "/industries/logistics", "/industries/hospitality", "/tools/gratuity-calculator", "/blog/greythr-pricing-india-2026", "/blog/darwinbox-pricing-india", "/blog/keka-pricing-india-2026", "/blog/zoho-people-pricing-india"];
const start = new Date(+latest - 27 * DAY);
console.log("\nNEW / CHANGED PAGES (last 28d):");
for (const p of NEWP) { const f = [{ filters: [{ dimension: "page", operator: "equals", expression: BASE + p }] }]; const rows = await q({ dimensionFilterGroups: f }, start, latest); const s = sum(rows); const qs = await q({ dimensions: ["query"], dimensionFilterGroups: f, rowLimit: 3 }, start, latest); console.log(` ${p.padEnd(40)} c=${s.c} i=${s.i} pos=${s.pos}  ${qs.map((x) => `"${x.keys[0]}"(${x.impressions})`).join(", ")}`); }

console.log("\nURL INSPECTION:");
for (const p of NEWP) {
  const r = await fetch("https://searchconsole.googleapis.com/v1/urlInspection/index:inspect", { method: "POST", headers: H, body: JSON.stringify({ inspectionUrl: BASE + p, siteUrl: SITE_RAW }) });
  const j = await r.json(); const x = j.inspectionResult?.indexStatusResult;
  console.log(` ${p.padEnd(40)} ${x ? `${x.verdict} | ${x.coverageState} | crawled ${x.lastCrawlTime?.slice(0, 10) ?? "never"}` : JSON.stringify(j).slice(0, 120)}`);
}
