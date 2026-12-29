import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  return (
    <main className="flex min-h-screen w-full items-center justify-center px-6 py-16 md:px-12 lg:px-24 xl:px-40">
      <section className="grid w-full max-w-5xl gap-10 border-y border-border py-10 md:grid-cols-[1fr_auto] md:items-end md:py-14">
        <div>
          <p className="mb-5 font-lora text-[0.65rem] tracking-[0.22em] text-muted uppercase">
            Restricted room
          </p>
          <h1 className="font-cormorant text-[clamp(4.5rem,15vw,9rem)] leading-[0.78] tracking-tight">
            Wrong<span className="text-muted">.</span>
          </h1>
        </div>

        <div className="flex max-w-[32ch] flex-col items-start gap-7 md:items-end md:pb-1 md:text-right">
          <p className="font-lora text-sm leading-7 text-muted">
            You seem to have wandered into somewhere you should not be. The real
            dashboard is keeping better company.
          </p>
          <Link
            href="/"
            className="main-btn group inline-flex items-center gap-3 rounded-md border border-foreground px-4 py-2.5 text-sm font-medium"
          >
            <ArrowLeft
              aria-hidden="true"
              className="size-4 transition-transform duration-300 group-hover:-translate-x-1"
            />
            Return home
          </Link>
        </div>
      </section>
    </main>
  );
}
