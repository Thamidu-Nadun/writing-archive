import CollectionLayout from "@/src/components/layouts/CollectionLayout";
import type { Metadata } from "next";
import type { LayoutProps } from "@/src/types/collection";
import musics from "./data";
export const metadata: Metadata = {
  title: "Musics",
  description: "A collection of musics and sounds from unsaid.",
};

export default function MusicPage() {
  const layoutProps: LayoutProps = {
    type: "music",
    title: "Musics",
    breadcrumbs: {
      previousPages: [],
      currentPage: { name: "music", href: "/music" },
    },
    items: musics,
  };
  return <CollectionLayout {...layoutProps} />;
}
