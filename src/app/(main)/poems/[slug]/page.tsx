import ContentLayout from "@/src/components/layouts/ContentLayout";
import { ContentItemProps, ContentLayoutProps } from "@/src/types/content";
import { notFound } from "next/navigation";
import { getPoemBySlug } from "@/src/lib/services/poemService";
import { Suspense } from "react";
import { formatDate } from "@/src/utils/date";

function Loading() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <p className="text-muted">Loading...</p>
    </div>
  );
}

export default function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<Loading />}>
      <PoemContent params={params} />
    </Suspense>
  );
}

async function PoemContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const poem = await getPoemBySlug(slug);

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
    title: "Poetry",
    type: "poems",
    breadcrumbs: {
      previousPages: { name: "All poems", href: "/poems" },
    },
    data: data,
  };

  return (
    <main className="w-full flex-1 px-5 py-8 sm:px-8 md:px-12 md:py-14 lg:px-20 xl:px-24">
      <ContentLayout layoutProps={layoutProps} />
    </main>
  );
}
