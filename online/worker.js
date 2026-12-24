/* كم شخص أونلاين الحين (Cloudflare Workers + D1)، لداشبورد نواف.
   كل صفحة ظاهرة ترسل نبضة كل 30 ثانية (shared/fx.js): POST https://rooms.playestraha.com/online والمحتوى رقم عشوائي للمتصفح.
   اللي وصلت نبضته في آخر 60 ثانية = أونلاين. كل دقيقة ينحفظ العدد في online، والمتوسط ينحسب منه.
   ما ينحفظ اسم ولا IP ولا صفحة، ورقم المتصفح ينمسح بعد 10 دقايق من آخر نبضة. ما فيه قراءة من هنا: القراءة من D1 مباشرة. */
const LIVE = 60e3, KEEP = 6e5;

export default {
  async fetch(req, env) {
    const res = (s) => new Response(null, { status: s });
    if (!env.ORIGINS.split(",").includes(req.headers.get("Origin") || "")) return res(403);
    if (req.method !== "POST") return res(405);
    const id = await req.text();
    if (!/^[a-z0-9]{12,20}$/.test(id)) return res(400);
    // الحد عالي لأن جوالات كثيرة تطلع من نفس الـ IP
    const { success } = await env.LIMIT.limit({ key: req.headers.get("CF-Connecting-IP") || "x" });
    if (!success) return res(429);
    await env.DB.prepare("INSERT INTO seen (id,at) VALUES (?1,?2) ON CONFLICT (id) DO UPDATE SET at=excluded.at").bind(id, Date.now()).run();
    return res(204);
  },
  async scheduled(ev, env) {
    const now = Date.now(), at = new Date(Math.floor(ev.scheduledTime / 6e4) * 6e4).toISOString();
    await env.DB.batch([
      env.DB.prepare("INSERT OR REPLACE INTO online (at,n) SELECT ?1, COUNT(*) FROM seen WHERE at>?2").bind(at, now - LIVE),
      env.DB.prepare("DELETE FROM seen WHERE at<?1").bind(now - KEEP),
    ]);
  },
};
