"use client";
import { useEffect, useState } from "react";


export const getId = (href: string) => {
  const hash = href.split("#")[1];
  if (hash) return hash;
  const clean = href.replace(/^\//, "");
  return clean === "" ? "home" : clean;
};

export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0] ?? "home");
  const key = ids.join(",");

  useEffect(() => {
    const list = key.split(",");

    const update = () => {
      
      if (window.scrollY < 100) {
        setActive(list[0]);
        return;
      }
      
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4
      ) {
        setActive(list[list.length - 1]);
        return;
      }
      
      const line = 140;
      let current = list[0];
      for (const id of list) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [key]);

  return [active, setActive] as const;
}