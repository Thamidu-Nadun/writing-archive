import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";
import { content } from "./content";

export const comment = sqliteTable("comments", {
  commentId: integer("comment_id").primaryKey({ autoIncrement: true }),
  username: text("username").notNull(),
  message: text("message").notNull(),
  createdAt: integer("created_at", {
    mode: "timestamp",
  }).notNull(),

  contentId: integer("content_id")
    .notNull()
    .references(() => content.id, { onDelete: "cascade" }),
});
