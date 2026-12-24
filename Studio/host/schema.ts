import {
  sqliteTable,
  text,
  integer,
  primaryKey,
  index,
  uniqueIndex,
} from 'drizzle-orm/sqlite-core';
export const releases = sqliteTable('releases', {
  id: text().primaryKey(),
  owner: text().notNull(),
  title: text().notNull(),
  revision: text().notNull(),
  mode: text().notNull(),
  created: integer().notNull(),
  opens: integer().notNull(),
  closes: integer().notNull(),
  repeat: integer().notNull(),
  active: integer().notNull(),
  payload: text().notNull(),
});
export const responses = sqliteTable(
  'responses',
  {
    release: text()
      .notNull()
      .references(() => releases.id),
    sid: text().notNull(),
    expires: integer(),
    until_ms: integer(),
    receipt: text(),
    received: integer().notNull(),
    payload: text().notNull(),
  },
  (t) => [
    index('response_expiry').on(t.expires),
    uniqueIndex('response_receipt').on(t.release, t.receipt),
    primaryKey({ columns: [t.release, t.sid] }),
  ],
);
