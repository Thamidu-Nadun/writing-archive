import type { Metadata } from "next";
import writings from "./data";
import type { CollectionLayoutProps } from "@/src/types/collection";
import CollectionLayout from "@/src/components/layouts/CollectionLayout";
import { formatDate } from "@/src/utils/date";

export const metadata: Metadata = {
  title: "Writing",
  description: "A collection of writings and words from unsaid.",
};

export default async function WritingPage() {
  // const writings = await
  // const data: LayoutProps["items"] = poems.map((poem) => ({
  //   id: poem.content?.id ?? 0,
  //   title: poem.content?.title ?? "",
  //   slug: poem.content?.slug ?? "",
  //   description: poem.content?.description ?? "",
  //   createdAt: poem.content?.createdAt
  //     ? formatDate(new Date(poem.content.createdAt))
  //     : "",
  // }));

  const layoutProps: CollectionLayoutProps = {
    type: "writing",
    title: "Writings",
    breadcrumbs: {
      previousPages: [],
      currentPage: { name: "writing", href: "/writing" },
    },
    items: writings,
  };
  return <CollectionLayout {...layoutProps} />;
}
