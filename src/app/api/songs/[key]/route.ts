import {
  deleteSong,
  getSongById,
  getSongBySlug,
  updateSong,
  likeSong,
} from "@/src/lib/services/songService";
import { SongDto } from "@/src/types/dto/song";
import { errorResponse, successResponse } from "@/src/lib/apiResponse";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ key: string }> },
) {
  const { key } = await params;
  const id = /^\d+$/.test(key) ? Number(key) : null;
  const song = id ? getSongById(id) : getSongBySlug(key);

  if (!song) {
    return errorResponse({
      endpoint: request.url,
      message: `Song '${key}' not found`,
      status: 404,
    });
  }

  return successResponse({
    endpoint: request.url,
    message: `Song '${key}' retrieved successfully`,
    status: 200,
    data: song,
  });
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ key: string }> },
) {
  const { key } = await params;
  const id = /^\d+$/.test(key) ? Number(key) : null;

  if (!id) {
    return errorResponse({
      endpoint: request.url,
      message: `Invalid song ID: '${key}'`,
      status: 400,
    });
  }

  try {
    const data: SongDto = await request.json();
    const updatedSong = updateSong(id, data);

    if (!updatedSong) {
      return errorResponse({
        endpoint: request.url,
        message: `Failed to update song '${id}'`,
        status: 500,
      });
    }

    return successResponse({
      endpoint: request.url,
      message: `Song '${id}' updated successfully`,
      status: 200,
      data: updatedSong,
    });
  } catch (error) {
    return errorResponse({
      endpoint: request.url,
      message: `Failed to update song '${id}'`,
      status: 500,
      errors: error,
    });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ key: string }> },
) {
  const { key } = await params;
  const id = /^\d+$/.test(key) ? Number(key) : null;

  if (!id) {
    return errorResponse({
      endpoint: request.url,
      message: `Invalid song ID: '${key}'`,
      status: 400,
    });
  }

  const deletedSong = deleteSong(id);

  if (!deletedSong) {
    return errorResponse({
      endpoint: request.url,
      message: `Song '${id}' not found`,
      status: 404,
    });
  }

  return successResponse({
    endpoint: request.url,
    message: `Song '${id}' deleted successfully`,
    status: 200,
    data: deletedSong,
  });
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
      message: `Invalid song ID: '${key}'`,
      status: 400,
    });
  }

  try {
    const body = (await request.json()) as { liked?: boolean };
    const liked = body.liked !== false;
    const song = likeSong(id, liked);

    if (!song) {
      return errorResponse({
        endpoint: request.url,
        message: `Song '${id}' not found`,
        status: 404,
      });
    }

    return successResponse({
      endpoint: request.url,
      message: liked ? `Song '${id}' liked successfully` : `Song '${id}' unliked successfully`,
      status: 200,
      data: song,
    });
  } catch (error) {
    return errorResponse({
      endpoint: request.url,
      message: `Failed to update like for song '${id}'`,
      status: 500,
      errors: error,
    });
  }
}
