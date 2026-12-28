import type { Metadata } from "next";
import type { LayoutProps } from "@/src/types/collection";
import CollectionLayout from "@/src/components/layouts/CollectionLayout";
import { getPoems } from "@/src/lib/services/poemService";

export const metadata: Metadata = {
  title: "Poems",
  description: "A collection of poems and words from unsaid.",
};

const formatDate = (date: Date) => {
  return date.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });
};

export default async function PoemPage() {
  const poems = await getPoems();
  console.log(poems);

  const data: LayoutProps["items"] = poems.map((poem) => ({
    id: poem.content?.id ?? 0,
    title: poem.content?.title ?? "",
    slug: poem.content?.slug ?? "",
    description: poem.content?.description ?? "",
    createdAt: poem.content?.createdAt
      ? formatDate(new Date(poem.content.createdAt))
      : "",
  }));

  const layoutProps: LayoutProps = {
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
