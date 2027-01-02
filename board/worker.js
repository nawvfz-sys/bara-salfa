/* ليدر بورد 1v1 (Cloudflare Workers + D1): تسجيل بحساب Google، نقاط، ترتيب، ستريك وإنجازات.
   اللعب نفسه ما يحتاج تسجيل. المسجّل بس يدخل الترتيب، وتنحسب له المباراة حتى لو خصمه مو مسجّل.

   GET  /board                    {cid, top:[{n,p,w,s,b}], total, lg:{n,end,left}, prev}   cid فاضي = الليدر بورد مقفل
                                  lg الدوري الحالي (left كم باقي له)، وprev أول 3 في اللي قبله {n, top:[{n,p}]} أو null
   POST /board  (JSON، والرد JSON)
     {k:"login", cred}            cred = توكن Google. يرجّع {token, me}. لو me.u صفر، لسا ما اختار اليوزر
     {k:"name", token, name}      يثبّت اليوزر مرة وحدة: {me} أو {err:"taken|bad|set"}
     {k:"me", token}              {me} أو {me:null} لو الجلسة انتهت. me.lg = {r,p} مركزه ونقاطه في الدوري اللي قبل
     {k:"logout", token}          {k:"delete", token} يمسح الحساب ونتايجه
     {k:"start", id, side:"h|g", pid, opp, key, token?}      بدأت المباراة
     {k:"end", id, side, key, r, token?}     r: "h:نقاطه:g" مثل "80:65"، أو "left:h" / "left:g" للي طلع
     {k:"seen", token, have:{مفتاح:نسخة}, put?:{مفتاح:{v,d}}}   الأسئلة اللي مرت عليه (shared/seen.js). يرجّع {ok:{مفتاح:النسخة الجديدة}, seen:{اللي نسخته عندنا غير}}
     {k:"res", id, side, key}     نتيجة الحساب: {st:"wait"} أو {st:"no",why} أو {st:"ok", ...}

   الدوري: أسبوعين، وينتهي السبت 11:59 مساءً بتوقيت الرياض. بعد نهايته بدقيقة ينحفظ ترتيبه في standings وترجع النقاط صفر للكل.
   الستريك والإنجازات ما تتصفر. والمباراة تنحسب للدوري اللي خلصت فيه حتى لو تأخر بلاغ الخصم.

   ضد الغش: الجوالين يبلّغون، وما تنحسب إلا لو بدأت عند الاثنين واتفقوا على النتيجة.
   بلاغ «أنا خسرت» نصدقه على طول، وبلاغ «أنا فزت» لحاله ينتظر WAIT، عشان اللي سكّر جواله ما يحرم الفايز.
   اللي يضبط كود المباراة هو جوال القائد مو السيرفر، فاللي عنده خبرة يقدر يغش. لو صارت فيه جائزة لازم مراجعة الفايز قبل ما ياخذها. */
export const PTS = { w: 3, d: 1, l: -1 }; // والمجموع ما ينزل تحت الصفر
export const STREAKS = [3, 5, 10, 20];
const WAIT = 45e3;          // ننتظر بلاغ الخصم
const FULL = 60e3;          // أقصر مباراة كاملة ممكنة أطول من كذا (3 جولات بمقدماتها)
const SAME = 3;             // كم مباراة تنحسب باليوم ضد نفس الخصم
const SESSION = 180 * 864e5, DAY = 864e5, RIYADH = 3 * 36e5, TOP = 50;
const END0 = Date.UTC(2027, 0, 9, 21), LEN = 14 * 864e5; // نهاية الدوري الأول: 10 يناير 2027 الساعة 00:00 بالرياض
const GRACE = 60e3;         // أطول من WAIT، عشان مباريات آخر لحظة تنحسب قبل التصفير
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
// نفس الترتيب بعمودين مع سطر الحساب a: مركزه، واللي قدامه. يوفر رحلتين
const FRONT = AHEAD.replace(/\?(\d)/g, (_, i) => ["a.id", "a.pts", "a.w", "a.last"][i - 1]);
const RANK = `CASE WHEN a.pts>0 THEN 1+(SELECT COUNT(*) FROM accounts WHERE ${FRONT}) END`;
const NEXT = `CASE WHEN a.pts>0 THEN (SELECT json_object('name',name,'pts',pts) FROM accounts WHERE ${FRONT} ORDER BY pts, w, last DESC LIMIT 1) END`;
async function meOf(env, a) {
  if (!a) return null;
  const me = { n: a.name, u: a.u ? 1 : 0, p: a.pts, w: a.w, d: a.d, l: a.l, s: a.streak, b: a.best, rank: null, next: null };
  if (!played(a)) return me;
  me.rank = a.rank || await rankOf(env, a);
  // اللي قدامه على طول، وكم فوز يعدّيه
  if (me.rank > 1) {
    const x = a.nx ? JSON.parse(a.nx) : await env.DB.prepare(`SELECT name, pts FROM accounts WHERE ${AHEAD} ORDER BY pts, w, last DESC LIMIT 1`).bind(a.id, a.pts, a.w, a.last).first();
    if (x) me.next = { n: x.name, wins: Math.floor((x.pts - a.pts) / PTS.w) + 1 };
  }
  return me;
}

