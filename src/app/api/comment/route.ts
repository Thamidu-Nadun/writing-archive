import { getComments } from "@/src/lib/services/commentService";
import { errorResponse, successResponse } from "@/src/lib/apiResponse";
import { CommentDto } from "@/src/types/dto/comment";

export async function GET() {
  try {
    const comments = await getComments();

    if (!comments) {
      return errorResponse({
        endpoint: "/api/comment",
        message: "Failed to retrieve comments",
        status: 500,
        errors: "Comments retrieval returned null",
      });
    }

    return successResponse({
      endpoint: "/api/comment",
      message: "Comments retrieved successfully",
      status: 200,
      data: comments,
    });
  } catch (error) {
    console.error("Error retrieving comments:", error);
    return errorResponse({
      endpoint: "/api/comment",
      message: "Failed to retrieve comments",
      status: 500,
      errors: error instanceof Error ? error.message : String(error),
    });
  }
}
