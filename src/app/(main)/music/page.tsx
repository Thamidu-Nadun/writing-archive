import CollectionLayout from "@/src/components/layouts/CollectionLayout";
import type { Metadata } from "next";
import type { CollectionLayoutProps } from "@/src/types/collection";
import { formatDate } from "@/src/utils/date";
import { getSongs } from "@/src/lib/services/songService";

export const metadata: Metadata = {
  title: "Musics",
  description: "A collection of musics and sounds from unsaid.",
};

export default async function MusicPage() {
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
