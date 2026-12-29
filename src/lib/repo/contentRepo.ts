import { db } from "@/src/db";
import { content } from "@/src/db/schema";
import { eq, sql } from "drizzle-orm";
import { ContentDto } from "@/src/types/dto/core";

export function likeContent(id: number, liked: boolean = true) {
  try {
    const updatedContent = db
      .update(content)
      .set({
        likes: sql`${content.likes} + ${liked ? 1 : -1}`,
      })
      .where(eq(content.id, id))
      .returning()
      .get();
    return updatedContent;
  } catch (error) {
    console.error("Error updating content like:", error);
    return null;
  }
}
