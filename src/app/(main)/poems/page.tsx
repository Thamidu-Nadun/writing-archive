import type { Metadata } from "next";
import type { CollectionLayoutProps } from "@/src/types/collection";
import CollectionLayout from "@/src/components/layouts/CollectionLayout";
import { getPoems } from "@/src/lib/services/poemService";
import { formatDate } from "@/src/utils/date";

export const metadata: Metadata = {
  title: "Poems",
  description: "A collection of poems and words from unsaid.",
};

export default async function PoemPage() {
  const poems = await getPoems({ orderBy: "desc" });
  console.log(poems);

  const data: CollectionLayoutProps["items"] = poems.map((poem) => ({
    id: poem.content?.id ?? 0,
    title: poem.content?.title ?? "",
    slug: poem.content?.slug ?? "",
    description: poem.content?.description ?? "",
    createdAt: poem.content?.createdAt
      ? formatDate(new Date(poem.content.createdAt))
      : "",
  }));

  const layoutProps: CollectionLayoutProps = {
    type: "poems",
    title: "Poems",
    breadcrumbs: {
      previousPages: [],
      currentPage: { name: "poems", href: "/poems" },
    },
    items: data,
  };

  return <CollectionLayout {...layoutProps} />;
}
