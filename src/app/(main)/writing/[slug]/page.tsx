import ContentLayout from "@/src/components/layouts/ContentLayout";
import { getPoemBySlug } from "@/src/lib/services/poemService";
import { ContentItemProps, ContentLayoutProps } from "@/src/types/content";
import { formatDate } from "@/src/utils/date";
import { notFound } from "next/navigation";
import { Suspense } from "react";

export function Loading() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <p className="text-muted">Loading...</p>
    </div>
  );
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<Loading />}>
      <WritingContent params={params} />
    </Suspense>
  );
}

export async function WritingContent({
  params,
}: {
  params: Promise<{
    slug: string;
  }>;
}) {
  const { slug } = await params;
  const poem = await getPoemBySlug(slug);

  if (!poem) {
    notFound();
  }

  const data: ContentItemProps = {
    title: poem.content?.title ?? "",
    slug: poem.content?.slug ?? "",
    description: poem.content?.description ?? "",
    content: poem.content?.content ?? "",
    createdAt: poem.content?.createdAt
      ? formatDate(new Date(poem.content.createdAt))
      : "",
    isFeatured: poem.content?.isFeatured ?? false,
    visibility: poem.content?.visibility ?? "public",
    notes: poem.content?.notes ?? "",
  };

  const layoutProps: ContentLayoutProps = {
    title: "Writing",
    type: "writing",
    breadcrumbs: {
      previousPages: { name: "All writings", href: "/writing" },
    },
    data: data,
  };
  return (
    <main className="w-full flex-1 px-5 py-8 sm:px-8 md:px-12 md:py-14 lg:px-20 xl:px-24">
      <ContentLayout layoutProps={layoutProps} />
    </main>
  );
}
