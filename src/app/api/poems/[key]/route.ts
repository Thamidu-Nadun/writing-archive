import { errorResponse, successResponse } from "@/src/lib/apiResponse";
import {
  getPoemById,
  getPoemBySlug,
  updatePoem,
  deletePoem,
  likePoem,
} from "@/src/lib/services/poemService";
import { PoemDto } from "@/src/types/dto/poem";

/**
 * Handles GET requests to retrieve a specific poem by its slug.
 * @param request - The incoming request object.
 * @param params - An object containing the route parameters, including the poem slug.
 * @returns A JSON response containing the poem data or an error message.
 */
export async function GET(
  request: Request,
  { params }: { params: Promise<{ key: string }> },
) {
  const { key } = await params;
  const isId = /^\d+$/.test(key); // Check if the key is a number (ID)
  const id = isId ? Number(key) : null;

  if (id) {
    const poem = await getPoemById(id);
    if (!poem) {
      return errorResponse({
        endpoint: request.url,
        message: `Poem with id '${id}' not found.`,
        status: 404,
      });
    }
    return successResponse({
      endpoint: request.url,
      message: `Poem with id '${id}' retrieved successfully.`,
      status: 200,
      data: poem,
    });
  }

  const slug = key; // Assuming the key is the slug for the poem
  const poem = await getPoemBySlug(slug);
  if (!poem) {
    return errorResponse({
      endpoint: request.url,
      message: `Poem with slug '${slug}' not found.`,
      status: 404,
    });
  }
  return successResponse({
    endpoint: request.url,
    message: `Poem with slug '${slug}' retrieved successfully.`,
    status: 200,
    data: poem,
  });
}

/** Handles PUT requests to update a specific poem by its ID.
 * @param request - The incoming request object.
 * @param params - An object containing the route parameters, including the poem ID.
 * @returns A JSON response indicating the success or failure of the update operation.
 */
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ key: string }> },
) {
  const { key } = await params;
  const isId = /^\d+$/.test(key); // Check if the key is a number (ID)
  const id = isId ? Number(key) : null;

  if (!id) {
    return errorResponse({
      endpoint: request.url,
      message: `Invalid ID provided: '${key}'.`,
      status: 400,
    });
  }

  const data: PoemDto = await request.json();

  try {
    const updatedPoem = updatePoem(Number(id), data);

    if (!updatedPoem) {
      return errorResponse({
        endpoint: request.url,
        message: `Failed to update poem with id ${id}`,
        status: 500,
        errors: "Poem update returned null",
      });
    }

    return successResponse({
      endpoint: request.url,
      message: `Poem with id ${id} updated successfully`,
      status: 200,
      data: updatedPoem,
    });
  } catch (error) {
    console.error(`Error updating poem with id ${id}:`, error);
    return errorResponse({
      endpoint: request.url,
      message: `Failed to update poem with id ${id}`,
      status: 500,
      errors: error,
    });
  }
}

/** Handles DELETE requests to delete a specific poem by its ID.
 * @param request - The incoming request object.
 * @param params - An object containing the route parameters, including the poem ID.
 * @returns A JSON response indicating the success or failure of the delete operation.
 */
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ key: string }> },
) {
  const { key } = await params;
  const isId = /^\d+$/.test(key); // Check if the key is a number (ID)
  const id = isId ? Number(key) : null;

  if (!id) {
    return errorResponse({
      endpoint: request.url,
      message: `Invalid ID provided: '${key}'.`,
      status: 400,
    });
  }

  try {
    const deletedPoem = deletePoem(Number(id));

    if (!deletedPoem) {
      return errorResponse({
        endpoint: request.url,
        message: `Failed to delete poem with id ${id}`,
        status: 404,
        errors: "Poem not found for deletion",
      });
    }

    return successResponse({
      endpoint: request.url,
      message: `Poem with id ${id} deleted successfully`,
      status: 200,
      data: deletedPoem,
    });
  } catch (error) {
    console.error(`Error deleting poem with id ${id}:`, error);
    return errorResponse({
      endpoint: request.url,
      message: `Failed to delete poem with id ${id}`,
      status: 500,
      errors: error,
    });
  }
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ key: string }> },
) {
  const { key } = await params;
  const id = /^\d+$/.test(key) ? Number(key) : null;

  if (!id) {
    return errorResponse({
      endpoint: request.url,
      message: `Invalid poem ID: '${key}'`,
      status: 400,
    });
  }

  try {
    const body = (await request.json()) as { liked?: boolean };
    const liked = body.liked !== false;
    const poem = likePoem(id, liked);

    if (!poem) {
      return errorResponse({
        endpoint: request.url,
        message: `Poem '${id}' not found`,
        status: 404,
      });
    }

    return successResponse({
      endpoint: request.url,
      message: liked ? `Poem '${id}' liked successfully` : `Poem '${id}' unliked successfully`,
      status: 200,
      data: poem,
    });
  } catch (error) {
    return errorResponse({
      endpoint: request.url,
      message: `Failed to update like for poem '${id}'`,
      status: 500,
      errors: error,
    });
  }
}
