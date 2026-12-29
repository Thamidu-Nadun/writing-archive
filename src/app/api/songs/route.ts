import { NextResponse } from "next/server";
import { createSong, getSongs } from "@/src/lib/services/songService";
import { SongDto } from "@/src/types/dto/song";
import { errorResponse, successResponse } from "@/src/lib/apiResponse";

export async function GET() {
  const songs = await getSongs();
  return NextResponse.json(songs);
}

export async function POST(request: Request) {
  const data: SongDto = await request.json();

  try {
    const newSong = createSong(data);

    if (!newSong) {
      return errorResponse({
        endpoint: request.url,
        message: "Failed to create song",
        status: 500,
        errors: "Song creation returned null",
      });
    }

    return successResponse({
      endpoint: request.url,
      message: "Song created successfully",
      status: 201,
      data: newSong,
    });
  } catch (error) {
    console.error("Error creating song:", error);
    return errorResponse({
      endpoint: request.url,
      message: "Failed to create song",
      status: 500,
      errors: error,
    });
  }
}
