import { ImageResponse } from "next/og";
import fs from "fs";
import path from "node:path";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const hasTitle = searchParams.has("title");
  const title = hasTitle ? searchParams.get("title")?.slice(0, 100) : "unsaid";

  const imagePath = path.join(process.cwd(), "public/images/og-bg.png");
  const imageBuffer = fs.readFileSync(imagePath);
  const imageBase64 = imageBuffer.toString("base64");
  const imageUrl = `data:image/png;base64,${imageBase64}`;

  const fontPath = (weight: string) =>
    fs.readFileSync(
      path.join(
        process.cwd(),
        `public/fonts/Cormorant/Cormorant-${weight}.ttf`,
      ),
    );

  const [regular, medium, italic, bold] = await Promise.all([
    fontPath("Regular"),
    fontPath("Medium"),
    fontPath("Italic"),
    fontPath("Bold"),
  ]);

  try {
    return new ImageResponse(
      <div
        tw="bg-white w-full h-full pl-25 flex flex-col justify-center"
        style={{
          backgroundImage: `url(${imageUrl})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div tw="flex flex-col items-start justify-center gap-4">
          <h2
            tw="text-6xl max-w-2xl"
            style={{
              fontFamily: "Cormorant",
            }}
          >
            {hasTitle ? <span tw="capitalize">{title}</span> : "unsaid"}
          </h2>
          <p
            tw="text-xl"
            style={{
              fontFamily: "Cormorant",
            }}
          >
            A quiet place for things left unsaid.
          </p>
        </div>
      </div>,
      {
        width: 1200,
        height: 630,
        fonts: [
          { name: "Cormorant", data: regular, weight: 400, style: "normal" },
          { name: "Cormorant", data: medium, weight: 500, style: "normal" },
          { name: "Cormorant", data: italic, weight: 400, style: "italic" },
          { name: "Cormorant", data: bold, weight: 700, style: "normal" },
        ],
      },
    );
  } catch (e) {
    return new Response(`Failed to generate the image`, {
      status: 500,
    });
  }
}
