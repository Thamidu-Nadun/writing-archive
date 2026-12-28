import Database from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { relations } from "./relations";

const dbUrl = process.env.DATABASE_URL || "db.sqlite";
const client = new Database(dbUrl);

client.pragma("journal_mode = WAL"); // Enable Write-Ahead Logging for better concurrency
client.pragma("foreign_keys = ON"); // Enable foreign key constraints

export const db = drizzle({
  client,
  relations,
  logger: true,
});
