import { ArrowRight } from "lucide-react";
import Link from "next/link";

function NoteSection() {
  return (
    <section className="w-full bg-foreground grid grid-cols-1 md:grid-cols-6 gap-10 md:gap-8 px-6 md:px-12 lg:px-24 xl:px-40 py-16 md:py-20 text-white">
      <div className="md:col-span-4 flex flex-col gap-5">
        <span className="text-zinc-400 text-xs tracking-widest uppercase">
          A NOTE FROM THE AUTHOR
        </span>
        <h2 className="max-w-[25ch] text-[2.5rem] leading-none font-cormorant sm:text-[3rem] sm:leading-[0.98] md:text-[3.5rem] md:leading-[0.95]">
          “Not everything needs an audience. But some words deserve a place to
          stay.”
        </h2>
      </div>
      <div className="md:col-span-2 flex flex-col justify-end gap-5">
        <p className="max-w-[40ch] text-zinc-400 text-sm leading-7">
          A collection of poems, melodies, stories, and thoughts that are still
          finding their way. Some pieces are finished, while others are still
          finding their shape.
        </p>
        <Link
          href="/notes"
          className="w-fit text-sm font-medium text-zinc-50 hover:text-zinc-300 transition-colors flex items-center gap-2.5"
        >
          Read more
          <span aria-hidden="true">
            <ArrowRight size={16} />
          </span>
        </Link>
      </div>
    </section>
  );
}

export default NoteSection;
