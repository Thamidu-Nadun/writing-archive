import Link from "next/link";
import { ArrowUpRight, LibraryBig, Music2, PenLine } from "lucide-react";

const collections = [
  {
    name: "Poems",
    description: "Review and manage poems in the collection.",
    href: "/poems",
    Icon: LibraryBig,
  },
  {
    name: "Music",
    description: "Open the music archive and published tracks.",
    href: "/music",
    Icon: Music2,
  },
  {
    name: "Writing",
    description: "Browse essays and longer pieces from unsaid.",
    href: "/writing",
    Icon: PenLine,
  },
];

export default function Page() {
  return (
    <main className="mx-auto max-w-5xl">
      <div className="mb-8 border-b border-zinc-200 pb-7">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-zinc-400">
          Unsaid archive
        </p>
        <h1 className="font-cormorant text-4xl font-medium text-zinc-900 md:text-5xl">
          Studio overview
        </h1>
        <p className="mt-3 max-w-xl text-sm leading-6 text-zinc-500">
          Navigate the collections that make up the archive.
        </p>
      </div>

      <section aria-label="Archive collections">
        <div className="grid gap-4 md:grid-cols-3">
          {collections.map(({ name, description, href, Icon }) => (
            <Link
              key={name}
              href={href}
              className="group rounded-xl border border-zinc-200 bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-[0_12px_30px_rgba(24,24,27,0.08)]"
            >
              <div className="mb-8 flex items-start justify-between">
                <span className="flex size-10 items-center justify-center rounded-lg bg-zinc-100 text-zinc-700">
                  <Icon size={19} aria-hidden="true" />
                </span>
                <ArrowUpRight
                  size={18}
                  aria-hidden="true"
                  className="text-zinc-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-zinc-900"
                />
              </div>
              <h2 className="font-cormorant text-2xl font-medium text-zinc-900">
                {name}
              </h2>
              <p className="mt-2 text-sm leading-6 text-zinc-500">
                {description}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
