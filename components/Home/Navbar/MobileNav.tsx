"use client";

import { getId, useActiveSection } from "@/components/hooks/useActiveSection";
import { Navlinks } from "@/Constant/Constant";
import { X } from "lucide-react";
import Link from "next/link";

type Props = {
  showNav: boolean;
  closeNav: () => void;
};

const ids = Navlinks.map((l) => getId(l.href));

const MobileNav = ({ closeNav, showNav }: Props) => {
  const [active, setActive] = useActiveSection(ids);
  const sidebarOpenClose = showNav ? "translate-x-0" : "-translate-x-full";

  return (
    <div>
      {/* overlay */}
      <div
        onClick={closeNav}
        className={`fixed inset-0 z-[1002] h-screen w-full bg-black/60 transition-transform duration-500 ${sidebarOpenClose}`}
      />

      {/* navlinks */}
      <div
        className={`fixed top-0 left-0 z-[1050] flex h-full w-[80%] flex-col justify-center space-y-6 border-r border-teal-500/20 bg-black text-white transition-transform duration-500 sm:w-[60%] ${sidebarOpenClose}`}
      >
        {Navlinks.map((link, index) => {
          const id = getId(link.href);
          const isActive = active === id;
          return (
            <Link
              key={index}
              href={link.href}
              onClick={() => {
                setActive(id);
                closeNav();
              }}
            >
              <p
                className={`ml-12 w-fit border-b pb-1 text-[20px] transition-colors sm:text-[30px] ${
                  isActive
                    ? "border-cyan-400 text-cyan-400"
                    : "border-teal-500/30 text-gray-200 hover:text-cyan-400"
                }`}
              >
                {link.name}
              </p>
            </Link>
          );
        })}

        <X
          onClick={closeNav}
          className="absolute right-[1.4rem] top-[0.7rem] h-6 w-6 cursor-pointer text-cyan-400 sm:h-8 sm:w-8"
        />
      </div>
    </div>
  );
};

export default MobileNav;