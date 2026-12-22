/* شات Kick لصفحة «مع الشات» (Cloudflare Workers + Durable Objects).
   Twitch ينقرأ من المتصفح مباشرة، بس Kick يرسل الشات لسيرفر (webhook)، وهذا هو السيرفر.

   GET  /kick/ws?c=<اسم القناة>  (WebSocket)  الصفحة تسمع شات القناة
        السيرفر يرسل: {"t":"on"} اشتغل | {"t":"m","u":رقم,"n":اسم,"x":الرسالة} | {"t":"err","e":"no_channel|not_ready|kick_down"}
        العميل يرسل {"t":"ping"} ويرد عليه Cloudflare بـ {"t":"pong"}
   POST /kick/hook   رسائل Kick. نتأكد من توقيعها قبل ما نقبلها
   GET  /kick/health يقول هل المفاتيح محطوطة

   كل قناة = Durable Object واحد. أول صفحة تفتح القناة تشترك في شاتها عند Kick،
   وبعد دقيقتين من آخر صفحة طلعت نلغي الاشتراك. ما نحفظ أي رسالة.
   الأسرار: KICK_ID وKICK_SECRET (من kick.com > Settings > Developer). ORIGINS روابط الموقع المسموحة */
import { DurableObject } from "cloudflare:workers";

// KICK_API وKICK_AUTH للاختبار المحلي بس (kick/test.js)
const api = (env) => env.KICK_API || "https://api.kick.com/public/v1";
const auth = (env) => env.KICK_AUTH || "https://id.kick.com";
const SLUG = /^[a-z0-9_-]{2,40}$/;
const EMPTY_MS = 2 * 60e3, MAX_CONN = 12, SKEW_MS = 10 * 60e3;

export class Channel extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('{"t":"ping"}', '{"t":"pong"}'));
  }

  async token() {
    const t = await this.ctx.storage.get("tok");
    if (t && t.exp > Date.now() + 60e3) return t.v;
    const r = await fetch(auth(this.env) + "/oauth/token", {
      method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ grant_type: "client_credentials", client_id: this.env.KICK_ID, client_secret: this.env.KICK_SECRET }),
    });
    if (!r.ok) throw new Error("token " + r.status);
    const j = await r.json();
    await this.ctx.storage.put("tok", { v: j.access_token, exp: Date.now() + Number(j.expires_in || 3600) * 1000 });
    return j.access_token;
  }

  async api(method, path, body) {
    const r = await fetch(api(this.env) + path, {
      method, headers: { Authorization: "Bearer " + (await this.token()), ...(body ? { "content-type": "application/json" } : {}) },
      body: body ? JSON.stringify(body) : undefined,
    });
    if (r.status === 401) await this.ctx.storage.delete("tok");
    if (!r.ok) throw new Error(path.split("?")[0] + " " + r.status);
    return r.status === 204 ? null : (await r.json()).data;
  }

  // نشترك في شات القناة. لو فيه اشتراك من قبل نستخدمه
  async subscribe(slug) {
    let id = await this.ctx.storage.get("uid");
    if (!id) {
      const ch = await this.api("GET", "/channels?slug=" + encodeURIComponent(slug));
      id = ch && ch[0] && ch[0].broadcaster_user_id;
      if (!id) return "no_channel";
      await this.ctx.storage.put("uid", id);
    }
    const have = (await this.api("GET", "/events/subscriptions?broadcaster_user_id=" + id)) || [];
    if (have.some((s) => s.event === "chat.message.sent")) return "";
    const made = await this.api("POST", "/events/subscriptions", {
      method: "webhook", broadcaster_user_id: id, events: [{ name: "chat.message.sent", version: 1 }],
    });
    if (!made || !made[0] || made[0].error) throw new Error("subscribe " + (made && made[0] && made[0].error));
    return "";
  }

  async fetch(req) {
    const slug = new URL(req.url).searchParams.get("c");
    if (this.ctx.getWebSockets().length >= MAX_CONN) return new Response("busy", { status: 429 });
    const [client, server] = Object.values(new WebSocketPair());
    this.ctx.acceptWebSocket(server);
    await this.ctx.storage.deleteAlarm();
    let err = "";
    if (!this.env.KICK_ID || !this.env.KICK_SECRET) err = "not_ready";
    else {
      // صفحتين بنفس اللحظة ما يشتركون مرتين
      this.busy = this.busy || this.subscribe(slug).finally(() => { this.busy = null; });
      try { err = await this.busy; } catch (e) { console.log("kick", slug, String(e)); err = "kick_down"; }
    }
    server.send(JSON.stringify(err ? { t: "err", e: err } : { t: "on" }));
    if (err) server.close(1000, err);
    return new Response(null, { status: 101, webSocket: client });
  }

  // رسالة شات متأكدين من توقيعها. Kick ممكن يعيد نفس الرسالة، فنتذكر آخر أرقامها
  message(m) {
    this.seen = this.seen || new Set();
    if (this.seen.has(m.id)) return;
    this.seen.add(m.id);
    if (this.seen.size > 500) this.seen.delete(this.seen.values().next().value);
    const out = JSON.stringify({ t: "m", u: m.u, n: m.n, x: m.x });
    for (const w of this.ctx.getWebSockets()) { try { w.send(out); } catch {} }
  }

  webSocketMessage() {}
  async webSocketClose(ws, code) { try { ws.close(code === 1005 ? 1000 : code); } catch {} await this.left(ws); }
  async webSocketError(ws) { await this.left(ws); }
  async left(ws) {
    if (!this.ctx.getWebSockets().some((w) => w !== ws && w.readyState === 1)) await this.ctx.storage.setAlarm(Date.now() + EMPTY_MS);
  }

  async alarm() {
    if (this.ctx.getWebSockets().some((w) => w.readyState === 1)) return;
    const id = await this.ctx.storage.get("uid");
    if (id && this.env.KICK_ID) {
      const subs = (await this.api("GET", "/events/subscriptions?broadcaster_user_id=" + id)) || [];
      const ids = subs.filter((s) => s.event === "chat.message.sent").map((s) => "id=" + encodeURIComponent(s.id));
      if (ids.length) await this.api("DELETE", "/events/subscriptions?" + ids.join("&"));
    }
    await this.ctx.storage.deleteAll();
  }
}

