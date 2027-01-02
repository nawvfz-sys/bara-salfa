-- قاعدة لحالها (estraha-board). ما فيها إيميل ولا اسم حقيقي: رقم حساب Google بس، واليوزر اللي اختاره اللاعب
CREATE TABLE IF NOT EXISTS accounts (
  id TEXT PRIMARY KEY, sub TEXT NOT NULL UNIQUE, name TEXT NOT NULL, at INTEGER NOT NULL,
  u TEXT, -- اليوزر بعد التوحيد (userKey)، ما يتكرر. فاضي = لسا ما اختاره
  -- ملخص من جدول results، ينعاد حسابه بعد كل مباراة
  pts INTEGER NOT NULL DEFAULT 0, w INTEGER NOT NULL DEFAULT 0, d INTEGER NOT NULL DEFAULT 0, l INTEGER NOT NULL DEFAULT 0,
  streak INTEGER NOT NULL DEFAULT 0, best INTEGER NOT NULL DEFAULT 0, last INTEGER NOT NULL DEFAULT 0
) WITHOUT ROWID;
CREATE INDEX IF NOT EXISTS accounts_rank ON accounts (pts DESC, w DESC, last);
CREATE UNIQUE INDEX IF NOT EXISTS accounts_u ON accounts (u);
CREATE TABLE IF NOT EXISTS sessions (token TEXT PRIMARY KEY, acc TEXT NOT NULL, at INTEGER NOT NULL) WITHOUT ROWID;
CREATE INDEX IF NOT EXISTS sessions_acc ON sessions (acc);
-- سطر لكل تحدي. h القائد وg الخصم. who = a:<حساب> أو g:<رقم الجهاز>، وr = النتيجة اللي بلّغ عنها جواله
CREATE TABLE IF NOT EXISTS matches (
  id TEXT PRIMARY KEY,
  h_who TEXT, h_pid TEXT, h_opp TEXT, h_key TEXT, h_at INTEGER, h_r TEXT, h_end INTEGER,
  g_who TEXT, g_pid TEXT, g_opp TEXT, g_key TEXT, g_at INTEGER, g_r TEXT, g_end INTEGER,
  st TEXT, why TEXT, at INTEGER -- st: ok انحسبت | no ما انحسبت، وwhy السبب
) WITHOUT ROWID;
CREATE INDEX IF NOT EXISTS matches_open ON matches (id) WHERE st IS NULL;
-- نتيجة كل حساب في كل مباراة محسوبة. منها ينحسب أي ترتيب ثاني بعدين (موسم، رتب) بدون ما يضيع شي
CREATE TABLE IF NOT EXISTS results (
  acc TEXT NOT NULL, mid TEXT NOT NULL, opp TEXT NOT NULL, res TEXT NOT NULL, pts INTEGER NOT NULL,
  mine INTEGER, his INTEGER, at INTEGER NOT NULL,
  streak INTEGER, broke INTEGER, r0 INTEGER, r1 INTEGER, -- الستريك بعدها، والستريك اللي انكسر، والترتيب قبل وبعد
  PRIMARY KEY (acc, mid)
) WITHOUT ROWID;
CREATE INDEX IF NOT EXISTS results_at ON results (at);
CREATE TABLE IF NOT EXISTS achievements (acc TEXT NOT NULL, k TEXT NOT NULL, mid TEXT NOT NULL, at INTEGER NOT NULL, PRIMARY KEY (acc, k)) WITHOUT ROWID;
-- الدوريات اللي خلصت، وترتيب كل واحد فيها. المفتوح = أكبر رقم + 1. accounts فيه نقاط الدوري المفتوح بس
CREATE TABLE IF NOT EXISTS leagues (n INTEGER PRIMARY KEY, end_at INTEGER NOT NULL, closed INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS standings (
  n INTEGER NOT NULL, rank INTEGER NOT NULL, acc TEXT NOT NULL, pts INTEGER NOT NULL, w INTEGER NOT NULL, d INTEGER NOT NULL, l INTEGER NOT NULL,
  PRIMARY KEY (n, acc)
) WITHOUT ROWID;
CREATE INDEX IF NOT EXISTS standings_rank ON standings (n, rank);
CREATE INDEX IF NOT EXISTS standings_acc ON standings (acc);
-- الأسئلة اللي مرت على المسجّل في كل لعبة. d = نفس قائمة اللعبة في المتصفح، وv رقم النسخة
CREATE TABLE IF NOT EXISTS seen (acc TEXT NOT NULL, k TEXT NOT NULL, v INTEGER NOT NULL, d TEXT NOT NULL, PRIMARY KEY (acc, k));
