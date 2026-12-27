import Link from "next/link";
import { Dancing_Script } from "next/font/google";

const script = Dancing_Script({ subsets: ["latin"], weight: "700" });

export default function Logo() {
  return (
    <Link
      href="/"
      aria-label="Aklima home"
      className="group relative inline-block rounded-md px-1 pb-2 focus-visible:outline-2 focus-visible:outline-cyan-300"
    >
      <span
        className={`${script.className} bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text pr-2 text-4xl leading-none text-transparent`}
      >
        Aklima
      </span>

      <svg
        viewBox="0 0 120 12"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 h-2.5 w-full fill-none stroke-teal-400"
        aria-hidden="true"
      >
        <path
          d="M3 8C35 2 75 2 117 5"
          strokeWidth="2.5"
          strokeLinecap="round"
          className="opacity-70 transition-opacity group-hover:opacity-100"
        />
      </svg>
    </Link>
  );
}