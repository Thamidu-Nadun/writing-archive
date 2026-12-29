import ContentLayout from "@/src/components/layouts/ContentLayout";
import { getWritingBySlug } from "@/src/lib/services/writingService";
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
  const poem = await getWritingBySlug(slug);

  if (!poem) {
    notFound();
  }

  const data: ContentItemProps = {
    id: poem.content?.id ?? 0,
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
    likes: poem.content?.likes ?? 0,
    views: poem.content?.views ?? 0,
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
