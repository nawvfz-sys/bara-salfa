CREATE TABLE IF NOT EXISTS reports (
  id INTEGER PRIMARY KEY,
  game TEXT NOT NULL, qid TEXT, question TEXT NOT NULL, answer TEXT, cat TEXT,
  points INTEGER NOT NULL, dir TEXT NOT NULL, device TEXT NOT NULL, mode TEXT, at TEXT NOT NULL,
  UNIQUE (game, question, device)
);
CREATE TABLE IF NOT EXISTS player_reports (
  id INTEGER PRIMARY KEY,
  game TEXT NOT NULL, room TEXT NOT NULL, target TEXT NOT NULL, name TEXT, reason TEXT NOT NULL,
  msgs TEXT, device TEXT NOT NULL, at TEXT NOT NULL,
  UNIQUE (room, target, device)
);
-- عدّاد 1v1: سطر لكل بلاغ من كل جهاز، والعد يصير على الرقم (id) مو على عدد السطور
CREATE TABLE IF NOT EXISTS duel_log (
  id TEXT NOT NULL, ev TEXT NOT NULL, device TEXT NOT NULL, side TEXT,
  mid TEXT, game TEXT, games INTEGER, at TEXT NOT NULL,
  os TEXT, why TEXT, -- نوع الجوال، وسبب gone: close سكّر الصفحة | away طلع من المتصفح | net انقطع نته
  PRIMARY KEY (id, ev, device)
) WITHOUT ROWID;
-- لوقت الانتظار المتوقع: آخر الغرف بدون ما نقرأ الجدول كله
CREATE INDEX IF NOT EXISTS duel_log_ev_at ON duel_log (ev, at);
