// import { CodeSquareIcon } from "lucide-react";

// const Logo = () => {
//   return (
//     <div className="flex items-center space-x-2">
//       <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-500">
//         <CodeSquareIcon className="h-6 w-6 text-white" />
//       </div>
//       <h1 className="hidden font-bold text-white sm:block sm:text-xl md:text-2xl">
//         <span className="text-green-400">A</span>klima<span className="text-green-400">.</span>
//       </h1>
//     </div>
//   );
// };

// export default Logo;

import Link from "next/link";
import { Dancing_Script } from "next/font/google";

const script = Dancing_Script({ subsets: ["latin"], weight: "700" });

export default function Logo() {
  return (
    <Link
      href="/"
      aria-label="Aklima home"
      className="group relative inline-block rounded-md px-1 pb-2 focus-visible:outline-2 focus-visible:outline-emerald-300"
    >
      <span className={`${script.className} pr-2 text-4xl leading-none text-green-400`}>
  Aklima
</span>

      <svg
        viewBox="0 0 120 12"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 h-2.5 w-full fill-none stroke-green-400"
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