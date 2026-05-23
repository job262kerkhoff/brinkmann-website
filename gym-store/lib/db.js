import Database from 'better-sqlite3';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DB_PATH = join(__dirname, '..', 'store.db');

let _db;

export function getDb() {
  if (!_db) {
    _db = new Database(DB_PATH);
    _db.pragma('journal_mode = WAL');
    _db.pragma('foreign_keys = ON');
    initSchema(_db);
  }
  return _db;
}

function initSchema(db) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS design_concepts (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      phrase      TEXT    NOT NULL,
      angle       TEXT    NOT NULL,
      confidence  INTEGER NOT NULL,
      reasoning   TEXT    NOT NULL,
      status      TEXT    NOT NULL DEFAULT 'pending'
                          CHECK(status IN ('pending','approved','rejected')),
      created_at  TEXT    NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS design_briefs (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      concept_id  INTEGER NOT NULL REFERENCES design_concepts(id),
      brief_json  TEXT    NOT NULL,
      status      TEXT    NOT NULL DEFAULT 'pending'
                          CHECK(status IN ('pending','approved','rejected')),
      created_at  TEXT    NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS products (
      id              INTEGER PRIMARY KEY AUTOINCREMENT,
      concept_id      INTEGER REFERENCES design_concepts(id),
      brief_id        INTEGER REFERENCES design_briefs(id),
      printify_id     TEXT,
      shopify_id      TEXT,
      title           TEXT,
      description     TEXT,
      tags            TEXT,
      price_tee       REAL,
      price_hoodie    REAL,
      printify_cost   REAL,
      margin_pct      REAL,
      status          TEXT    NOT NULL DEFAULT 'draft'
                              CHECK(status IN ('draft','live','paused','killed')),
      created_at      TEXT    NOT NULL DEFAULT (datetime('now'))
    );
  `);
}
