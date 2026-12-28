import { integer, sqliteTable } from "drizzle-orm/sqlite-core";
import { content } from "./content";

export const poem = sqliteTable("poems", {
  contentId: integer("content_id")
    .primaryKey()
    .references(() => content.id, { onDelete: "cascade" }),
});