// ===== توقيع Kick: RSA PKCS1 v1.5 + SHA-256 على "<id>.<timestamp>.<body>" =====
let key = null, keyAt = 0;
async function kickKey(env, force) {
  if (key && !(force && Date.now() - keyAt > 60e3)) return key;
  const r = await fetch(api(env) + "/public-key");
  if (!r.ok) throw new Error("public-key " + r.status);
  const pem = (await r.json()).data.public_key.replace(/-----[^-]+-----|\s/g, "");
  key = await crypto.subtle.importKey("spki", bytes(pem), { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]);
  keyAt = Date.now();
  return key;
}
const bytes = (b64) => Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
async function signed(env, req, body) {
  const id = req.headers.get("Kick-Event-Message-Id"), ts = req.headers.get("Kick-Event-Message-Timestamp"), sig = req.headers.get("Kick-Event-Signature");
  if (!id || !ts || !sig || !(Math.abs(Date.now() - Date.parse(ts)) < SKEW_MS)) return false;
  let s; try { s = bytes(sig); } catch { return false; }
  const data = new TextEncoder().encode(id + "." + ts + "." + body);
  const ok = async (f) => crypto.subtle.verify("RSASSA-PKCS1-v1_5", await kickKey(env, f), s, data);
  return (await ok(false)) || (await ok(true)); // المفتاح ممكن يتغير عندهم
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.pathname === "/kick/health") return Response.json({ ok: true, ready: !!(env.KICK_ID && env.KICK_SECRET) });

    if (url.pathname === "/kick/hook") {
      if (req.method !== "POST") return new Response("post_only", { status: 405 });
      const body = await req.text();
      if (body.length > 64 * 1024 || !(await signed(env, req, body))) return new Response("bad_signature", { status: 403 });
      if (req.headers.get("Kick-Event-Type") !== "chat.message.sent") return new Response("ok");
      let m; try { m = JSON.parse(body); } catch { return new Response("bad_json", { status: 400 }); }
      const slug = String(m.broadcaster?.channel_slug || "").toLowerCase();
      if (SLUG.test(slug) && m.sender?.user_id) {
        await env.CHANNELS.getByName(slug).message({
          id: String(m.message_id), u: String(m.sender.user_id), n: String(m.sender.username || "").slice(0, 40),
          x: String(m.content || "").replace(/\[emote:\d+:[^\]]*\]/g, " ").trim().slice(0, 300),
        });
      }
      return new Response("ok");
    }

    if (url.pathname === "/kick/ws") {
      if (req.headers.get("Upgrade") !== "websocket") return new Response("expected_websocket", { status: 426 });
      const allowed = (env.ORIGINS || "").split(",").map((s) => s.trim()).filter(Boolean);
      if (!allowed.includes(req.headers.get("Origin") || "")) return new Response("forbidden", { status: 403 });
      const slug = (url.searchParams.get("c") || "").toLowerCase();
      if (!SLUG.test(slug)) return new Response("bad_channel", { status: 400 });
      url.searchParams.set("c", slug);
      return env.CHANNELS.getByName(slug).fetch(new Request(url, req));
    }
    return new Response("not_found", { status: 404 });
  },
};
