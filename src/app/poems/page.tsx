import type { Metadata } from "next";
import poems from "./data";
import type { LayoutProps } from "@/src/types/collection";
import CollectionLayout from "@/src/components/layouts/CollectionLayout";

export const metadata: Metadata = {
  title: "Poems",
  description: "A collection of poems and words from unsaid.",
};

export default function PoemPage() {
  const layoutProps: LayoutProps = {
    type: "poems",
    title: "Poems",
    breadcrumbs: {
      previousPages: [],
      currentPage: { name: "poems", href: "/poems" },
    },
    items: poems,
  };
  return <CollectionLayout {...layoutProps} />;
}
