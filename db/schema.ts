// tables de la base de données

import {
  boolean,
  integer,
  pgTable,
  text,
  timestamp,
} from "drizzle-orm/pg-core";

export const usersTable = pgTable("users", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  login: text().notNull().unique(),
  password: text().notNull(),
});

export const articlesTable = pgTable("articles", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(), // entier auto-incrémenté
  title: text().notNull(),
  content: text().notNull(),
  createdAt: timestamp().defaultNow().notNull(), // rempli automatiquement à la création
});

export const tasksTable = pgTable("tasks", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  title: text().notNull(),
  done: boolean().default(false).notNull(),
});
