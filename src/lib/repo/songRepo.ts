import { db } from "@/src/db";
import { content, song } from "@/src/db/schema";
import { eq, sql } from "drizzle-orm";
import { SongDto } from "@/src/types/dto/song";

export function getSongs(
  { orderBy }: { orderBy: "asc" | "desc" } = { orderBy: "desc" },
) {
  const songs = db.query.song.findMany({
    with: {
      content: {
        columns: {
          id: true,
          title: true,
          slug: true,
          description: true,
          createdAt: true,
        },
      },
    },
    orderBy: (song, { desc, asc }) => [
      orderBy === "desc" ? desc(song.contentId) : asc(song.contentId),
    ],
  });
  return songs ?? [];
}

export function getSongBySlug(slug: string) {
  const songData = db.query.song.findFirst({
    with: {
      content: true,
    },
    where: {
      content: {
        slug: slug,
      },
    },
  });
  return songData ?? null;
}

export function getSongById(id: number) {
  const songData = db.query.song.findFirst({
    with: {
      content: true,
    },
    where: {
      contentId: id,
    },
  });
  return songData ?? null;
}

export function createSong(data: SongDto) {
  try {
    const res = db.transaction((tx) => {
      const [newContent] = tx
        .insert(content)
        .values({
          title: data.title,
          slug: data.slug,
          content: data.content,
          description: data.description ?? null,
          isFeatured: data.isFeatured,
          createdAt: data.createdAt ? new Date(data.createdAt) : new Date(),
          notes: data.notes ?? null,
          visibility: data.visibility,
        })
        .returning()
        .all();

      const [newSong] = tx
        .insert(song)
        .values({
          contentId: newContent.id,
          albumCover: data.albumCover,
          audioUrl: data.audioUrl,
        })
        .returning()
        .all();

      return { newContent, newSong };
    });
    return res;
  } catch (error) {
    console.error("Error creating song:", error);
  }
}

export function updateSong(id: number, data: SongDto) {
  try {
    const res = db.transaction((tx) => {
      const updatedContent = tx
        .update(content)
        .set({
          title: data.title,
          slug: data.slug,
          content: data.content,
          description: data.description ?? null,
          isFeatured: data.isFeatured,
          createdAt: data.createdAt ? new Date(data.createdAt) : new Date(),
          notes: data.notes ?? null,
          visibility: data.visibility,
        })
        .where(eq(content.id, id))
        .returning()
        .all();

      const updatedSong = tx
        .update(song)
        .set({
          albumCover: data.albumCover,
          audioUrl: data.audioUrl,
        })
        .where(eq(song.contentId, id))
        .returning()
        .all();

      return { updatedContent, updatedSong };
    });
    return res;
  } catch (error) {
    console.error("Error updating song:", error);
  }
}

export function likeSong(id: number, liked: boolean = true) {
  try {
    const res = db
      .update(content)
      .set({
        likes: liked
          ? sql`${content.likes} + 1`
          : sql`CASE WHEN ${content.likes} > 0 THEN ${content.likes} - 1 ELSE 0 END`,
      })
      .where(eq(content.id, id))
      .returning()
      .get();
    return res;
  } catch (error) {
    console.error("Error updating song like:", error);
    return null;
  }
}

export function deleteSong(id: number) {
  try {
    const res = db.delete(song).where(eq(song.contentId, id)).returning().get();
    if (!res) {
      console.error(`No song found with contentId ${id} to delete.`);
      return null;
    }
    return res;
  } catch (error) {
    console.error("Error deleting song:", error);
  }
}
