import { NextResponse } from "next/server";
import {
  getPoems,
  getPoemById,
  getPoemBySlug,
  createPoem,
} from "@/src/lib/poems";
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
