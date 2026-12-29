import { likeWriting } from "@/src/lib/services/writingService";
import { errorResponse, successResponse } from "@/src/lib/apiResponse";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ key: string }> },
) {
  const { key } = await params;
  const id = /^\d+$/.test(key) ? Number(key) : null;

  if (!id) {
    return errorResponse({
      endpoint: request.url,
      message: `Invalid writing ID: '${key}'`,
      status: 400,
    });
  }

  try {
    const body = (await request.json()) as { liked?: boolean };
    const liked = body.liked !== false;
    const writing = likeWriting(id, liked);

    if (!writing) {
      return errorResponse({
        endpoint: request.url,
        message: `Writing '${id}' not found`,
        status: 404,
      });
    }

    return successResponse({
      endpoint: request.url,
      message: liked
        ? `Writing '${id}' liked successfully`
        : `Writing '${id}' unliked successfully`,
      status: 200,
      data: writing,
    });
  } catch (error) {
    return errorResponse({
      endpoint: request.url,
      message: `Failed to update like for writing '${id}'`,
      status: 500,
      errors: error,
    });
  }
}
