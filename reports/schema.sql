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
