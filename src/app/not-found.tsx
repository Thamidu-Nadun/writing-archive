import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <main className="relative flex min-h-[70vh] w-full flex-1 items-center justify-center px-6 py-16 md:px-12 lg:px-24 xl:px-40">
      <section className="grid w-full max-w-5xl gap-10 border-y border-border py-10 md:grid-cols-[1fr_auto] md:items-end md:py-14">
        <div>
          <p className="mb-5 font-lora text-[0.65rem] tracking-[0.22em] text-muted uppercase">
            Page not found
          </p>
          <h1 className="font-cormorant text-[clamp(5.5rem,18vw,11rem)] leading-[0.72] tracking-tight">
            404<span className="text-muted">.</span>
          </h1>
        </div>

        <div className="flex max-w-[32ch] flex-col items-start gap-7 md:pb-1 md:items-end md:text-right">
          <p className="font-lora text-sm leading-7 text-muted">
            This page may have wandered away, or it may never have been written.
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
