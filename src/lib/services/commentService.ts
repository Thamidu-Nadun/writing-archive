import * as commentRepo from "@/src/lib/repo/commentRepo";
import { CommentDto } from "@/src/types/dto/comment";

export function getComments() {
  const comments = commentRepo.getComments();
  return comments ?? [];
}

export function getCommentsByContentId(contentId: number) {
  const comments = commentRepo.getCommentsByContentId(contentId);
  return comments ?? [];
}

export function createComment(data: CommentDto) {
  const newComment = commentRepo.createComment(data);
  return newComment ?? null;
}

export function deleteComment(commentId: number) {
  const deletedComment = commentRepo.deleteComment(commentId);
  return deletedComment ?? null;
}
