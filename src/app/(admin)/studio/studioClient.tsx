"use client";

import { useEffect, useState } from "react";
import SideBar from "@/src/components/SideBar/SideBar";

export default function StudioClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isSideBarOpen, setIsSideBarOpen] = useState(true);

  useEffect(() => {
    const syncSidebarWithViewport = () => {
      setIsSideBarOpen(window.innerWidth >= 768);
    };

    syncSidebarWithViewport();
    window.addEventListener("resize", syncSidebarWithViewport);

    return () => {
      window.removeEventListener("resize", syncSidebarWithViewport);
    };
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <SideBar
        isSideBarOpen={isSideBarOpen}
        setIsSideBarOpen={setIsSideBarOpen}
      />

      <main
        className={`min-h-screen transition-[margin] duration-300 ease-in-out ${
          isSideBarOpen ? "md:ml-64" : "md:ml-20"
        }`}
      >
        {children}
      </main>
    </div>
  );
}
