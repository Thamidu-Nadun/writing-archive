import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Suspense } from "react";
import WorkForm from "./WorkForm";

type WorkType = "poem" | "music" | "writing";

const validTypes: WorkType[] = ["poem", "music", "writing"];

async function NewWorkForm({
  searchParams,
}: {
  searchParams: Promise<{ type?: string | string[] }>;
}) {
  const query = await searchParams;

  const requestedType = Array.isArray(query.type) ? query.type[0] : query.type;

  const initialType = validTypes.includes(requestedType as WorkType)
    ? (requestedType as WorkType)
    : "poem";

  return <WorkForm initialType={initialType} />;
}

export default function NewWorkPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string | string[] }>;
}) {
  return (
    <main className="mx-auto max-w-6xl">
      <div className="mb-8 border-b border-zinc-200 pb-7">
        <Link
          href="/studio/works"
          className="mb-5 inline-flex items-center gap-2 text-sm text-zinc-500 transition-colors hover:text-zinc-900"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          All works
        </Link>

        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-zinc-400">
          Studio / Library
        </p>

        <h1 className="font-cormorant text-4xl font-medium text-zinc-900 md:text-5xl">
          New work
        </h1>
      </div>

      <Suspense
        fallback={
          <div className="animate-pulse rounded-xl bg-zinc-100 p-8">
            <div className="h-5 w-1/3 rounded bg-zinc-200" />
            <div className="mt-6 h-40 rounded bg-zinc-200" />
          </div>
        }
      >
        <NewWorkForm searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
