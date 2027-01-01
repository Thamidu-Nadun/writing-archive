import StudioClientLayout from "./studioClient";
import "../../globals.css";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Overview — Studio",
    template: "%s — Studio",
  },
};

export default function StudioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <body>
      <StudioClientLayout>
        <header className="h-16 border-b border-zinc-200 bg-white/90 px-6 py-4 md:px-10">
          <p className="text-sm font-medium text-zinc-500">Studio</p>
        </header>
        <div className="min-h-[calc(100vh-4rem)] px-6 py-8 md:px-10 lg:px-12">
          {children}
        </div>
      </StudioClientLayout>
    </body>
  );
}
