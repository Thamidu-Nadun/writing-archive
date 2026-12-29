"use server";
import { likePoem } from "@/src/lib/services/poemService";
import { createComment } from "@/src/lib/services/commentService";

export async function likeContent(contentId: number, liked: boolean = true) {
  try {
    const likedContent = likePoem(contentId, liked);
    return likedContent ?? null;
  } catch (error) {
    console.error("Error liking content:", error);
    return null;
  }
}

export async function commentContent(
  contentId: number,
  username: string,
  comment: string,
) {
  try {
    const newComment = createComment({
      contentId,
      username,
      message: comment,
    });
    return newComment ?? null;
  } catch (error) {
    console.error("Error commenting on content:", error);
    return null;
  }
}
