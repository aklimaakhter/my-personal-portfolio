import { CodeSquareIcon } from "lucide-react";

const Logo = () => {
  return (
    <div className="flex items-center space-x-2">
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-500">
        <CodeSquareIcon className="h-6 w-6 text-white" />
      </div>
      <h1 className="hidden font-bold text-white sm:block sm:text-xl md:text-2xl">
        <span className="text-green-400">A</span>klima<span className="text-green-400">.</span>
      </h1>
    </div>
  );
};

export default Logo;