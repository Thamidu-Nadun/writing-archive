"use client";

import {
  ArrowLeft,
  LayoutDashboard,
  LibraryBig,
  Menu,
  Music2,
  PenLine,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

function SideBar({
  isSideBarOpen,
  setIsSideBarOpen,
}: {
  isSideBarOpen: boolean;
  setIsSideBarOpen: (isOpen: boolean) => void;
}) {
  const pathname = usePathname();

  const links = [
    { name: "Overview", Icon: LayoutDashboard, path: "/studio" },
    { name: "Works", Icon: LibraryBig, path: "/studio/works" },
    { name: "Poems", Icon: LibraryBig, path: "/poems" },
    { name: "Music", Icon: Music2, path: "/music" },
    { name: "Writing", Icon: PenLine, path: "/writing" },
  ];

  return (
    <aside
      aria-label="Studio navigation"
      className={`${
        isSideBarOpen ? "w-64" : "w-20"
      } fixed inset-y-0 left-0 z-50 h-screen border-r border-zinc-200 bg-white transition-[width] duration-300 ease-in-out`}
    >
      <div className="flex h-full flex-col px-3 py-4">
        <div
          className={`flex h-12 items-center ${
            isSideBarOpen ? "justify-between px-2" : "justify-center"
          }`}
        >
          {isSideBarOpen && (
            <Link
              href="/"
              className="font-cormorant text-2xl text-zinc-900"
              aria-label="Go to unsaid home"
            >
              unsaid.
            </Link>
          )}

          <button
            type="button"
            onClick={() => setIsSideBarOpen(!isSideBarOpen)}
            className="flex size-9 items-center justify-center rounded-md text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
            aria-label={isSideBarOpen ? "Collapse sidebar" : "Expand sidebar"}
          >
            <Menu size={20} aria-hidden="true" />
          </button>
        </div>

        {isSideBarOpen && (
          <p className="px-3 pb-2 pt-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-400">
            Studio
          </p>
        )}

        <nav className="mt-1">
          <ul className="flex flex-col gap-1">
            {links.map((link) => {
              const isActive =
                link.path === "/studio"
                  ? pathname === "/studio"
                  : pathname === link.path ||
                    pathname.startsWith(`${link.path}/`);

              return (
                <li key={link.path}>
                  <Link
                    href={link.path}
                    title={!isSideBarOpen ? link.name : undefined}
                    aria-current={isActive ? "page" : undefined}
                    className={`${
                      isActive
                        ? "bg-zinc-900 text-white"
                        : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900"
                    } ${
                      isSideBarOpen ? "px-3" : "justify-center px-0"
                    } flex h-11 items-center gap-3 rounded-lg text-sm font-medium transition-colors`}
                  >
                    <link.Icon size={18} aria-hidden="true" />
                    {isSideBarOpen && <span>{link.name}</span>}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="mt-auto border-t border-zinc-200 pt-3">
          <Link
            href="/"
            title={!isSideBarOpen ? "Back to archive" : undefined}
            className={`flex h-11 items-center gap-3 rounded-lg text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 ${
              isSideBarOpen ? "px-3" : "justify-center px-0"
            }`}
          >
            <ArrowLeft size={18} aria-hidden="true" />
            {isSideBarOpen && <span>Back to archive</span>}
          </Link>
        </div>
      </div>
    </aside>
  );
}

export default SideBar;
