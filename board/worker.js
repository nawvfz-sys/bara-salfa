/* ليدر بورد 1v1 (Cloudflare Workers + D1): تسجيل بحساب Google، نقاط، ترتيب، ستريك وإنجازات.
   اللعب نفسه ما يحتاج تسجيل. المسجّل بس يدخل الترتيب، وتنحسب له المباراة حتى لو خصمه مو مسجّل.

   GET  /board                    {cid, top:[{n,p,w,s,b}], total}   cid فاضي = الليدر بورد مقفل
   POST /board  (JSON، والرد JSON)
     {k:"login", cred}            cred = توكن Google. يرجّع {token, me}. لو me.u صفر، لسا ما اختار اليوزر
     {k:"name", token, name}      يثبّت اليوزر مرة وحدة: {me} أو {err:"taken|bad|set"}
     {k:"me", token}              {me} أو {me:null} لو الجلسة انتهت
     {k:"logout", token}          {k:"delete", token} يمسح الحساب ونتايجه
     {k:"start", id, side:"h|g", pid, opp, key, token?}      بدأت المباراة
     {k:"end", id, side, key, r, token?}     r: "h:نقاطه:g" مثل "80:65"، أو "left:h" / "left:g" للي طلع
     {k:"seen", token, have:{مفتاح:نسخة}, put?:{مفتاح:{v,d}}}   الأسئلة اللي مرت عليه (shared/seen.js). يرجّع {ok:{مفتاح:النسخة الجديدة}, seen:{اللي نسخته عندنا غير}}
     {k:"res", id, side, key}     نتيجة الحساب: {st:"wait"} أو {st:"no",why} أو {st:"ok", ...}

   ضد الغش: الجوالين يبلّغون، وما تنحسب إلا لو بدأت عند الاثنين واتفقوا على النتيجة.
   بلاغ «أنا خسرت» نصدقه على طول، وبلاغ «أنا فزت» لحاله ينتظر WAIT، عشان اللي سكّر جواله ما يحرم الفايز.
   اللي يضبط كود المباراة هو جوال القائد مو السيرفر، فاللي عنده خبرة يقدر يغش. لو صارت فيه جائزة لازم مراجعة الفايز قبل ما ياخذها. */
export const PTS = { w: 3, d: 1, l: -1 }; // والمجموع ما ينزل تحت الصفر
export const STREAKS = [3, 5, 10, 20];
const WAIT = 45e3;          // ننتظر بلاغ الخصم
const FULL = 60e3;          // أقصر مباراة كاملة ممكنة أطول من كذا (3 جولات بمقدماتها)
const SAME = 3;             // كم مباراة تنحسب باليوم ضد نفس الخصم
const SESSION = 180 * 864e5, DAY = 864e5, RIYADH = 3 * 36e5, TOP = 50;
const JWKS = "https://www.googleapis.com/oauth2/v3/certs";

const str = (v, n) => (typeof v === "string" ? v.trim().slice(0, n) : "");
const hex = (b) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("");
const sha = async (s) => hex(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)));
const rand = (n) => hex(crypto.getRandomValues(new Uint8Array(n)));
const b64 = (s) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
const PID = /^[a-z0-9]{6,20}$/, MID = /^[a-z0-9]{6,20}-\d{1,3}$/, KEY = /^[a-z0-9]{16,40}$/, LIST = /^[a-z0-9]{1,8}_(used2?|seen|u_\w{1,24})$/;
// نفس اليوزر بكتابة ثانية (همزة، تشكيل، مسافة، حرف كبير) ينحسب نفسه، عشان ما ينتحل أحد اسم غيره
const userKey = (n) => n.normalize("NFKC").toLowerCase().replace(/[\u0640\p{M}\p{P}\p{Z}\p{S}\p{C}]/gu, "").replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه");
const cleanName = (v) => str(v, 60).replace(/[\u0000-\u001f\u200b-\u200f\u202a-\u202e\u2066-\u2069<>]/g, "").replace(/\s+/g, " ").trim().slice(0, 18) || "لاعب";

