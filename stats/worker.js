/* أرقام الموقع لداشبورد نواف (Cloudflare Workers + D1). ما له رابط، يشتغل لحاله كل 10 دقايق.
   يقرا من GoatCounter عدد كل صفحة وكل حدث في الساعة الحالية، ويسجل الزيادة من آخر مرة. كذا نقدر نحسب آخر 30 دقيقة.
   ما فيه أي بيانات عن الأشخاص: أسماء أحداث وأعدادها بس.
   log: (at وقت القراءة، name، n الزيادة). hours: (h الساعة، name، n آخر رقم وصل لها).
   name: v = زيارات، p:/top10 = صفحة، e:اللعبة · الحدث = حدث، s:phone = نوع الجهاز، r:t.co = من وين جو */
const API = "https://nawvfz.goatcounter.com/api/v0/", HOUR = 36e5, FIRST = Date.parse("2026-12-17T21:00:00Z"), BACK = 3;
const iso = (t) => new Date(t).toISOString();
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

async function get(env, path, q) {
  for (let i = 0; i < 3; i++) {
    await wait(300 + i * 1500); // حدهم 4 طلبات في الثانية
    // الفواصل تنرسل زي ما هي، لأن %2C تطوّل الرابط وGoatCounter يرفض اللي فوق 8 كيلوبايت (صارت لما وصلت الساعة 700 اسم)
    const r = await fetch(API + path + "?" + String(new URLSearchParams(q)).replaceAll("%2C", ","), { headers: { Authorization: "Bearer " + env.GC_KEY, "Content-Type": "application/json" } });
    if (r.ok) return r.json();
    if (r.status !== 429 && r.status < 500) throw new Error("goatcounter " + path + " " + r.status);
  }
  throw new Error("goatcounter " + path + " failed");
}

async function readHour(env, h) {
  const rng = { start: iso(h), end: iso(h + HOUR - 1000) }, out = new Map();
  const add = (k, n) => { if (n) out.set(k, (out.get(k) || 0) + n); };
  const t = await get(env, "stats/total", rng);
  add("v", t.total - t.total_events);
  if (!t.total) return out;
  const seen = [];
  for (let i = 0; i < 8; i++) {
    const r = await get(env, "stats/hits", { ...rng, limit: 100, ...(seen.length ? { exclude_paths: seen.join(",") } : {}) });
    for (const x of r.hits) {
      seen.push(x.path_id);
      if (x.event) add("e:" + (x.path.startsWith("اقتراح") ? "اقتراح" : x.path.replace(/ \(\d+\)$/, "").slice(0, 80)), x.count);
      else add("p:" + (x.path.split("?")[0].replace(/(index\.html)?\/*$/, "") || "/").slice(0, 80), x.count);
    }
    if (!r.more || !r.hits.length) break;
  }
  for (const x of (await get(env, "stats/toprefs", { ...rng, limit: 20 })).stats) if (x.name && !x.name.startsWith("playestraha.com")) add("r:" + x.name.slice(0, 80), x.count);
  return out;
}

// نوع الجهاز عندهم باليوم كامل (بتوقيت الرياض) مو بالساعة، فينحفظ بمفتاح لحاله
const dayOf = (h) => Math.floor((h + 3 * HOUR) / (24 * HOUR)) * 24 * HOUR - 3 * HOUR;
async function saveSizes(env, d, at) {
  const r = await get(env, "stats/sizes", { start: iso(d), end: iso(d + 24 * HOUR - 1000) });
  await save(env, "day " + iso(d), at, new Map(r.stats.map((x) => ["s:" + x.id, x.count])));
}

async function save(env, h, at, now) {
  const old = new Map((await env.DB.prepare("SELECT name, n FROM hours WHERE h=?").bind(h).all()).results.map((r) => [r.name, r.n]));
  const rows = [];
  for (const [k, n] of now) if (n !== (old.get(k) || 0)) rows.push([k, n, n - (old.get(k) || 0)]);
  if (!rows.length) return;
  const j = JSON.stringify(rows);
  await env.DB.batch([
    env.DB.prepare("INSERT INTO log (at,name,n) SELECT ?1, json_extract(value,'$[0]'), json_extract(value,'$[2]') FROM json_each(?2) WHERE 1 ON CONFLICT (at,name) DO UPDATE SET n=n+excluded.n").bind(iso(at), j),
    env.DB.prepare("INSERT INTO hours (h,name,n) SELECT ?1, json_extract(value,'$[0]'), json_extract(value,'$[1]') FROM json_each(?2) WHERE 1 ON CONFLICT (h,name) DO UPDATE SET n=excluded.n").bind(h, j),
  ]);
}

export default {
  async scheduled(ev, env) {
    const at = Math.floor(ev.scheduledTime / 6e4) * 6e4, cur = Math.floor(at / HOUR) * HOUR;
    const meta = Object.fromEntries((await env.DB.prepare("SELECT k, v FROM meta").all()).results.map((r) => [r.k, r.v]));
    const set = (k, v) => env.DB.prepare("INSERT INTO meta (k,v) VALUES (?,?) ON CONFLICT (k) DO UPDATE SET v=excluded.v").bind(k, v).run();
    if (!meta.live) await set("live", iso(cur));
    const live = Date.parse(meta.live || iso(cur));
    // كل ساعة ما اكتملت قراءتها، لو تعطل مرة يكمل من وين وقف
    for (let h = Math.max(live, Math.floor(Date.parse(meta.last || iso(at)) / HOUR) * HOUR - (at - cur < 6e5 ? HOUR : 0)), i = 0; h <= cur && i < 3; h += HOUR, i++) {
      await save(env, iso(h), Math.min(at, h + HOUR), await readHour(env, h)); // اللي فات ينحسب على ساعته، مو على وقت القراءة
      if (h === cur || dayOf(h) !== dayOf(cur)) await saveSizes(env, dayOf(h), at);
    }
    await set("last", iso(at));
    // الأيام اللي قبل: ساعة كاملة بكل مرة، من الأحدث للأقدم
    for (let i = 0, b = Date.parse(meta.back || iso(live)); i < BACK && b > FIRST; i++) {
      b -= HOUR;
      await save(env, iso(b), b + HOUR - 6e4, await readHour(env, b));
      if (dayOf(b) === b && b !== dayOf(live)) await saveSizes(env, b, b + 24 * HOUR - 6e4);
      await set("back", iso(b));
    }
  },
};
