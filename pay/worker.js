// اشتراكات ميسر، نسخة التجربة (Cloudflare Worker: estraha-pay-test). ميسر يحفظ الباقات والمشتركين ويجدد لحاله، فما نحتاج قاعدة.
// MOYASAR_SK (Secret): المفتاح السري للتجربة. ينحط في Cloudflare بس، والسيرفر يرفض أي مفتاح مو sk_test_
// GET /  صفحة التجربة   POST /subscribe (plan)   GET /done حالة الاشتراك   POST /cancel يوقف التجديد
export const PLANS = {
  m1: { name: "شهر", amount: 899, interval: "month", interval_count: 1 },
  m3: { name: "3 شهور", amount: 2399, interval: "month", interval_count: 3 },
  y1: { name: "سنة", amount: 5999, interval: "year", interval_count: 1 }, // السعر اقتراح، نواف ما أكّده
};
const API = "https://api.moyasar.com/v1", UUID = /^[0-9a-f-]{36}$/i;
const STATUS = { initiated: "ما كمل الدفع", trialing: "تجربة مجانية", active: "شغال", past_due: "التجديد ما نجح، وميسر يعيد المحاولة", paused: "موقوف", canceled: "ملغي", expired: "منتهي" };
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const page = (body, status = 200) => new Response(`<!DOCTYPE html><html lang="ar" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>تجربة الدفع</title>
<style>body{font:18px/1.6 system-ui,sans-serif;max-width:440px;margin:0 auto;padding:24px 16px;background:#fff;color:#1d1a16}button{font:700 18px system-ui;width:100%;min-height:54px;margin:6px 0;border:2px solid #1d1a16;border-radius:14px;background:#ffc93c;color:#1d1a16;cursor:pointer}code{direction:ltr;unicode-bidi:embed}</style>
<h1>تجربة الدفع</h1><p>هذي تجربة، ما ينخصم فيها فلوس.</p>${body}</html>`, { status, headers: { "Content-Type": "text/html;charset=utf-8", "Cache-Control": "no-store" } });

async function moyasar(env, method, path, body) {
  const r = await fetch(API + path, { method, headers: { Authorization: "Basic " + btoa(env.MOYASAR_SK + ":"), "Content-Type": "application/json" }, body: body && JSON.stringify(body) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(`ميسر رد ${r.status}: ${j.message || j.type || ""} ${j.errors ? JSON.stringify(j.errors) : ""}`);
  return j;
}
// الباقة تنعمل مرة وحدة في ميسر ونلقاها بعدين. السعر ما يتعدل بعد ما تنعمل، فالسعر الجديد = باقة جديدة
async function planId(env, k) {
  const p = PLANS[k], list = await moyasar(env, "GET", "/plans?status=active");
  const old = (list.plans || []).find((x) => x.metadata?.key === k && x.amount === p.amount && x.currency === "SAR");
  return (old || await moyasar(env, "POST", "/plans", { ...p, name: "اشتراك استراحة: " + p.name, currency: "SAR", metadata: { key: k } })).id;
}

export default {
  async fetch(req, env) {
    const u = new URL(req.url), at = req.method + " " + u.pathname;
    if (!["GET /", "POST /subscribe", "GET /done", "POST /cancel"].includes(at)) return new Response("not found", { status: 404 });
    if (!/^sk_test_/.test(env.MOYASAR_SK || "")) return page("<p>ناقص المفتاح السري للتجربة (يبدأ بـ <code>sk_test_</code>).</p>", 503);
    if (req.method === "POST" && req.headers.get("Origin") !== u.origin) return new Response("forbidden", { status: 403 });
    try {
      if (at === "GET /") return page(`<form method="post" action="/subscribe">${Object.entries(PLANS).map(([k, p]) => `<button name="plan" value="${k}">${p.name}: ${(p.amount / 100).toFixed(2)} ريال</button>`).join("")}</form>`);
      if (at === "POST /subscribe") {
        const k = String((await req.formData()).get("plan"));
        if (!Object.hasOwn(PLANS, k)) return page("<p>الباقة غلط.</p>", 400);
        const s = await moyasar(env, "POST", "/subscriptions", {
          plan_id: await planId(env, k), cancel_at: new Date(Date.now() + 5 * 365 * 864e5).toISOString(),
          customer_reference: "test_" + crypto.randomUUID(), customer_name: "Test Player", customer_email: "player@example.com",
          success_url: u.origin + "/done", back_url: u.origin + "/",
        });
        // نحفظ الرقم في كوكي، لأن ميسر ما يوثّق إنه يرجّعه في الرابط
        return new Response(null, { status: 303, headers: { Location: "https://checkout.moyasar.com/subscriptions/" + s.id, "Set-Cookie": `sub=${s.id}; Path=/; Max-Age=86400; HttpOnly; Secure; SameSite=Lax` } });
      }
      const id = /(?:^|; )sub=([0-9a-f-]{36})/i.exec(req.headers.get("Cookie") || "")?.[1];
      if (!UUID.test(id || "")) return page("<p>ما لقينا اشتراك على هذا الجهاز.</p>", 400);
      if (at === "POST /cancel") { await moyasar(env, "PUT", `/subscriptions/${id}/cancel`, { at_period_end: true }); return new Response(null, { status: 303, headers: { Location: "/done" } }); }
      // الحالة من ميسر نفسه، مو من الرابط اللي رجع منه اللاعب
      const s = await moyasar(env, "GET", "/subscriptions/" + id), on = ["active", "trialing"].includes(s.status);
      return page(`<h2>حالة الاشتراك: ${esc(STATUS[s.status] || s.status)}</h2>${s.current_period_end ? `<p>مدفوع لين <code>${esc(String(s.current_period_end).slice(0, 10))}</code></p>` : ""}
${s.cancel_at_period_end ? "<p>التجديد موقف.</p>" : on ? `<form method="post" action="/cancel"><button>وقّف التجديد</button></form>` : ""}<p><a href="/">رجوع للباقات</a></p>`);
    } catch (e) { return page(`<p>صار خطأ: ${esc(e.message)}</p>`, 502); }
  },
};
