import { db } from "@/src/db";
import { comment } from "@/src/db/schema";
import { CommentDto } from "@/src/types/dto/comment";
import { eq } from "drizzle-orm";

export function getComments() {
  const comments = db.query.comment.findMany({
    with: {
      content: true,
    },
  });
  return comments ?? [];
}

export async function getCommentsByContentId(contentId: number) {
  const comments = db.query.comment.findMany({
    where: {
      contentId: contentId,
    },
  });
  return comments ?? [];
}

export function createComment(data: CommentDto) {
  try {
    const existContent = db.query.content
      .findFirst({
        where: {
          id: data.contentId,
        },
      })
      .sync();

    if (!existContent) {
      throw new Error(`Content with ID ${data.contentId} does not exist.`);
    }

    const newComment = db
      .insert(comment)
      .values({
        contentId: existContent.id,
        username: data.username,
        message: data.message,
        createdAt: new Date(),
      })
      .returning()
      .get();

    return newComment;
  } catch (error) {
    console.error("Error creating comment:", error);
    throw error;
  }
}

export function deleteComment(commentId: number) {
  try {
    const deletedComment = db
      .delete(comment)
      .where(eq(comment.commentId, commentId))
      .returning()
      .get();

    return deletedComment;
  } catch (error) {
    console.error("Error deleting comment:", error);
    throw error;
  }
}
