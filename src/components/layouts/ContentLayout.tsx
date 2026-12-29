import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import CommentBox from "../Comment/CommentBox";
import { ContentLayoutProps } from "@/src/types/content";
import LikeButton from "@/src/components/LikeButton/LikeButton";

export default function ContentLayout({
  layoutProps,
}: {
  layoutProps: ContentLayoutProps;
}) {
  console.log(layoutProps.data);
  return (
    <article className="mx-auto max-w-5xl relative">
      <header className="border-b border-border pb-8 sm:pb-10">
        <Link
          href={layoutProps.breadcrumbs.previousPages.href}
          className="inline-flex items-center font-lora text-xs text-muted transition-colors hover:text-foreground"
        >
          <ArrowLeft aria-hidden="true" className="mr-2 size-4" />
          {/* All poems */}
          {layoutProps.breadcrumbs.previousPages.name}
        </Link>

        <div className="mt-9 flex flex-wrap items-center gap-x-3 gap-y-2 font-lora text-xs text-muted sm:mt-12">
          <span className="inline-flex items-center gap-2 uppercase tracking-[0.16em] text-accent">
            {/* Poetry */}
            {layoutProps.title}
          </span>
          <span aria-hidden="true" className="text-border">
            /
          </span>
          {/* <time dateTime="2026-12">December 2026</time> */}
          <time>{layoutProps.data?.createdAt}</time>
        </div>

        <h1 className="mt-5 max-w-4xl font-cormorant text-[clamp(3.25rem,8vw,4.5rem)] leading-[0.9] tracking-tight text-foreground">
          {/* A Season That Never Stayed */}
          {layoutProps.data?.title}
        </h1>
      </header>

      <section aria-label="Poem" className="py-9 sm:py-12 md:py-14">
        <div className="max-w-2xl">
          <div className="space-y-6 font-lora text-base leading-8 text-foreground/80 sm:text-lg sm:leading-9">
            {layoutProps.data?.content
              .trim()
              .split("\n\n")
              .map((paragraph, paragraphIndex) => (
                <p key={paragraphIndex}>
                  {paragraph.split("\n").map((line, lineIndex) => (
                    <span key={lineIndex}>
                      {line}
                      {lineIndex < paragraph.split("\n").length - 1 && <br />}
                    </span>
                  ))}
                </p>
              ))}
          </div>
        </div>
      </section>

      {layoutProps.children && (
        <div className="my-6 max-w-2xl border-t border-border pt-5 sm:mt-8 sm:pt-6">
          {layoutProps.children}
        </div>
      )}

      <footer className="border-t border-border flex items-center justify-between py-6 font-lora text-xs leading-6 text-muted sm:py-7">
        <div>
          <p className="font-semibold uppercase tracking-[0.12em] text-foreground/80">
            Thamidu Nadun
          </p>
          <p>A piece from the quietly. collection.</p>
        </div>
        <div>
          <div className="ml-auto flex items-center gap-2">
            <LikeButton
              key={`${layoutProps.type}-${layoutProps.data?.id ?? "none"}`}
              contentId={layoutProps.data?.id}
              likeCount={layoutProps.data?.likes}
            />
          </div>
        </div>
      </footer>

      <section
        aria-label="Notes"
        className="mt-6 border-t border-border pt-8 sm:mt-10 sm:pt-10"
      >
        <div className="border border-border/50 bg-background/50 p-6 sm:p-8 shadow-sm">
          <h2 className="font-cormorant text-lg italic font-semibold text-foreground sm:text-xl">
            A Note from the Author
          </h2>
          <p className="mt-3 font-lora text-base leading-7 text-muted sm:text-lg sm:leading-8">
            {/* This poem was inspired by the fleeting nature of seasons and the
            beauty that can be found in moments of transition. It reflects on
            the impermanence of life and the importance of cherishing each
            moment. */}
            {layoutProps.data?.notes}
          </p>
        </div>
      </section>

      <section
        aria-label="Responses"
        className="mt-6 border-t border-border pt-8 sm:mt-10 sm:pt-10"
      >
        <CommentBox contentId={layoutProps.data?.id} />
      </section>
    </article>
  );
}
