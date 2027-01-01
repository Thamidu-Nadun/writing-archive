import Link from "next/link";
import {
  ArrowUpRight,
  FilePlus2,
  FileText,
  Headphones,
  PenLine,
} from "lucide-react";
import { db } from "@/src/db";
import { connection } from "next/server";
import { Suspense } from "react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Works",
  description: "A collection of works in the studio.",
};

const typeDetails = {
  poem: { label: "Poem", Icon: PenLine, href: "/poems" },
  music: { label: "Music", Icon: Headphones, href: "/music" },
  writing: { label: "Writing", Icon: FileText, href: "/writing" },
} as const;

function Loading() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <p className="text-muted">Loading...</p>
    </div>
  );
}

export default function WorksPage() {
  return (
    <Suspense fallback={<Loading />}>
      <WorksContent />
    </Suspense>
  );
}

export async function WorksContent() {
  await connection();
  const works = await db.query.content.findMany({
    with: {
      poem: { columns: { contentId: true } },
      song: { columns: { contentId: true } },
      writing: { columns: { contentId: true } },
    },
  });

  const sortedWorks = [...works].sort(
    (first, second) => second.createdAt.getTime() - first.createdAt.getTime(),
  );

  return (
    <main className="mx-auto max-w-6xl">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-5 border-b border-zinc-200 pb-7">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-zinc-400">
            Studio / Library
          </p>
          <h1 className="font-cormorant text-4xl font-medium text-zinc-900 md:text-5xl">
            Works
          </h1>
          <p className="mt-3 text-sm leading-6 text-zinc-500">
            {sortedWorks.length} {sortedWorks.length === 1 ? "work" : "works"}{" "}
            in the archive
          </p>
        </div>
        <Link
          href="/studio/works/new"
          className="inline-flex h-10 items-center gap-2 rounded-md bg-zinc-900 px-4 text-sm font-medium text-white transition-colors hover:bg-zinc-700"
        >
          <FilePlus2 size={16} aria-hidden="true" />
          New work
        </Link>
      </div>

      <div className="mb-5 flex flex-wrap gap-2" aria-label="Create by type">
        {Object.entries(typeDetails).map(([type, { label }]) => (
          <Link
            key={type}
            href={`/studio/works/new?type=${type}`}
            className="rounded-md border border-zinc-200 px-3 py-2 text-sm text-zinc-600 transition-colors hover:border-zinc-400 hover:text-zinc-900"
          >
            + {label}
          </Link>
        ))}
      </div>

      <section aria-label="All works" className="border-y border-zinc-200">
        {sortedWorks.length === 0 ? (
          <div className="py-16 text-center">
            <p className="font-cormorant text-2xl text-zinc-800">
              Nothing here yet
            </p>
            <p className="mt-2 text-sm text-zinc-500">
              Create a poem, music track, or piece of writing.
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-zinc-200">
            {sortedWorks.map((work) => {
              const type = work.poem ? "poem" : work.song ? "music" : "writing";
              const { label, Icon, href } = typeDetails[type];

              return (
                <li key={work.id}>
                  <Link
                    href={`${href}/${work.slug}`}
                    className="group grid gap-3 py-5 transition-colors hover:bg-zinc-50 sm:grid-cols-[1fr_auto] sm:items-center sm:px-3"
                  >
                    <div className="min-w-0">
                      <div className="mb-1 flex items-center gap-2 text-xs text-zinc-500">
                        <Icon size={14} aria-hidden="true" />
                        <span>{label}</span>
                        <span aria-hidden="true">·</span>
                        <span className="capitalize">{work.visibility}</span>
                        {work.isFeatured && (
                          <span className="text-amber-700">Featured</span>
                        )}
                      </div>
                      <h2 className="truncate text-base font-medium text-zinc-900">
                        {work.title}
                      </h2>
                      <p className="mt-1 truncate text-sm text-zinc-500">
                        {work.description || work.slug}
                      </p>
                    </div>
                    <div className="flex items-center justify-between gap-4 text-sm text-zinc-500 sm:justify-end">
                      <time dateTime={work.createdAt.toISOString()}>
                        {work.createdAt.toLocaleDateString("en", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </time>
                      <ArrowUpRight
                        size={17}
                        aria-hidden="true"
                        className="text-zinc-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-zinc-900"
                      />
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </main>
  );
}
