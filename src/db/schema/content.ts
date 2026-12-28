import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const content = sqliteTable("content", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  title: text("title").notNull(),
  slug: text("slug").notNull(),
  description: text("description"),
  content: text("content").notNull(),
  notes: text("notes"),
  createdAt: integer("created_at", {
    mode: "timestamp",
  }).notNull(),
  likes: integer("likes").default(0),
  views: integer("views").default(0),
  visibility: text("visibility", {
    enum: ["public", "private", "unlisted"],
  })
    .default("public")
    .notNull(),
  isFeatured: integer("is_featured", {
    mode: "boolean",
  })
    .default(false)
    .notNull(),
});
