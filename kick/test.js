// اختبار سيرفر شات Kick مع Kick وهمي.  التشغيل:  npm i --no-save wrangler ws && node kick/test.js
const http = require("http"), crypto = require("crypto"), path = require("path"), { spawn } = require("child_process"), WebSocket = require("ws");
const { publicKey, privateKey } = crypto.generateKeyPairSync("rsa", { modulusLength: 2048 });
const other = crypto.generateKeyPairSync("rsa", { modulusLength: 2048 }).privateKey;
let subs = [], posts = 0, fails = 0;
const ok = (c, m) => { console.log((c ? "✓ " : "✗ ") + m); if (!c) fails++; };
http.createServer((q, r) => {
  let b = ""; q.on("data", (d) => (b += d)); q.on("end", () => {
    const u = new URL(q.url, "http://x"), out = (o, s = 200) => { r.writeHead(s, { "content-type": "application/json" }); r.end(o ? JSON.stringify(o) : ""); };
    if (u.pathname === "/oauth/token") return out(new URLSearchParams(b).get("client_secret") === "sec" ? { access_token: "T", expires_in: 3600 } : {}, new URLSearchParams(b).get("client_secret") === "sec" ? 200 : 401);
    if (u.pathname === "/public-key") return out({ data: { public_key: publicKey.export({ type: "spki", format: "pem" }) } });
    if (q.headers.authorization !== "Bearer T") return out({}, 401);
    if (u.pathname === "/channels") return out({ data: u.searchParams.get("slug") === "nawaf" ? [{ broadcaster_user_id: 77, slug: "nawaf" }] : [] });
    if (u.pathname === "/events/subscriptions") {
      if (q.method === "GET") return out({ data: subs });
      if (q.method === "POST") { posts++; const j = JSON.parse(b); subs.push({ id: "S1", event: j.events[0].name, broadcaster_user_id: j.broadcaster_user_id }); return out({ data: [{ name: j.events[0].name, version: 1, subscription_id: "S1" }] }); }
      subs = subs.filter((s) => !u.searchParams.getAll("id").includes(s.id)); return out(null, 204);
    }
    out({}, 404);
  });
}).listen(9777);
const B = "http://127.0.0.1:9778", wait = (ms) => new Promise((r) => setTimeout(r, ms));
const open = (c, origin = "http://localhost:8765") => new Promise((res) => { const w = new WebSocket(B.replace("http", "ws") + "/kick/ws?c=" + c, { origin }); w.got = []; w.on("message", (d) => { w.got.push(JSON.parse(d)); res(w); }); w.on("error", () => res(null)); });
const hook = (o, k = privateKey, ts = new Date().toISOString()) => { const body = JSON.stringify(o), id = "E" + Math.random(); return fetch(B + "/kick/hook", { method: "POST", body, headers: { "Kick-Event-Message-Id": id, "Kick-Event-Message-Timestamp": ts, "Kick-Event-Type": "chat.message.sent", "Kick-Event-Signature": crypto.sign("sha256", Buffer.from(`${id}.${ts}.${body}`), k).toString("base64") } }).then((r) => r.status); };
const msg = (id, x) => ({ message_id: id, broadcaster: { channel_slug: "Nawaf" }, sender: { user_id: 5, username: "Turki" }, content: x });
(async () => {
  const cfg = path.join(__dirname, "wrangler.jsonc"), vars = ["KICK_ID:id", "KICK_SECRET:sec", "ORIGINS:http://localhost:8765", "KICK_API:http://127.0.0.1:9777", "KICK_AUTH:http://127.0.0.1:9777"];
  const wr = spawn(process.execPath, [path.join(path.dirname(require.resolve("wrangler/package.json")), "bin/wrangler.js"), "dev", "-c", cfg, "--port", "9778", "--persist-to", "/tmp/kick-state-" + Date.now(), ...vars.flatMap((v) => ["--var", v])], { stdio: "pipe", detached: true, env: { ...process.env, CI: "1", WRANGLER_SEND_METRICS: "false" } });
  let log = ""; wr.stdout.on("data", (d) => (log += d)); wr.stderr.on("data", (d) => (log += d));
  const end = () => { try { process.kill(-wr.pid); } catch {} process.exit(fails ? 1 : 0); };
  for (let i = 0; i < 60; i++) { try { if ((await fetch(B + "/kick/health")).ok) break; } catch {} await wait(500); if (i === 59) { console.log(log); fails++; end(); } }
  const [a, b] = await Promise.all([open("nawaf"), open("NAWAF")]);
  ok(a && b && a.got[0].t === "on" && b.got[0].t === "on", "صفحتين دخلوا نفس القناة"); ok(posts === 1, "اشتراك واحد بس عند Kick");
  ok((await open("ghost"))?.got[0].e === "no_channel", "قناة ما هي موجودة"); ok((await open("nawaf", "https://evil.example")) === null, "موقع غريب مرفوض");
  ok((await hook(msg("m1", "أتحدى [emote:37226:KEKW] تركي"))) === 200, "رسالة موقعة انقبلت"); await hook(msg("m1", "تكرار")); await wait(300);
  const ms = a.got.filter((x) => x.t === "m"); ok(ms.length === 1 && ms[0].x.replace(/\s+/g, " ") === "أتحدى تركي" && ms[0].n === "Turki", "وصلت مرة وحدة وبدون إيموت"); ok(b.got.some((x) => x.t === "m"), "وصلت للصفحة الثانية");
  ok((await hook(msg("m2", "x"), other)) === 403, "توقيع غلط مرفوض"); ok((await hook(msg("m3", "x"), privateKey, new Date(Date.now() - 36e5).toISOString())) === 403, "رسالة قديمة مرفوضة");
  end();
})();
