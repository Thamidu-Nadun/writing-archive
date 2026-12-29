import { db } from "@/src/db";
import { content, writing } from "@/src/db/schema";
import { WritingDto } from "@/src/types/dto/writing";
import { eq, sql } from "drizzle-orm";

export function getWritings(
  { orderBy }: { orderBy: "asc" | "desc" } = { orderBy: "desc" },
) {
  try {
    const writings = db.query.writing.findMany({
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
      orderBy: (writing, { desc, asc }) => [
        orderBy === "desc" ? desc(writing.contentId) : asc(writing.contentId),
      ],
    });
    return writings;
  } catch (error) {
    console.error("Error fetching writings:", error);
    return [];
  }
}

export function getWritingBySlug(slug: string) {
  try {
    const writingData = db.query.writing.findFirst({
      with: {
        content: true,
      },
      where: {
        content: {
          slug: slug,
        },
      },
    });
    return writingData ?? null;
  } catch (error) {
    console.error("Error fetching writing by slug:", error);
    return null;
  }
}

export function getWritingById(id: number) {
  try {
    const writingData = db.query.writing.findFirst({
      with: {
        content: true,
      },
      where: {
        contentId: id,
      },
    });
    return writingData ?? null;
  } catch (error) {
    console.error("Error fetching writing by ID:", error);
    return null;
  }
}

export function createWriting(data: WritingDto) {
  try {
    return db.transaction((tx) => {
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

      const [newWriting] = tx
        .insert(writing)
        .values({ contentId: newContent.id })
        .returning()
        .all();

      return { ...newContent, writing: newWriting };
    });
  } catch (error) {
    console.error("Error creating writing:", error);
    return null;
  }
}

export function updateWriting(id: number, data: Partial<WritingDto>) {
  try {
    const updatedWriting = db.transaction((tx) => {
      const [updatedContent] = tx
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

      const [updatedWriting] = tx
        .update(writing)
        .set({})
        .where(eq(writing.contentId, id))
        .returning()
        .all();

      return { ...updatedContent, writing: updatedWriting };
    });
  } catch (error) {
    console.error("Error updating writing:", error);
    return null;
  }
}

export function likeWriting(id: number, liked: boolean = true) {
  try {
    const updatedWriting = db
      .update(content)
      .set({
        likes: liked
          ? sql`${content.likes} + 1`
          : sql`CASE WHEN ${content.likes} > 0 THEN ${content.likes} - 1 ELSE 0 END`,
      })
      .where(eq(content.id, id))
      .returning()
      .get();
    return updatedWriting;
  } catch (error) {
    console.error("Error updating writing like:", error);
    return null;
  }
}

export function deleteWriting(id: number) {
  try {
    const deletedWriting = db
      .delete(content)
      .where(eq(content.id, id))
      .returning()
      .all();
    return deletedWriting;
  } catch (error) {
    console.error("Error deleting writing:", error);
    return null;
  }
}
