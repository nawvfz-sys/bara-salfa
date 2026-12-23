/* سيرفر الغرف على Cloudflare (Workers + Durable Objects).
   كل غرفة لعبة = Durable Object واحد، واللاعبين يتصلون فيه بـ WebSocket.
   يشتغل بنفس فكرة MQTT اللي تستخدمها الألعاب: اشتراك بمواضيع، نشر، ورسائل محفوظة (retain).

   GET /room/<اسم الغرفة>   (WebSocket)  مثال: /room/barasalfa%2Fv2%2F12345
     العميل يرسل:  {"t":"sub","f":["ns/code/+", ...]}
                   {"t":"pub","topic":"ns/code/state","p":"...","r":true}
                   {"t":"ping"}  يرد عليه Cloudflare بـ {"t":"pong"} بدون ما يصحّي الغرفة
     السيرفر يرسل: {"topic":"ns/code/state","p":"..."}
   GET /health  للتأكد إن السيرفر شغال

   حدود ضد الإغراق (أعلى بكثير من أي لعب عادي):
     - كل اتصال: ٣٠٠ رسالة دفعة وحدة، وبعدها ١٠٠ بالثانية. الزايد ينرمى.
     - كتابة الرسائل المحفوظة على التخزين: ٢٠٠ دفعة وحدة لكل غرفة، وبعدها ١٠ بالثانية.
       لو تعدّت، الرسالة توصل للكل عادي وتنحفظ بالذاكرة، والكتابة تتأجل لين يصير فيه رصيد.
     - اتصال يرمي أكثر من ٢٠٠٠ رسالة بالدقيقة ينقفل.

   إعداد اختياري: ORIGINS (Text) روابط الموقع المسموحة مفصولة بفاصلة */
import { DurableObject } from "cloudflare:workers";

const MAX_MSG = 256 * 1024;     // أكبر رسالة
const MAX_CONN = 64;            // أكبر عدد اتصالات بالغرفة
const EMPTY_MS = 5 * 60e3;      // الغرفة تنمسح بعد ٥ دقايق من آخر واحد طلع منها
const ROOM_RE = /^[a-z0-9]{2,20}\/v\d+\/[A-Za-z0-9_-]{1,40}$/;
const MSG_BURST = 300, MSG_RATE = 100;     // رسائل كل اتصال
const WRITE_BURST = 200, WRITE_RATE = 10;  // كتابات التخزين لكل غرفة
const KICK_DROPS = 2000;                   // رسائل مرمية بالدقيقة قبل ما ينقفل الاتصال

function match(filter, topic) {
  const f = filter.split("/"), t = topic.split("/");
  for (let i = 0; i < f.length; i++) {
    if (f[i] === "#") return true;
    if (i >= t.length) return false;
    if (f[i] !== "+" && f[i] !== t[i]) return false;
  }
  return f.length === t.length;
}

// دلو رموز بسيط: يتعبى بمعدل ثابت لين السعة، وكل رسالة تاخذ رمز
function bucket(cap) { return { n: cap, at: Date.now() }; }
function take(b, cap, rate, now) {
  b.n = Math.min(cap, b.n + ((now - b.at) / 1000) * rate); b.at = now;
  if (b.n < 1) return false;
  b.n -= 1; return true;
}

