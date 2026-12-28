import type { Metadata } from "next";
import writings from "./data";
import type { LayoutProps } from "@/src/types/collection";
import CollectionLayout from "@/src/components/layouts/CollectionLayout";

export const metadata: Metadata = {
  title: "Writing",
  description: "A collection of writings and words from unsaid.",
};

export default function WritingPage() {
  const layoutProps: LayoutProps = {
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
