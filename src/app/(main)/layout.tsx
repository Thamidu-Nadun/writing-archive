import type { Metadata } from "next";
import type { ReactNode } from "react";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import TransitionProvider from "../../providers/TransitionProvider";
import { Suspense } from "react";
import GlobalClick from "@/src/components/GlobalClick/GlobalClick";

export const metadata: Metadata = {
  title: {
    default: "unsaid. — Words that found their way here",
    template: "%s — unsaid.",
  },
  description:
    "A personal collection of poems, melodies, stories, and thoughts by Thamidu Nadun.",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  ),
  openGraph: {
    title: "unsaid. — Words that found their way here",
    description: "A personal collection by Thamidu Nadun.",
    type: "website",
    images: ["/api/og"],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col">
      {/* <GlobalClick /> */}
      <TransitionProvider>
        <Suspense fallback={null}>
          <Navbar />
        </Suspense>
        {children}
        <Footer />
      </TransitionProvider>
    </div>
  );
}
