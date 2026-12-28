import { content } from "./../db/schema/content";
import { poem } from "@/src/db/schema";
import { db } from "@/src/db";
import { eq } from "drizzle-orm";
import { PoemDto } from "../types/dto/poem";

export function getPoems() {
  const poems = db.query.poem.findMany({
    with: {
      content: true,
    },
  });
  return poems ?? [];
}

export function getPoemBySlug(slug: string) {
  const poemData = db.query.poem.findFirst({
    with: {
      content: true,
    },
    where: {
      content: {
        slug: slug,
      },
    },
  });

  return poemData ?? null;
}

export function getPoemById(id: number) {
  const poemData = db.query.poem.findFirst({
    with: {
      content: true,
    },
    where: {
      contentId: id,
    },
  });

  return poemData ?? null;
}

export function createPoem(data: PoemDto) {
  const res = db.transaction((tx) => {
    const [newContent] = tx
      .insert(content)
      .values({
        title: data.title,
        slug: data.slug,
        content: data.content,
        isFeatured: data.isFeatured,
        createdAt: data.createdAt ? new Date(data.createdAt) : new Date(),
        notes: data.notes ?? null,
        visibility: data.visibility,
      })
      .returning()
      .all();

    const [newPoem] = tx
      .insert(poem)
      .values({
        contentId: newContent.id,
      })
      .returning()
      .all();

    return { ...newContent, poem: newPoem };
  });
  return res;
}
