/* كم شخص أونلاين الحين (Cloudflare Workers + D1)، لداشبورد نواف.
   كل صفحة ظاهرة ترسل نبضة كل 30 ثانية (shared/fx.js): POST https://rooms.playestraha.com/online والمحتوى رقم عشوائي للمتصفح.
   اللي وصلت نبضته في آخر 60 ثانية = أونلاين. كل دقيقة ينحفظ العدد في online، والمتوسط ينحسب منه.
   phone = جوال ولا لا، من User-Agent، والآيباد ينحسب مو جوال. نوع الجهاز نفسه ما ينحفظ.
   ما ينحفظ اسم ولا IP ولا صفحة، ورقم المتصفح ينمسح بعد 10 دقايق من آخر نبضة. ما فيه قراءة من هنا: القراءة من D1 مباشرة. */
const LIVE = 60e3, KEEP = 6e5;
const isPhone = (ua) => !/iPad|Tablet/i.test(ua) && /iPhone|iPod|Mobile/i.test(ua) ? 1 : 0;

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
    await env.DB.prepare("INSERT INTO seen (id,at,phone) VALUES (?1,?2,?3) ON CONFLICT (id) DO UPDATE SET at=excluded.at, phone=excluded.phone").bind(id, Date.now(), isPhone(req.headers.get("User-Agent") || "")).run();
    return res(204);
  },
  async scheduled(ev, env) {
    const now = Date.now(), at = new Date(Math.floor(ev.scheduledTime / 6e4) * 6e4).toISOString();
    await env.DB.batch([
      // phones فاضي لو فيه متصفح ما عرفنا جهازه (أول دقيقة بعد التحديث)
      env.DB.prepare("INSERT OR REPLACE INTO online (at,n,phones) SELECT ?1, COUNT(*), CASE WHEN COUNT(phone)=COUNT(*) THEN COALESCE(SUM(phone),0) END FROM seen WHERE at>?2").bind(at, now - LIVE),
      env.DB.prepare("DELETE FROM seen WHERE at<?1").bind(now - KEEP),
    ]);
  },
};
