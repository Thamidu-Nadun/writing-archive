"use client";
import { ArrowUpRight } from "lucide-react";
import { Link } from "next-transition-router";
import { Fragment, useRef, useState } from "react";

type NavItemProp = {
  name: string;
  href: string;
};

const navItems: NavItemProp[] = [
  { name: "poems", href: "/poems" },
  { name: "music", href: "/music" },
  { name: "writing", href: "/writing" },
  { name: "about", href: "/about" },
];

const getStartButton = {
  name: "Dashboard",
  href: "/dashboard",
};
function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const touchHandled = useRef(false);

  const handleTouch = () => {
    touchHandled.current = true;
    setMenuOpen(false);
  };
  const handleClick = () => {
    if (touchHandled.current) {
      touchHandled.current = false;
      return;
    }

    setMenuOpen(false);
  };

  return (
    <div>
      <nav className="bg-white px-6 md:px-12 lg:px-24 xl:px-40 py-4 flex items-center justify-between relative border-b border-zinc-200">
        <Link href="/" className="text-3xl font-cormorant text-zinc-800">
          unsaid.
        </Link>

        <div className="hidden md:flex items-center px-1 py-1 gap-2">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="px-4 py-1.5 hover:bg-zinc-50 rounded-md hover:text-zinc-700 text-sm transition-colors"
            >
              {item.name}
            </Link>
          ))}
        </div>

        <Link
          href={getStartButton.href}
          className="hidden group main-btn md:flex items-center gap-2.5 border border-zinc-800 text-sm font-medium pl-4 pr-2 py-1 rounded-md cursor-pointer"
        >
          {getStartButton.name}
          <span className="size-7 flex items-center justify-center font-bold text-zinc-700">
            <ArrowUpRight
              aria-hidden="true"
              className="size-4 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
            />
          </span>
        </Link>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col gap-1.5 cursor-pointer bg-transparent border-0 p-1"
        >
          <span
            className={`block w-6 h-0.5 bg-zinc-800 transition-transform ${menuOpen ? "rotate-45 translate-y-2" : ""}`}
          ></span>
          <span
            className={`block w-6 h-0.5 bg-zinc-800 transition-opacity ${menuOpen ? "opacity-0" : ""}`}
          ></span>
          <span
            className={`block w-6 h-0.5 bg-zinc-800 transition-transform ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`}
          ></span>
        </button>

        {menuOpen && (
          <Fragment>
            <div className="absolute top-full left-0 w-full bg-white border-t border-zinc-200 flex flex-col p-5 gap-1 md:hidden z-50">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`px-4 py-2.5 rounded-lg text-sm`}
                >
                  {item.name}
                </Link>
              ))}
              <Link
                href={getStartButton.href}
                className="group main-btn flex items-center gap-2.5 border border-zinc-800 text-sm font-medium pl-4 pr-2 py-1 rounded-md cursor-pointer mt-3 w-fit"
              >
                {getStartButton.name}
                <span className="size-7 flex items-center justify-center font-bold text-zinc-700">
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
                  />
                </span>
              </Link>
            </div>
            <div
              onClick={handleClick}
              onTouchEnd={handleTouch}
              className="fixed inset-0 top-40 bottom-0 left-0 right-0 bg-transparent z-40 md:hidden"
            />
          </Fragment>
        )}
      </nav>
    </div>
  );
}

export default Navbar;
