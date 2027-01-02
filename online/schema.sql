-- في نفس قاعدة estraha-stats
CREATE TABLE IF NOT EXISTS seen (id TEXT PRIMARY KEY, at INTEGER NOT NULL) WITHOUT ROWID;
CREATE TABLE IF NOT EXISTS online (at TEXT PRIMARY KEY, n INTEGER NOT NULL) WITHOUT ROWID;
-- 2 يناير 2027: عدد الجوالات. phone = 1 جوال، 0 غيره. phones فاضي قبل هذا اليوم
ALTER TABLE seen ADD COLUMN phone INTEGER;
ALTER TABLE online ADD COLUMN phones INTEGER;
