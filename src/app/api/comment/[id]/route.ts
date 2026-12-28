import {
  getCommentsByContentId,
  createComment,
  deleteComment,
} from "@/src/lib/services/commentService";
import { errorResponse, successResponse } from "@/src/lib/apiResponse";
import { CommentDto } from "@/src/types/dto/comment";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const contentId = parseInt(id, 10);

  if (isNaN(contentId)) {
    return errorResponse({
      endpoint: request.url,
      message: `Invalid content ID provided: '${id}'.`,
      status: 400,
    });
  }

  try {
    const comments = await getCommentsByContentId(contentId);

    if (!comments) {
      return errorResponse({
        endpoint: request.url,
        message: `Failed to retrieve comments for content ID ${contentId}`,
        status: 500,
        errors: "Comments retrieval returned null",
      });
    }

    return successResponse({
      endpoint: request.url,
      message: `Comments for content ID ${contentId} retrieved successfully`,
      status: 200,
      data: comments,
    });
  } catch (error) {
    console.error(
      `Error retrieving comments for content ID ${contentId}:`,
      error,
    );
    return errorResponse({
      endpoint: request.url,
      message: `Failed to retrieve comments for content ID ${contentId}`,
      status: 500,
      errors: error instanceof Error ? error.message : String(error),
    });
  }
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const contentId = parseInt(id, 10);

  if (isNaN(contentId)) {
    return errorResponse({
      endpoint: request.url,
      message: `Invalid content ID provided: '${id}'.`,
      status: 400,
    });
  }

  const data: CommentDto = await request.json();

  try {
    const newComment = createComment(data);
    if (!newComment) {
      return errorResponse({
        endpoint: request.url,
        message: `Failed to create comment for content ID ${contentId}`,
        status: 500,
        errors: "Comment creation returned null",
      });
    }

    return successResponse({
      endpoint: request.url,
      message: `Comment for content ID ${contentId} created successfully`,
      status: 201,
      data: newComment,
    });
  } catch (error) {
    console.error(`Error creating comment for content ID ${contentId}:`, error);
    return errorResponse({
      endpoint: request.url,
      message: `Failed to create comment for content ID ${contentId}`,
      status: 500,
      errors: error instanceof Error ? error.message : String(error),
    });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const commentId = parseInt(id, 10);

  if (isNaN(commentId)) {
    return errorResponse({
      endpoint: request.url,
      message: `Invalid comment ID provided: '${id}'.`,
      status: 400,
    });
  }

  try {
    const deletedComment = deleteComment(commentId);
    if (!deletedComment) {
      return errorResponse({
        endpoint: request.url,
        message: `Failed to delete comment with ID ${commentId}`,
        status: 500,
        errors: "Comment deletion returned null",
      });
    }

    return successResponse({
      endpoint: request.url,
      message: `Comment with ID ${commentId} deleted successfully`,
      status: 200,
      data: deletedComment,
    });
  } catch (error) {
    console.error(`Error deleting comment with ID ${commentId}:`, error);
    return errorResponse({
      endpoint: request.url,
      message: `Failed to delete comment with ID ${commentId}`,
      status: 500,
      errors: error instanceof Error ? error.message : String(error),
    });
  }
}
