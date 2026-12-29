import type { Metadata } from "next";
import type { CollectionLayoutProps } from "@/src/types/collection";
import CollectionLayout from "@/src/components/layouts/CollectionLayout";
import { formatDate } from "@/src/utils/date";
import { getWritings } from "@/src/lib/services/writingService";
import { Suspense } from "react";
import { connection } from "next/server";

export const metadata: Metadata = {
  title: "Writing",
  description: "A collection of writings and words from unsaid.",
};

function Loading() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <p className="text-muted">Loading...</p>
    </div>
  );
}

export default function WritingPage() {
  return (
    <Suspense fallback={<Loading />}>
      <WritingContent />
    </Suspense>
  );
}

export async function WritingContent() {
  await connection();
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