export class Room extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.ensureTable();
    this.kept = new Map();
    for (const row of ctx.storage.sql.exec("SELECT topic, p FROM kept2")) this.kept.set(row.topic, row.p);
    this.pending = new Set();   // مواضيع تغيرت وما انكتبت على التخزين لسا
    this.wb = bucket(WRITE_BURST);
    this.lim = new WeakMap();   // حدود كل اتصال (تبدأ من جديد لو الغرفة نامت)
    // Cloudflare يرد على ping بنفسه بدون ما يصحّي الغرفة، فما ينحسب وقت
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('{"t":"ping"}', '{"t":"pong"}'));
  }

  ensureTable() {
    this.ctx.storage.sql.exec("CREATE TABLE IF NOT EXISTS kept2 (topic TEXT PRIMARY KEY, p TEXT) WITHOUT ROWID");
    this.wiped = false;
  }

  async fetch(req) {
    const room = new URL(req.url).searchParams.get("room");
    if (this.ctx.getWebSockets().length >= MAX_CONN) return new Response("room_full", { status: 429 });
    const [client, server] = Object.values(new WebSocketPair());
    this.ctx.acceptWebSocket(server);
    server.serializeAttachment({ room, f: [] });
    // لو أحد فتح الغرفة وما سكر الاتصال صح، المنبه يتأكد بعد ٥ دقايق
    await this.scheduleCleanup();
    return new Response(null, { status: 101, webSocket: client });
  }

  // يرجع false لو الاتصال تعدّى حده (والرسالة تنرمى)
  allow(ws, now) {
    let l = this.lim.get(ws);
    if (!l) { l = { b: bucket(MSG_BURST), drops: 0, since: now }; this.lim.set(ws, l); }
    if (take(l.b, MSG_BURST, MSG_RATE, now)) return true;
    if (now - l.since > 60e3) { l.drops = 0; l.since = now; }
    if (++l.drops > KICK_DROPS) { try { ws.close(1008, "rate_limited"); } catch {} }
    return false;
  }

  // نكتب الموضوع على التخزين لو فيه رصيد، وإلا نأجله
  persist(topic, now, force) {
    if (topic) this.pending.add(topic);
    for (const t of this.pending) {
      if (!force && !take(this.wb, WRITE_BURST, WRITE_RATE, now)) return;
      this.pending.delete(t);
      if (this.wiped) this.ensureTable();
      if (this.kept.has(t)) this.ctx.storage.sql.exec("INSERT OR REPLACE INTO kept2 (topic, p) VALUES (?, ?)", t, this.kept.get(t));
      else this.ctx.storage.sql.exec("DELETE FROM kept2 WHERE topic = ?", t);
    }
  }

  async webSocketMessage(ws, raw) {
    const now = Date.now();
    if (!this.allow(ws, now)) return;
    if (typeof raw !== "string" || raw.length > MAX_MSG) return;
    let m; try { m = JSON.parse(raw); } catch { return; }
    const a = ws.deserializeAttachment() || { f: [] };
    const inRoom = (s) => typeof s === "string" && s.startsWith(a.room + "/") && s.length < 200;

    if (m.t === "sub" && Array.isArray(m.f)) {
      const add = m.f.filter(inRoom).slice(0, 8);
      a.f = [...new Set([...a.f, ...add])].slice(0, 8);
      ws.serializeAttachment(a);
      // نرسل الرسائل المحفوظة اللي تطابق الاشتراك الجديد
      for (const [topic, p] of this.kept) {
        if (add.some((f) => match(f, topic))) ws.send(JSON.stringify({ topic, p }));
      }
    } else if (m.t === "pub" && inRoom(m.topic) && !/[+#]/.test(m.topic)) {
      const p = typeof m.p === "string" ? m.p : "";
      // نكتب على التخزين بس لو المحفوظ تغيّر
      if (m.r && (this.kept.get(m.topic) ?? "") !== p) {
        if (p === "") this.kept.delete(m.topic); else this.kept.set(m.topic, p);
        this.persist(m.topic, now);
      } else if (this.pending.size) this.persist(null, now);
      const out = JSON.stringify({ topic: m.topic, p });
      for (const w of this.ctx.getWebSockets()) {
        const wa = w.deserializeAttachment();
        if (wa && wa.f.some((f) => match(f, m.topic))) { try { w.send(out); } catch {} }
      }
    }
  }

  async webSocketClose(ws, code) {
    try { ws.close(code === 1005 ? 1000 : code); } catch {}
    await this.onLeave(ws);
  }
  async webSocketError(ws) { await this.onLeave(ws); }

  // لما يطلع آخر واحد نحط منبه بعد ٥ دقايق يمسح الغرفة
  async onLeave(ws) {
    if (this.pending.size) this.persist(null, Date.now(), true);
    const left = this.ctx.getWebSockets().filter((w) => w !== ws && w.readyState === 1).length;
    if (!left) await this.scheduleCleanup();
  }

  async scheduleCleanup() {
    const at = await this.ctx.storage.getAlarm();
    const want = Date.now() + EMPTY_MS;
    // نأجّل المنبه بس لو بيرن قبل الوقت المطلوب، عشان ما نكتب على التخزين كل مرة
    if (!at || at < want - 60e3) await this.ctx.storage.setAlarm(want);
  }

  async alarm() {
    // فيها ناس؟ نخليها. لما يطلع آخر واحد ينحط منبه جديد
    if (this.ctx.getWebSockets().some((w) => w.readyState === 1)) return;
    this.kept.clear(); this.pending.clear();
    await this.ctx.storage.deleteAll();
    // الجدول انمسح، فلو رجع أحد قبل ما تنشال الغرفة من الذاكرة نسويه من جديد
    this.wiped = true;
  }
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.pathname === "/health") return new Response("ok");
    const mm = url.pathname.match(/^\/room\/(.+)$/);
    if (!mm) return new Response("not_found", { status: 404 });
    if (req.headers.get("Upgrade") !== "websocket") return new Response("expected_websocket", { status: 426 });
    const room = decodeURIComponent(mm[1]);
    if (!ROOM_RE.test(room)) return new Response("bad_room", { status: 400 });
    const origin = req.headers.get("Origin") || "";
    const allowed = (env.ORIGINS || "").split(",").map((s) => s.trim()).filter(Boolean);
    if (allowed.length && origin && !allowed.includes(origin)) return new Response("forbidden", { status: 403 });
    const u = new URL(req.url); u.searchParams.set("room", room);
    try {
      return await env.ROOMS.getByName(room).fetch(new Request(u, req));
    } catch (e) {
      return new Response("rooms_unavailable: " + String(e && e.message || e).slice(0, 200), { status: 503 });
    }
  },
};
