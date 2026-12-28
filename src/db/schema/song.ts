import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";
import { content } from "./content";

export const song = sqliteTable("songs", {
  contentId: integer("content_id")
    .primaryKey()
    .references(() => content.id, { onDelete: "cascade" }),
  albumCover: text("album_cover").notNull(),
  audioUrl: text("audio_url").notNull(),
});
