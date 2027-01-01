import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Cormorant, Lora, Abhaya_Libre } from "next/font/google";
import "../globals.css";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import TransitionProvider from "../../providers/TransitionProvider";
import { Suspense } from "react";
import GlobalClick from "@/src/components/GlobalClick/GlobalClick";

// const cormorant = Cormorant({
//   subsets: ["latin"],
//   weight: ["400", "500", "600", "700"],
//   variable: "--font-cormorant",
//   style: ["normal", "italic"],
//   display: "swap",
// });

// const lora = Lora({
//   subsets: ["latin"],
//   weight: ["400", "500", "600", "700"],
//   variable: "--font-lora",
//   display: "swap",
// });

// const abhayaLibre = Abhaya_Libre({
//   subsets: ["sinhala"],
//   weight: ["400", "500", "600", "700"],
//   variable: "--font-sinhala",
//   display: "swap",
// });

// export const metadata: Metadata = {
//   title: {
//     default: "unsaid. — Words that found their way here",
//     template: "%s — unsaid.",
//   },
//   description:
//     "A personal collection of poems, melodies, stories, and thoughts by Thamidu Nadun.",
//   openGraph: {
//     title: "unsaid. — Words that found their way here",
//     description: "A personal collection by Thamidu Nadun.",
//     type: "website",
//   },
// };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // <html
    //   lang="en"
    //   className={`${cormorant.variable} ${lora.variable} ${abhayaLibre.variable} h-full antialiased`}
    // >
    <body className="min-h-screen flex flex-col">
      {/* <GlobalClick /> */}
      <TransitionProvider>
        <Suspense fallback={null}>
          <Navbar />
        </Suspense>
        {children}
        <Footer />
      </TransitionProvider>
    </body>
    // </html>
  );
}
