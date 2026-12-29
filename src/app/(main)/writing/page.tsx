import type { Metadata } from "next";
import type { CollectionLayoutProps } from "@/src/types/collection";
import CollectionLayout from "@/src/components/layouts/CollectionLayout";
import { formatDate } from "@/src/utils/date";
import { getWritings } from "@/src/lib/services/writingService";

export const metadata: Metadata = {
  title: "Writing",
  description: "A collection of writings and words from unsaid.",
};

export default async function WritingPage() {
  const writings = await getWritings({ orderBy: "desc" });
  const data: CollectionLayoutProps["items"] = writings.map((writing) => ({
    id: writing.content?.id ?? 0,
    title: writing.content?.title ?? "",
    slug: writing.content?.slug ?? "",
    description: writing.content?.description ?? "",
    createdAt: writing.content?.createdAt
      ? formatDate(new Date(writing.content.createdAt))
      : "",
  }));

  const layoutProps: CollectionLayoutProps = {
    type: "writing",
    title: "Writings",
    breadcrumbs: {
      previousPages: [],
      currentPage: { name: "writing", href: "/writing" },
    },
    items: data,
  };
  return <CollectionLayout {...layoutProps} />;
}
