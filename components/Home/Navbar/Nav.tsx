"use client";

import Link from "next/link";
import Logo from "../../Helper/Logo";
import { Navlinks } from "@/Constant/Constant";
import { Download, MenuIcon } from "lucide-react";
// import ThemeToggler from "../../Helper/ThemeToggler";
import { useEffect, useState } from "react";
import { getId, useActiveSection } from "@/components/hooks/useActiveSection";


type Props = {
  openNav: () => void;
};

const ids = Navlinks.map((l) => getId(l.href));

const Nav = ({ openNav }: Props) => {
  const [navBg, setNavBg] = useState(false);
  const [active, setActive] = useActiveSection(ids);

  useEffect(() => {
    const handler = () => setNavBg(window.scrollY >= 90);
    handler();
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header
      className={`fixed top-0 z-[100] h-20 w-full transition-all duration-200 ${
        navBg
          ? "border-b border-green-500/20 bg-black/80 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-full w-[90%] items-center justify-between xl:w-[80%]">
        <Logo />

        <nav className="hidden items-center gap-2 lg:flex">
          {Navlinks.map((link, index) => {
            const id = getId(link.href);
            const isActive = active === id;
            return (
              <Link
                key={index}
                href={link.href}
                onClick={() => setActive(id)}
                className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-200 ${
                  isActive
                    ? "bg-green-500/15 text-green-400"
                    : "text-gray-300 hover:text-green-400"
                }`}
              >
                {link.name}
                <span
                  className={`absolute bottom-0.5 left-1/2 h-0.5 -translate-x-1/2 rounded-full bg-green-400 transition-all duration-300 ${
                    isActive ? "w-5" : "w-0"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center space-x-4">
          {/* <a
            href="/Aklima-Akhter-CV.pdf"
            download
            className="inline-flex items-center justify-center rounded-md bg-green-600 px-6 py-3 text-sm font-bold text-white transition-colors duration-300 hover:bg-green-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-300 sm:px-8"
          >
            <Download className="mr-2 h-4 w-4" />
            Download CV
          </a> */}

          <a
  href="/Aklima-Akhter-CV.pdf"
  download
  className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-green-400/50 bg-green-400/10 px-5 py-2 text-sm font-semibold text-green-400 transition-colors hover:bg-green-400 hover:text-green-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-400"
>
  <Download className="size-4" />
  Download CV
</a>

          {/* <ThemeToggler /> */}

          <MenuIcon
            onClick={openNav}
            className="h-8 w-8 cursor-pointer text-white lg:hidden"
          />
        </div>
      </div>
    </header>
  );
};

export default Nav;