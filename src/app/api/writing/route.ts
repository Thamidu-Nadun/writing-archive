import { WritingDto } from "@/src/types/dto/writing";
import { errorResponse, successResponse } from "@/src/lib/apiResponse";
import { createWriting } from "@/src/lib/services/writingService";

export async function POST(request: Request) {
  const data: WritingDto = await request.json();

  try {
    const newWriting = createWriting(data);

    if (!newWriting) {
      return errorResponse({
        endpoint: request.url,
        message: "Failed to create writing",
        status: 500,
        errors: "Writing creation returned null",
      });
    }

    return successResponse({
      endpoint: request.url,
      message: "Writing created successfully",
      status: 201,
      data: newWriting,
    });
  } catch (error) {
    console.error("Error creating writing:", error);
    return errorResponse({
      endpoint: request.url,
      message: "Failed to create writing",
      status: 500,
      errors: error,
    });
  }
}