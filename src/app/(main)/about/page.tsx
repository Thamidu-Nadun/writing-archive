import type { Metadata } from "next";
import BreadCrumb from "@/src/components/Breadcrumb/Breadcrumb";

export const metadata: Metadata = {
  title: "About",
  description: "About Thamidu Nadun and unsaid.",
};

export default function AboutPage() {
  const layoutData = {
    title: "Behind the words",
    breadcrumb: {
      previousPages: [],
      currentPage: {
        name: "about",
        href: "/about",
      },
    },
    description:
      "I'm Thamidu Nadun. A mind that wanders, a heart that remembers, and a habit of turning thoughts into words.\n\nunsaid. is where I leave pieces of myself — poems, stories, melodies, and thoughts that I couldn't quite leave unwritten.\n\nI build things with code, too. But here, I let words do the talking.",
  };

  return (
    <main className="w-full flex-1 flex flex-col gap-10 px-5 py-12 sm:px-8 sm:py-16 md:px-12 md:py-20 lg:px-20 xl:px-24">
      <header className="w-full flex flex-col items-center gap-6">
        <BreadCrumb
          previousPages={layoutData.breadcrumb.previousPages}
          currentPage={layoutData.breadcrumb.currentPage}
        />
        <div>
          <h1 className="text-5xl sm:text-6xl font-bold font-cormorant text-primary tracking-tight leading-none">
            {layoutData.title}
            <span className="text-muted ml-1">.</span>
          </h1>
        </div>
      </header>

      <section className="flex flex-col gap-4 max-w-3xl mx-auto">
        <article className="font-lora text-base sm:text-lg leading-8 sm:leading-9 text-muted">
          <div className="border-t border-border pt-6 space-y-5">
            {layoutData.description.split("\n\n").map((paragraph) => (
              <p key={paragraph} className="text-pretty">
                {paragraph}
              </p>
            ))}
          </div>
        </article>
      </section>
    </main>
  );
}
