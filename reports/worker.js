/* بلاغات الأسئلة (shared/report.js)، وبلاغات اللاعبين العشوائيين، وعدّاد 1v1 (Cloudflare Workers + D1).
   POST https://rooms.playestraha.com/report
     {"g":"sitmiya","id":"cap-3","q":"نص السؤال","a":"الجواب","c":"cap","p":400,"d":"easy|hard|wrong|bad|unreal","u":"رقم الجهاز العشوائي","m":"tv|room"}
   d: wrong = الجواب غلط، bad = السؤال سيء، unreal = الأجوبة مو واقعية (فاميلي فيود)، easy = أسهل من نقاطه، hard = أصعب من نقاطه.
   p: نقاط السؤال 200|400|600، أو مستواه 1 سهل|2 وسط|3 صعب بالألعاب اللي فيها مستويات، أو 0 لو ما له. easy وhard لازم معها p.
     {"k":"player","g":"saar","u":"جهاز المبلّغ","t":"جهاز اللاعب","n":"اسمه","w":"talk|name|spam|info","m":["آخر رسايله"],"r":"كود الغرفة"}
     {"k":"duel","u":"رقم الجهاز","o":"android|ios|pc","v":[{"id":"رقم البحث أو التحدي","e":"search|room|close|tap|miss|found|pair|start|r1|r2|r3|done|quit|gone|test","s":"h|g","ago":ملي ثانية,"m":"رقم التحدي","g":"أول لعبة","n":عدد الألعاب,"w":"مع gone بس: close|away|net"}]}
   كل جهاز له بلاغ واحد لكل سؤال، ولو بلّغ مرة ثانية يتحدث. ما فيه قراءة للبلاغات من هنا: القراءة من قاعدة D1 مباشرة.
   GET /report يرجّع {"wait":ثواني|null,"n":عدد الغرف}: وقت الانتظار المتوقع في 1v1. */
const cors = (o) => ({ "Access-Control-Allow-Origin": o, "Access-Control-Allow-Headers": "content-type", "Access-Control-Allow-Methods": "GET, POST", "Vary": "Origin" });
const str = (v, n) => (typeof v === "string" ? v.trim().slice(0, n) : "");

/* وقت الانتظار المتوقع في 1v1 = الوقت اللي يلقى فيه نص اللاعبين خصم، من آخر 60 غرفة عرفنا نهايتها خلال 24 ساعة.
   اللي ألغى غرفته قبل يدخل أحد ما نعرف كم كان بينتظر، فينحسب «انتظر على الأقل كذا» (Kaplan-Meier).
   لو حسبنا اللي لقوا خصم بس، يطلع الوقت أقصر من الحقيقة، لأن أكثر من نص الغرف تنلغى.
   null = أقل من نصهم لقى خصم. أقل من 20 غرفة: ما نعطي رقم (n بس).
   +ev مو غلطة: بدونها القاعدة تمشي على فهرس (ev, at) من أول السجل لكل غرفة، وبها تروح للمفتاح (id) على طول. */
const WAIT_SQL = `SELECT r.at a,
  (SELECT MIN(at) FROM duel_log WHERE id = r.id || '-1' AND +ev = 'pair') p,
  (SELECT MIN(at) FROM duel_log WHERE id = r.id AND +ev = 'close') c
  FROM (SELECT id, at FROM duel_log WHERE ev = 'room' AND at > ? ORDER BY at DESC LIMIT 90) r ORDER BY r.at DESC`;
export function expectedWait(rows) {
  const x = rows.filter((r) => r.p || r.c).slice(0, 60)
    .map((r) => ({ s: Math.max(0, (Date.parse(r.p || r.c) - Date.parse(r.a)) / 1000), hit: !!r.p }))
    .sort((a, b) => a.s - b.s || b.hit - a.hit);
  let left = x.length, still = 1;
  if (left >= 20) for (const r of x) {
    if (r.hit && (still *= 1 - 1 / left) <= 0.5) return { wait: Math.max(1, Math.round(r.s)), n: x.length };
    left--;
  }
  return { wait: null, n: x.length };
}
let waitMem = null, waitAt = 0; // نتيجة وحدة للكل كل 20 ثانية، عشان ما نقرأ القاعدة مع كل لاعب