/* ---------- Google ---------- */
let keys = null, keysAt = 0;
async function googleKey(env, kid) {
  if (!keys || Date.now() - keysAt > 36e5 || (!keys.some((k) => k.kid === kid) && Date.now() - keysAt > 6e4)) {
    const r = await fetch(env.JWKS_URL || JWKS);
    if (!r.ok) throw new Error("google keys " + r.status);
    keys = (await r.json()).keys; keysAt = Date.now();
  }
  return keys.find((k) => k.kid === kid);
}
// يرجّع رقم حساب Google، أو null لو التوكن مزوّر أو منتهي أو لموقع ثاني
async function googleSub(env, cred) {
  let head, body, part;
  try { part = cred.split("."); if (part.length !== 3) return null; [head, body] = part.slice(0, 2).map((p) => JSON.parse(new TextDecoder().decode(b64(p)))); } catch { return null; }
  if (head.alg !== "RS256" || !env.GOOGLE_ID || body.aud !== env.GOOGLE_ID) return null;
  if (!["accounts.google.com", "https://accounts.google.com"].includes(body.iss)) return null;
  const now = Date.now() / 1000;
  if (!(body.exp > now) || !(body.iat < now + 300) || typeof body.sub !== "string" || !body.sub) return null;
  const jwk = await googleKey(env, head.kid);
  if (!jwk) return null;
  const alg = { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" };
  const key = await crypto.subtle.importKey("jwk", { kty: jwk.kty, n: jwk.n, e: jwk.e }, alg, false, ["verify"]);
  try { return (await crypto.subtle.verify(alg, key, b64(part[2]), new TextEncoder().encode(part[0] + "." + part[1]))) ? body.sub : null; } catch { return null; }
}

/* ---------- الحسابات والترتيب ---------- */
async function account(env, token) {
  if (!/^[a-f0-9]{64}$/.test(token || "")) return null;
  return env.DB.prepare("SELECT a.* FROM sessions s JOIN accounts a ON a.id=s.acc WHERE s.token=? AND s.at>?").bind(await sha(token), Date.now() - SESSION).first();
}
const played = (a) => a.pts > 0; // يدخل الترتيب مع أول نقطة، عشان ما يتصدر أحد وهو خسران
// الترتيب: النقاط، ثم الفوز، ثم اللي وصل قبل
const AHEAD = "pts>0 AND id<>?1 AND (pts>?2 OR pts=?2 AND w>?3 OR pts=?2 AND w=?3 AND last<?4)";
const rankOf = async (env, a) => 1 + (await env.DB.prepare(`SELECT COUNT(*) n FROM accounts WHERE ${AHEAD}`).bind(a.id, a.pts, a.w, a.last).first()).n;
async function meOf(env, a) {
  if (!a) return null;
  const me = { n: a.name, u: a.u ? 1 : 0, p: a.pts, w: a.w, d: a.d, l: a.l, s: a.streak, b: a.best, rank: null, next: null };
  if (!played(a)) return me;
  me.rank = await rankOf(env, a);
  // اللي قدامه على طول، وكم فوز يعدّيه
  if (me.rank > 1) {
    const x = await env.DB.prepare(`SELECT name, pts FROM accounts WHERE ${AHEAD} ORDER BY pts, w, last DESC LIMIT 1`).bind(a.id, a.pts, a.w, a.last).first();
    if (x) me.next = { n: x.name, wins: Math.floor((x.pts - a.pts) / PTS.w) + 1 };
  }
  return me;
}

/* ---------- حساب المباراة ---------- */
const parse = (r) => {
  if (!r) return null;
  if (r.startsWith("left:")) return { left: r[5], win: r[5] === "h" ? "g" : "h" };
  const [h, g] = r.split(":").map(Number);
  return { h, g, win: h === g ? "" : h > g ? "h" : "g" };
};
// وش نسوي بالمباراة الحين: null ننتظر، أو {st, why, r}
export function judge(m, now) {
  const first = Math.min(m.h_end || Infinity, m.g_end || Infinity), no = (why) => ({ st: "no", why });
  if (first === Infinity) return null;
  const late = now - first > WAIT;
  if (!m.h_at || !m.g_at) return late ? no("solo") : null;
  if (m.h_who === m.g_who || m.h_pid === m.g_pid) return no("self");
  if (m.h_pid !== m.g_opp || m.g_pid !== m.h_opp) return no("differ");
  const h = parse(m.h_r), g = parse(m.g_r);
  let r;
  if (h && g) {
    if (h.win !== g.win || !!h.left !== !!g.left || !h.left && (h.h !== g.h || h.g !== g.g)) return no("differ");
    r = h;
  } else {
    r = h || g;
    if (r.win !== (h ? "g" : "h") && !late) return null;
  }
  if (!r.left && first - Math.max(m.h_at, m.g_at) < FULL) return no("fast");
  return { st: "ok", r };
}

async function settle(env, m, now) {
  if (m.st) return m;
  const j = judge(m, now);
  if (!j) return m;
  const at = Math.min(m.h_end || Infinity, m.g_end || Infinity), day = Math.floor((at + RIYADH) / DAY) * DAY - RIYADH;
  const accs = ["h", "g"].filter((s) => (m[s + "_who"] || "").startsWith("a:")), other = (s) => (s === "h" ? "g" : "h");
  if (j.st === "ok") for (const s of accs) {
    const { n } = await env.DB.prepare("SELECT COUNT(*) n FROM results WHERE acc=? AND opp=? AND at>=? AND at<?").bind(m[s + "_who"].slice(2), m[other(s) + "_who"], day, day + DAY).first();
    if (n >= SAME) { j.st = "no"; j.why = "same"; break; }
  }
  // أول طلب يوصل هو اللي يحسبها، والثاني يلقاها محسوبة
  const got = await env.DB.prepare("UPDATE matches SET st=?, why=?, at=? WHERE id=? AND st IS NULL").bind(j.st === "ok" ? "busy" : "no", j.why || null, at, m.id).run();
  if (!got.meta.changes) return env.DB.prepare("SELECT * FROM matches WHERE id=?").bind(m.id).first();
  if (j.st === "ok") {
    for (const s of accs) await score(env, m[s + "_who"].slice(2), m, j.r, s, m[other(s) + "_who"], at);
    await env.DB.prepare("UPDATE matches SET st='ok' WHERE id=?").bind(m.id).run();
  }
  return { ...m, st: j.st, why: j.why, at };
}

async function score(env, id, m, r, side, opp, at) {
  const a = await env.DB.prepare("SELECT * FROM accounts WHERE id=?").bind(id).first();
  if (!a) return;
  const res = !r.win ? "d" : r.win === side ? "w" : "l";
  const r0 = played(a) ? await rankOf(env, a) : null;
  const streak = res === "w" ? a.streak + 1 : res === "l" ? 0 : a.streak; // التعادل ما يكسر الستريك
  const p = Math.max(PTS[res], -a.pts); // اللي عنده صفر ما ينقص
  const b = { ...a, pts: a.pts + p, [res]: a[res] + 1, streak, best: Math.max(a.best, streak), last: at };
  const q = [
    env.DB.prepare("INSERT OR IGNORE INTO results (acc,mid,opp,res,pts,mine,his,at,streak,broke,r0) VALUES (?,?,?,?,?,?,?,?,?,?,?)")
      .bind(id, m.id, opp, res, p, r.left ? null : r[side], r.left ? null : r[side === "h" ? "g" : "h"], at, streak, res === "l" ? a.streak : 0, r0),
    env.DB.prepare(`UPDATE accounts SET pts=MAX(0,pts+?2), ${res}=${res}+1, streak=?3, best=MAX(best,?3), last=?4 WHERE id=?1`).bind(id, p, streak, at),
  ];
  if (res === "w" && STREAKS.includes(streak)) q.push(env.DB.prepare("INSERT OR IGNORE INTO achievements (acc,k,mid,at) VALUES (?,?,?,?)").bind(id, "s" + streak, m.id, at));
  await env.DB.batch(q);
  await env.DB.prepare("UPDATE results SET r1=? WHERE acc=? AND mid=?").bind(played(b) ? await rankOf(env, b) : null, id, m.id).run();
  memo = null;
}

async function resultOf(env, m, side) {
  if (!m.st || m.st === "busy") return { st: "wait" };
  const who = m[side + "_who"];
  if (!who.startsWith("a:")) return { st: "guest" };
  if (m.st === "no") return { st: "no", why: m.why };
  const id = who.slice(2);
  const r = await env.DB.prepare("SELECT * FROM results WHERE acc=? AND mid=?").bind(id, m.id).first();
  if (!r) return { st: "no", why: "gone" };
  const ach = (await env.DB.prepare("SELECT k FROM achievements WHERE acc=? AND mid=?").bind(id, m.id).all()).results.map((x) => x.k);
  return { st: "ok", res: r.res, p: r.pts, s: r.streak, broke: r.broke, r0: r.r0, r1: r.r1, ach, me: await meOf(env, await env.DB.prepare("SELECT * FROM accounts WHERE id=?").bind(id).first()) };
}

/* ---------- الطلبات ---------- */
// المباريات اللي بلّغ عنها جوال واحد وخلص وقت انتظارها. مع كل قراءة للترتيب ومع الكرون، عشان الفايز ما ينتظر الكرون
async function sweep(env, now) {
  const { results } = await env.DB.prepare("SELECT * FROM matches WHERE st IS NULL AND (h_end<?1 OR g_end<?1) LIMIT 50").bind(now - WAIT).all();
  for (const m of results) await settle(env, m, now);
}
let memo = null, memoAt = 0; // القائمة نفسها للكل كل 10 ثواني
async function board(env) {
  if (!memo || Date.now() - memoAt > 1e4) {
    await sweep(env, Date.now()).catch((e) => console.error(e));
    const [t, c] = await env.DB.batch([
      env.DB.prepare(`SELECT name n, pts p, w, streak s, best b FROM accounts WHERE pts>0 ORDER BY pts DESC, w DESC, last LIMIT ${TOP}`),
      env.DB.prepare("SELECT COUNT(*) n FROM accounts WHERE pts>0"),
    ]);
    memo = { top: t.results, total: c.results[0].n }; memoAt = Date.now();
  }
  return { cid: env.GOOGLE_ID, ...memo };
}

async function post(env, r) {
  const now = Date.now(), DB = env.DB;
  if (r.k === "login") {
    const g = await googleSub(env, str(r.cred, 4000));
    if (!g) return [401, { err: "google" }];
    await DB.prepare("INSERT INTO accounts (id,sub,name,at) VALUES (?1,?2,?3,?4) ON CONFLICT (sub) DO NOTHING").bind(rand(8), g, cleanName(r.name), now).run();
    const a = await DB.prepare("SELECT * FROM accounts WHERE sub=?").bind(g).first(), token = rand(32);
    await DB.prepare("INSERT INTO sessions (token,acc,at) VALUES (?,?,?)").bind(await sha(token), a.id, now).run();
    memo = null;
    return [200, { token, me: await meOf(env, a) }];
  }
  if (r.k === "me") return [200, { me: await meOf(env, await account(env, r.token)) }];
  if (r.k === "name") {
    const a = await account(env, r.token), n = cleanName(r.name), u = userKey(n);
    if (!a) return [401, { err: "token" }];
    if (a.u) return [200, { err: "set", me: await meOf(env, a) }];
    if (!u || u === "لاعب") return [200, { err: "bad" }];
    try { await DB.prepare("UPDATE accounts SET name=?, u=? WHERE id=? AND u IS NULL").bind(n, u, a.id).run(); }
    catch (e) { if (/UNIQUE/.test(e.message)) return [200, { err: "taken" }]; throw e; }
    memo = null;
    return [200, { me: await meOf(env, await account(env, r.token)) }];
  }
  if (r.k === "logout" || r.k === "delete") {
    const a = await account(env, r.token);
    if (!a) return [200, {}];
    if (r.k === "logout") await DB.prepare("DELETE FROM sessions WHERE token=?").bind(await sha(r.token)).run();
    else {
      await DB.batch([
        ...["sessions", "results", "achievements", "seen"].map((t) => DB.prepare(`DELETE FROM ${t} WHERE acc=?`).bind(a.id)),
        DB.prepare("DELETE FROM accounts WHERE id=?").bind(a.id),
      ]);
      memo = null;
    }
    return [200, {}];
  }
  if (r.k === "seen") {
    const a = await account(env, r.token), have = r.have && typeof r.have === "object" ? r.have : {}, put = r.put && typeof r.put === "object" ? r.put : {}, ok = {};
    if (!a) return [401, { err: "token" }];
    // النسخة لازم تطابق اللي عندنا، عشان جهازين بنفس الحساب ما يمسح واحد شغل الثاني
    const ks = Object.keys(put).filter((k) => LIST.test(k) && put[k] && typeof put[k].d === "string" && put[k].d.length <= 5e5).slice(0, 60);
    if (ks.length) {
      const { n } = await DB.prepare("SELECT COUNT(*) n FROM seen WHERE acc=?").bind(a.id).first();
      const done = n > 80 ? [] : await DB.batch(ks.map((k) => DB.prepare("INSERT INTO seen (acc,k,v,d) VALUES (?1,?2,1,?3) ON CONFLICT (acc,k) DO UPDATE SET v=v+1, d=excluded.d WHERE v=?4 RETURNING v").bind(a.id, k, put[k].d, put[k].v | 0)));
      done.forEach((x, i) => { if (x.results[0]) ok[ks[i]] = x.results[0].v; });
    }
    const all = (await DB.prepare("SELECT k, v FROM seen WHERE acc=?").bind(a.id).all()).results.filter((x) => (ok[x.k] || have[x.k]) !== x.v), seen = {};
    if (all.length) for (const x of (await DB.batch(all.map((x) => DB.prepare("SELECT k, v, d FROM seen WHERE acc=? AND k=?").bind(a.id, x.k))))) if (x.results[0]) seen[x.results[0].k] = { v: x.results[0].v, d: x.results[0].d };
    return [200, { ok, seen }];
  }
  if (!["start", "end", "res"].includes(r.k) || !MID.test(r.id) || !["h", "g"].includes(r.side) || !KEY.test(r.key || "")) return [400, { err: "bad" }];
  const s = r.side, key = await sha(r.key);
  if (r.k === "start") {
    if (!PID.test(r.pid || "") || !PID.test(r.opp || "") || r.pid === r.opp) return [400, { err: "bad" }];
    const a = r.token ? await account(env, r.token) : null;
    // أول بلاغ لكل جهة هو اللي يثبت
    await DB.prepare(`INSERT INTO matches (id,${s}_who,${s}_pid,${s}_opp,${s}_key,${s}_at) VALUES (?1,?2,?3,?4,?5,?6)
      ON CONFLICT (id) DO UPDATE SET ${s}_who=excluded.${s}_who,${s}_pid=excluded.${s}_pid,${s}_opp=excluded.${s}_opp,${s}_key=excluded.${s}_key,${s}_at=excluded.${s}_at WHERE ${s}_at IS NULL AND st IS NULL`)
      .bind(r.id, a ? "a:" + a.id : "g:" + r.pid, r.pid, r.opp, key, now).run();
    return [200, { st: "ok" }];
  }
  let m = await DB.prepare("SELECT * FROM matches WHERE id=?").bind(r.id).first();
  if (!m || !m[s + "_at"] || m[s + "_key"] !== key) return [200, { st: "no", why: "solo" }];
  if (r.k === "end" && !m[s + "_end"] && !m.st) {
    if (!/^(left:[hg]|\d{1,3}:\d{1,3})$/.test(r.r || "")) return [400, { err: "bad" }];
    await DB.prepare(`UPDATE matches SET ${s}_r=?, ${s}_end=? WHERE id=? AND ${s}_end IS NULL AND st IS NULL`).bind(r.r, now, r.id).run();
    m = await DB.prepare("SELECT * FROM matches WHERE id=?").bind(r.id).first();
  }
  m = await settle(env, m, now);
  return [200, await resultOf(env, m, s)];
}

export default {
  async fetch(req, env) {
    const origin = req.headers.get("Origin") || "";
    if (!env.ORIGINS.split(",").includes(origin)) return new Response("forbidden", { status: 403 });
    const res = (s, o) => new Response(o && JSON.stringify(o), { status: s, headers: { "Access-Control-Allow-Origin": origin, "Access-Control-Allow-Headers": "content-type", "Access-Control-Allow-Methods": "GET, POST", Vary: "Origin", "content-type": "application/json", "Cache-Control": "no-store" } });
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: res(200).headers });
    if (req.method === "GET") return res(200, env.GOOGLE_ID ? await board(env) : { cid: "", top: [], total: 0 });
    if (req.method !== "POST") return res(405, { err: "post_only" });
    const { success } = await env.LIMIT.limit({ key: req.headers.get("CF-Connecting-IP") || "x" });
    if (!success) return res(429, { err: "slow_down" });
    const t = await req.text();
    if (t.length > (t.startsWith('{"k":"seen"') ? 2e6 : 6000)) return res(413, { err: "too_big" });
    let r; try { r = JSON.parse(t); } catch { r = null; }
    if (!r || typeof r !== "object") return res(400, { err: "bad" });
    return res(...(await post(env, r)));
  },
  // كل دقيقة: sweep، وتنظيف القديم
  async scheduled(ev, env) {
    const now = Date.now();
    await sweep(env, now);
    if (new Date(now).getUTCMinutes() === 7) await env.DB.batch([
      env.DB.prepare("DELETE FROM matches WHERE MAX(COALESCE(h_at,0),COALESCE(g_at,0))<?").bind(now - 7 * DAY),
      env.DB.prepare("DELETE FROM sessions WHERE at<?").bind(now - SESSION),
    ]);
  },
};
