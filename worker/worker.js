/* سيرفر صغير على Cloudflare Workers (مجاني) يتأكد من الدفع في Moyasar بالمفتاح السري.
   المفتاح السري يبقى هنا بس، وما يوصل للمتصفح أبدًا.

   الإعدادات في Cloudflare (Settings > Variables):
     MOYASAR_SK  (Secret)  المفتاح السري من Moyasar، يبدأ بـ sk_
     PRICE       (Text)    السعر بالهللة، مثل 1900 = ١٩ ريال
     ORIGIN      (Text)    رابط الموقع، مثل https://nawvfz-sys.github.io
     DEVICES     (Text)    كم جهاز يفتح بنفس الكود، مثل 3
   وربط KV (اختياري، عشان حد الأجهزة): Bindings > KV namespace باسم LIC

   POST /unlock {id, device}  يتأكد إن الدفعة مدفوعة، ويسجّل الجهاز
   POST /check  {id, device}  يتأكد إن الدفعة ما انسحبت (استرجاع) وإن الجهاز مسجّل */
export default {
  async fetch(req, env) {
    const cors = {
      "Access-Control-Allow-Origin": env.ORIGIN || "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Vary": "Origin",
    };
    const out = (body, status = 200) =>
      new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });
    if (req.method === "OPTIONS") return new Response(null, { headers: cors });
    const path = new URL(req.url).pathname;
    if (req.method !== "POST" || !["/unlock", "/check"].includes(path)) return out({ error: "not_found" }, 404);

    let id, device;
    try { ({ id, device } = await req.json()); } catch { return out({ error: "bad_request" }, 400); }
    id = String(id || "").trim(); device = String(device || "").slice(0, 64);
    if (!/^[0-9a-f-]{36}$/i.test(id) || !device) return out({ error: "bad_code" }, 400);

    // نسأل Moyasar عن الدفعة بالمفتاح السري
    const r = await fetch("https://api.moyasar.com/v1/payments/" + id, {
      headers: { Authorization: "Basic " + btoa(env.MOYASAR_SK + ":") },
    });
    if (r.status === 404) return out({ error: "bad_code" }, 404);
    if (!r.ok) return out({ error: "upstream" }, 502);
    const p = await r.json();
    const paid = p.status === "paid" && p.currency === "SAR" && p.amount >= Number(env.PRICE || 0) && !(p.refunded > 0);
    if (!paid) return out({ error: p.status === "refunded" ? "refunded" : "not_paid" }, 402);

    // حد الأجهزة لكل كود (لو فيه KV)
    if (env.LIC) {
      const max = Number(env.DEVICES || 3);
      const list = JSON.parse((await env.LIC.get(id)) || "[]");
      if (!list.includes(device)) {
        if (path === "/check") return out({ error: "device_removed" }, 403);
        if (list.length >= max) return out({ error: "limit", max }, 409);
        list.push(device);
        await env.LIC.put(id, JSON.stringify(list));
      }
    }
    return out({ ok: true });
  },
};