export default {
  async fetch(req, env) {
    const origin = req.headers.get("Origin") || "";
    if (!env.ORIGINS.split(",").includes(origin)) return new Response("forbidden", { status: 403 });
    const res = (s, t) => new Response(t, { status: s, headers: cors(origin) });
    if (new URL(req.url).pathname !== "/report") return res(404, "not_found");
    if (req.method === "OPTIONS") return res(204, null);
    if (req.method === "GET") {
      if (!waitMem || Date.now() - waitAt > 20000) {
        const { results } = await env.DB.prepare(WAIT_SQL).bind(new Date(Date.now() - 864e5).toISOString()).all();
        waitMem = expectedWait(results); waitAt = Date.now();
      }
      return new Response(JSON.stringify(waitMem), { headers: { ...cors(origin), "content-type": "application/json", "Cache-Control": "no-store" } });
    }
    if (req.method !== "POST") return res(405, "post_only");
    const body = await req.text();
    if (body.length > 4000) return res(413, "too_big");
    let r; try { r = JSON.parse(body); } catch { return res(400, "bad_json"); }
    // العدّاد له حد لحاله عشان ما ياكل من حد البلاغات
    const { success } = await env.LIMIT.limit({ key: (r?.k === "duel" ? "d:" : "") + (req.headers.get("CF-Connecting-IP") || "x") });
    if (!success) return res(429, "slow_down");
    if (r?.k === "duel") {
      const u = str(r.u, 20), ID = (x) => typeof x === "string" && /^[a-z0-9]{6,20}(-\d{1,3})?$/.test(x), now = Date.now(), os = ["android", "ios", "pc"].includes(r.o) ? r.o : null;
      const v = (Array.isArray(r.v) ? r.v : []).slice(0, 20).filter((x) => x && ID(x.id) && ["search", "room", "close", "tap", "miss", "found", "pair", "start", "r1", "r2", "r3", "done", "quit", "gone", "test"].includes(x.e));
      if (!/^[a-z0-9]{6,20}$/.test(u) || !v.length) return res(400, "bad_report");
      // المفتاح (id, ev, device): نفس البلاغ لو تكرر ينترك
      const q = env.DB.prepare("INSERT OR IGNORE INTO duel_log (id,ev,device,side,mid,game,games,at,os,why) VALUES (?,?,?,?,?,?,?,?,?,?)");
      await env.DB.batch(v.map((x) => q.bind(x.id, x.e, u, x.s === "h" ? "h" : "g", ID(x.m) ? x.m : null, str(x.g, 20) || null,
        Number.isInteger(x.n) && x.n >= 0 && x.n < 20 ? x.n : null, new Date(now - Math.min(Math.max(Number(x.ago) || 0, 0), 7 * 864e5)).toISOString(),
        os, x.e === "gone" && ["close", "away", "net"].includes(x.w) ? x.w : null)));
      return res(200, "ok");
    }
    if (r?.k === "player") {
      const g = str(r.g, 20), u = str(r.u, 20), t = str(r.t, 20), room = str(r.r, 10), ok = (x) => /^[a-z0-9]{6,20}$/.test(x);
      if (!/^[a-z0-9]+$/.test(g) || !ok(u) || !ok(t) || u === t || !["talk", "name", "spam", "info"].includes(r.w)) return res(400, "bad_report");
      const msgs = (Array.isArray(r.m) ? r.m : []).slice(-8).map((x) => str(x, 120)).filter(Boolean);
      await env.DB.prepare(
        "INSERT INTO player_reports (game,room,target,name,reason,msgs,device,at) VALUES (?,?,?,?,?,?,?,?) " +
        "ON CONFLICT (room,target,device) DO UPDATE SET reason=excluded.reason, msgs=excluded.msgs, at=excluded.at"
      ).bind(g, room, t, str(r.n, 18), r.w, JSON.stringify(msgs), u, new Date().toISOString()).run();
      return res(200, "ok");
    }
    const g = str(r?.g, 20), id = str(r?.id, 40), q = str(r?.q, 400), u = str(r?.u, 20), p = Number(r?.p);
    if (!/^[a-z0-9]+$/.test(g) || !q || !/^[a-z0-9]{6,20}$/.test(u) || !["easy", "hard", "wrong", "bad", "unreal"].includes(r.d) || ![0, 1, 2, 3, 200, 400, 600].includes(p) || (!p && ["easy", "hard"].includes(r.d))) return res(400, "bad_report");
    await env.DB.prepare(
      "INSERT INTO reports (game,qid,question,answer,cat,points,dir,device,mode,at) VALUES (?,?,?,?,?,?,?,?,?,?) " +
      "ON CONFLICT (game,question,device) DO UPDATE SET dir=excluded.dir, points=excluded.points, at=excluded.at"
    ).bind(g, id, q, str(r.a, 200), str(r.c, 20), p, r.d, u, r.m === "tv" ? "tv" : "room", new Date().toISOString()).run();
    return res(200, "ok");
  },
};
