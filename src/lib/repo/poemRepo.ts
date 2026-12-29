import "server-only";

import { poem, content } from "@/src/db/schema";
import { db } from "@/src/db";
import { eq } from "drizzle-orm";
import { PoemDto } from "@/src/types/dto/poem";

export function getPoems(orderBy: "asc" | "desc" = "desc") {
  const poems = db.query.poem.findMany({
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
    orderBy: (poem, { desc, asc }) => [
      orderBy === "desc" ? desc(poem.contentId) : asc(poem.contentId),
    ],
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
  } catch (error) {
    console.error("Error creating poem:", error);
    return null;
  }
}

export function updatePoem(id: number, data: PoemDto) {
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
        .get();

      return updatedContent;
    });
    return res;
  } catch (error) {
    console.error("Error updating poem:", error);
    return null;
  }
}

export function deletePoem(id: number) {
  try {
    const res = db.delete(content).where(eq(content.id, id)).returning().get();
    if (!res) {
      console.error(`Poem with id ${id} not found for deletion.`);
      return null;
    }

    return res;
  } catch (error) {
    console.error("Error deleting poem:", error);
    return null;
  }
}
