import { NextResponse } from "next/server";
import { getPoems, createPoem } from "@/src/lib/services/poemService";
import { PoemDto } from "@/src/types/dto/poem";
import { errorResponse, successResponse } from "@/src/lib/apiResponse";
// const poems = [
//   {
//     id: 1,
//     title: "The Road Not Taken",
//     slug: "the-road-not-taken",
//     description:
//       "Two roads diverged in a yellow wood, And sorry I could not travel both...",
//     createdAt: "2023-06-01T12:00:00Z",
//   },
//   {
//     id: 2,
//     title: "Ozymandias",
//     slug: "ozymandias",
//     description:
//       "I met a traveller from an antique land Who said: Two vast and trunkless legs of stone...",
//     createdAt: "2023-06-02T12:00:00Z",
//   },
//   {
//     id: 3,
//     title: "Daffodils",
//     slug: "daffodils",
//     description:
//       "I wandered lonely as a cloud That floats on high o'er vales and hills...",
//     createdAt: "2023-06-03T12:00:00Z",
//   },
// ];

// export const runtime = "nodejs";

export async function GET() {
  const poems = await getPoems();
  return NextResponse.json(poems);
}

export async function POST(request: Request) {
  const data: PoemDto = await request.json();
  try {
    const newPoem = createPoem(data);

    if (!newPoem) {
      return errorResponse({
        endpoint: request.url,
        message: "Failed to create poem",
        status: 500,
        errors: "Poem creation returned null",
      });
    }

    return successResponse({
      endpoint: request.url,
      message: "Poem created successfully",
      status: 201,
      data: newPoem,
    });
  } catch (error) {
    console.error("Error creating poem:", error);
    return errorResponse({
      endpoint: request.url,
      message: "Failed to create poem",
      status: 500,
      errors: error,
    });
  }
}