/* ---------- الدوري ---------- */
const endOf = (n) => END0 + (n - 1) * LEN;
let cur = 0; // الدوري المفتوح الحين. يزيد بس
async function league(env, now) {
  if (cur && now < endOf(cur) + GRACE) return cur;
  const open = async () => (cur = 1 + ((await env.DB.prepare("SELECT MAX(n) n FROM leagues").first()).n || 0));
  await open();
  while (now >= endOf(cur) + GRACE) {
    const n = cur, end = endOf(n);
    // مباريات هالدوري اللي ما انحسبت للحين
    const { results } = await env.DB.prepare("SELECT * FROM matches WHERE st IS NULL AND (h_end<?1 OR g_end<?1)").bind(end).all();
    for (const m of results) { const q = settle(env, m, now); if (q.length) await env.DB.batch(q).catch((e) => console.error(e)); }
    // كلها سوا، وآخر أمر يقفل الدوري. فلو وصل طلبين مع بعض يتصفّر مرة وحدة
    const go = "NOT EXISTS (SELECT 1 FROM leagues WHERE n=?1)";
    await env.DB.batch([
      env.DB.prepare(`INSERT OR IGNORE INTO standings (n,rank,acc,pts,w,d,l) SELECT ?1, ROW_NUMBER() OVER (ORDER BY pts DESC, w DESC, last), id, pts, w, d, l FROM accounts WHERE pts>0 AND ${go}`).bind(n),
      env.DB.prepare(`UPDATE accounts SET pts=0, w=0, d=0, l=0 WHERE (pts>0 OR w>0 OR d>0 OR l>0) AND ${go}`).bind(n),
      env.DB.prepare("INSERT OR IGNORE INTO leagues (n,end_at,closed) VALUES (?1,?2,?3)").bind(n, end, now),
    ]);
    memo = null;
    await open();
  }
  return cur;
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

// أوامر حساب المباراة، كلها في batch وحدة: يا تنحفظ كلها يا ولا شي. فاضية = ما جا وقتها أو انحسبت.
// كل أمر شرطه إن المباراة ما انحسبت (st فاضي)، وآخر أمر يقفلها. فلو وصل بلاغين سوا، أو انعاد البلاغ، تنحسب مرة وحدة
const OPEN = "EXISTS (SELECT 1 FROM matches WHERE id=?2 AND st IS NULL)";
function settle(env, m, now) {
  const j = m.st ? null : judge(m, now);
  if (!j) return [];
  const at = Math.min(m.h_end || Infinity, m.g_end || Infinity);
  if (at >= endOf(cur)) return []; // خلصت بعد نهاية الدوري، تنتظر التصفير وتنحسب للجديد
  const day = Math.floor((at + RIYADH) / DAY) * DAY - RIYADH;
  const close = (st, why, q = "", ...v) => env.DB.prepare(`UPDATE matches SET st=?, why=?, at=? WHERE id=? AND st IS NULL${q}`).bind(st, why, at, m.id, ...v);
  if (j.st !== "ok") return [close("no", j.why)];
  const accs = ["h", "g"].filter((s) => (m[s + "_who"] || "").startsWith("a:")).map((s) => [s, m[s + "_who"].slice(2), m[(s === "h" ? "g" : "h") + "_who"]]);
  return [
    ...accs.map(([, id, opp]) => close("no", "same", " AND (SELECT COUNT(*) FROM results WHERE acc=? AND opp=? AND at>=? AND at<?)>=?", id, opp, day, day + DAY, SAME)),
    ...accs.flatMap(([s, id, opp]) => score(env, id, m, j.r, s, opp, at)),
    close("ok", null),
  ];
}

function score(env, id, m, r, side, opp, at) {
  const DB = env.DB, res = !r.win ? "d" : r.win === side ? "w" : "l";
  const streak = { w: "a.streak+1", d: "a.streak", l: "0" }[res]; // التعادل ما يكسر الستريك
  const q = [
    // اللي عنده صفر ما ينقص
    DB.prepare(`INSERT OR IGNORE INTO results (acc,mid,opp,res,pts,mine,his,at,streak,broke,r0)
      SELECT a.id,?2,?3,'${res}',MAX(${PTS[res]},-a.pts),?4,?5,?6,${streak},${res === "l" ? "a.streak" : 0},${RANK} FROM accounts a WHERE a.id=?1 AND ${OPEN}`)
      .bind(id, m.id, opp, r.left ? null : r[side], r.left ? null : r[side === "h" ? "g" : "h"], at),
    DB.prepare(`UPDATE accounts AS a SET pts=MAX(0,pts+${PTS[res]}), ${res}=${res}+1, streak=${streak}, best=MAX(best,${streak}), last=?3 WHERE id=?1 AND ${OPEN}`).bind(id, m.id, at),
    DB.prepare(`UPDATE results SET r1=(SELECT ${RANK} FROM accounts a WHERE a.id=?1) WHERE acc=?1 AND mid=?2 AND ${OPEN}`).bind(id, m.id),
  ];
  if (res === "w") q.push(DB.prepare(`INSERT OR IGNORE INTO achievements (acc,k,mid,at) SELECT id,'s'||streak,?2,?3 FROM accounts WHERE id=?1 AND streak IN (${STREAKS}) AND ${OPEN}`).bind(id, m.id, at));
  return q;
}

// يحسبها لو جا وقتها، ويقرأ نتيجة هالجهة في نفس الرحلة
async function resultOf(env, m, side, now) {
  const DB = env.DB, q = settle(env, m, now), n = q.length, who = m[side + "_who"], acc = who.startsWith("a:"), id = who.slice(2);
  if (!n && (!m.st || m.st === "busy")) return { st: "wait" };
  if (!n && !acc) return { st: "guest" };
  const got = await DB.batch([...q,
    DB.prepare("SELECT st, why FROM matches WHERE id=?").bind(m.id),
    DB.prepare("SELECT * FROM results WHERE acc=? AND mid=?").bind(id, m.id),
    DB.prepare("SELECT k FROM achievements WHERE acc=? AND mid=?").bind(id, m.id),
    DB.prepare(`SELECT a.*, ${RANK} rank, ${NEXT} nx FROM accounts a WHERE a.id=?`).bind(id),
  ]);
  if (n) memo = null;
  const [[x = m], [r], ach, [a]] = got.slice(n).map((y) => y.results);
  if (!x.st || x.st === "busy") return { st: "wait" }; // busy: النسخة القديمة من السيرفر تحسبها الحين
  if (!acc) return { st: "guest" };
  if (x.st === "no") return { st: "no", why: x.why };
  if (!r) return { st: "no", why: "gone" };
  return { st: "ok", res: r.res, p: r.pts, s: r.streak, broke: r.broke, r0: r.r0, r1: r.r1, ach: ach.map((y) => y.k), me: await meOf(env, a) };
}

/* ---------- الطلبات ---------- */
// المباريات اللي بلّغ عنها جوال واحد وخلص وقت انتظارها. مع كل قراءة للترتيب ومع الكرون، عشان الفايز ما ينتظر الكرون
async function sweep(env, now) {
  await league(env, now);
  const { results } = await env.DB.prepare("SELECT * FROM matches WHERE st IS NULL AND (h_end<?1 OR g_end<?1) LIMIT 50").bind(now - WAIT).all();
  for (const m of results) {
    const q = settle(env, m, now);
    // لو خربت وحدة، الباقي يكمل
    if (q.length) await env.DB.batch(q).then(() => { memo = null; }, (e) => console.error(e));
  }
}
let memo = null, memoAt = 0; // القائمة نفسها للكل كل 10 ثواني
async function board(env) {
  if (!memo || Date.now() - memoAt > 1e4) {
    await sweep(env, Date.now()).catch((e) => console.error(e));
    const [t, c, p] = await env.DB.batch([
      env.DB.prepare(`SELECT name n, pts p, w, streak s, best b FROM accounts WHERE pts>0 ORDER BY pts DESC, w DESC, last LIMIT ${TOP}`),
      env.DB.prepare("SELECT COUNT(*) n FROM accounts WHERE pts>0"),
      env.DB.prepare("SELECT a.name n, s.pts p FROM standings s JOIN accounts a ON a.id=s.acc WHERE s.n=? AND s.rank<4 ORDER BY s.rank").bind(cur - 1),
    ]);
    memo = { top: t.results, total: c.results[0].n, prev: p.results.length ? { n: cur - 1, top: p.results } : null }; memoAt = Date.now();
  }
  const end = endOf(cur);
  return { cid: env.GOOGLE_ID, ...memo, lg: { n: cur, end, left: end - Date.now() } };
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
  if (r.k === "me") {
    const a = await account(env, r.token), me = await meOf(env, a);
    if (me && await league(env, now) > 1) me.lg = await DB.prepare("SELECT rank r, pts p FROM standings WHERE n=? AND acc=?").bind(cur - 1, a.id).first();
    return [200, { me }];
  }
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
        ...["sessions", "results", "achievements", "seen", "standings"].map((t) => DB.prepare(`DELETE FROM ${t} WHERE acc=?`).bind(a.id)),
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
  await league(env, now);
  // البلاغ وقراءة المباراة في رحلة وحدة
  const good = r.k === "end" && /^(left:[hg]|\d{1,3}:\d{1,3})$/.test(r.r || "");
  const got = await DB.batch([
    ...(good ? [DB.prepare(`UPDATE matches SET ${s}_r=?, ${s}_end=? WHERE id=? AND ${s}_key=? AND ${s}_end IS NULL AND st IS NULL`).bind(r.r, now, r.id, key)] : []),
    DB.prepare("SELECT * FROM matches WHERE id=?").bind(r.id),
  ]), m = got.at(-1).results[0];
  if (!m || !m[s + "_at"] || m[s + "_key"] !== key) return [200, { st: "no", why: "solo" }];
  if (r.k === "end" && !good && !m[s + "_end"] && !m.st) return [400, { err: "bad" }];
  return [200, await resultOf(env, m, s, now)];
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
