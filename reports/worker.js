/* بلاغات صعوبة الأسئلة، وبلاغات اللاعبين العشوائيين، وعدّاد 1v1 (Cloudflare Workers + D1).
   POST https://rooms.playestraha.com/report
     {"g":"sitmiya","id":"cap-3","q":"نص السؤال","a":"الجواب","c":"cap","p":400,"d":"easy|hard","u":"رقم الجهاز العشوائي","m":"tv|room"}
   d: easy = أسهل من نقاطه، hard = أصعب من نقاطه.
     {"k":"player","g":"saar","u":"جهاز المبلّغ","t":"جهاز اللاعب","n":"اسمه","w":"talk|name|spam|info","m":["آخر رسايله"],"r":"كود الغرفة"}
     {"k":"duel","u":"رقم الجهاز","v":[{"id":"رقم البحث أو التحدي","e":"search|room|close|tap|miss|found|pair|start|r1|r2|r3|done|quit|gone|test","s":"h|g","ago":ملي ثانية,"m":"رقم التحدي","g":"أول لعبة","n":عدد الألعاب}]}
   كل جهاز له بلاغ واحد لكل سؤال، ولو بلّغ مرة ثانية يتحدث. ما فيه قراءة من هنا: القراءة من قاعدة D1 مباشرة. */
const cors = (o) => ({ "Access-Control-Allow-Origin": o, "Access-Control-Allow-Headers": "content-type", "Access-Control-Allow-Methods": "POST", "Vary": "Origin" });
const str = (v, n) => (typeof v === "string" ? v.trim().slice(0, n) : "");

export default {
  async fetch(req, env) {
    const origin = req.headers.get("Origin") || "";
    if (!env.ORIGINS.split(",").includes(origin)) return new Response("forbidden", { status: 403 });
    const res = (s, t) => new Response(t, { status: s, headers: cors(origin) });
    if (new URL(req.url).pathname !== "/report") return res(404, "not_found");
    if (req.method === "OPTIONS") return res(204, null);
    if (req.method !== "POST") return res(405, "post_only");
    const body = await req.text();
    if (body.length > 4000) return res(413, "too_big");
    let r; try { r = JSON.parse(body); } catch { return res(400, "bad_json"); }
    // العدّاد له حد لحاله عشان ما ياكل من حد البلاغات
    const { success } = await env.LIMIT.limit({ key: (r?.k === "duel" ? "d:" : "") + (req.headers.get("CF-Connecting-IP") || "x") });
    if (!success) return res(429, "slow_down");
    if (r?.k === "duel") {
      const u = str(r.u, 20), ID = (x) => typeof x === "string" && /^[a-z0-9]{6,20}(-\d{1,3})?$/.test(x), now = Date.now();
      const v = (Array.isArray(r.v) ? r.v : []).slice(0, 20).filter((x) => x && ID(x.id) && ["search", "room", "close", "tap", "miss", "found", "pair", "start", "r1", "r2", "r3", "done", "quit", "gone", "test"].includes(x.e));
      if (!/^[a-z0-9]{6,20}$/.test(u) || !v.length) return res(400, "bad_report");
      // المفتاح (id, ev, device): نفس البلاغ لو تكرر ينترك
      const q = env.DB.prepare("INSERT OR IGNORE INTO duel_log (id,ev,device,side,mid,game,games,at) VALUES (?,?,?,?,?,?,?,?)");
      await env.DB.batch(v.map((x) => q.bind(x.id, x.e, u, x.s === "h" ? "h" : "g", ID(x.m) ? x.m : null, str(x.g, 20) || null,
        Number.isInteger(x.n) && x.n >= 0 && x.n < 20 ? x.n : null, new Date(now - Math.min(Math.max(Number(x.ago) || 0, 0), 7 * 864e5)).toISOString())));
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
    if (!/^[a-z0-9]+$/.test(g) || !q || !/^[a-z0-9]{6,20}$/.test(u) || !["easy", "hard"].includes(r.d) || ![200, 400, 600].includes(p)) return res(400, "bad_report");
    await env.DB.prepare(
      "INSERT INTO reports (game,qid,question,answer,cat,points,dir,device,mode,at) VALUES (?,?,?,?,?,?,?,?,?,?) " +
      "ON CONFLICT (game,question,device) DO UPDATE SET dir=excluded.dir, points=excluded.points, at=excluded.at"
    ).bind(g, id, q, str(r.a, 200), str(r.c, 20), p, r.d, u, r.m === "tv" ? "tv" : "room", new Date().toISOString()).run();
    return res(200, "ok");
  },
};
