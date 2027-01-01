import { Abhaya_Libre, Cormorant, Lora } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const cormorant = Cormorant({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  style: ["normal", "italic"],
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-lora",
  display: "swap",
});

const abhayaLibre = Abhaya_Libre({
  subsets: ["sinhala"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sinhala",
  display: "swap",
});

export default function GlobalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const umamiUrl =
    process.env.NEXT_PUBLIC_UMAMI_URL ??
    "https://umami-two-kappa-41.vercel.app/script.js";
  const umamiWebsiteId =
    process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID ??
    "2a1d787f-1d8a-47ed-953d-2f89276fdfa2";

  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${lora.variable} ${abhayaLibre.variable} h-full antialiased`}
    >
      <body className="min-h-screen">
        {children}

        {/* <Script
          defer
          src={umamiUrl}
          data-website-id={umamiWebsiteId}
          strategy="afterInteractive"
        /> */}
      </body>
    </html>
  );
}
