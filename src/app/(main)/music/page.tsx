import CollectionLayout from "@/src/components/layouts/CollectionLayout";
import type { Metadata } from "next";
import type { CollectionLayoutProps } from "@/src/types/collection";
import { formatDate } from "@/src/utils/date";
import { getSongs } from "@/src/lib/services/songService";
import { Suspense } from "react";
import { connection } from "next/server";

export const metadata: Metadata = {
  title: "Musics",
  description: "A collection of musics and sounds from unsaid.",
};

function Loading() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <p className="text-muted">Loading...</p>
    </div>
  );
}

export default function MusicPage() {
  return (
    <Suspense fallback={<Loading />}>
      <MusicContent />
    </Suspense>
  );
}

export async function MusicContent() {
  await connection();

  const musics = await getSongs({ orderBy: "desc" });

  const data: CollectionLayoutProps["items"] = musics.map((music) => ({
    id: music.content?.id ?? 0,
    title: music.content?.title ?? "",
    slug: music.content?.slug ?? "",
    description: music.content?.description ?? "",
    createdAt: music.content?.createdAt
      ? formatDate(new Date(music.content.createdAt))
      : "",
  }));

  const layoutProps: CollectionLayoutProps = {
    type: "music",
    title: "Musics",
    breadcrumbs: {
      previousPages: [],
      currentPage: { name: "music", href: "/music" },
    },
    items: data,
  };
  return <CollectionLayout {...layoutProps} />;
}
