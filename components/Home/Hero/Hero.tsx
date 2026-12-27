"use client";

/* eslint-disable react/no-unescaped-entities */
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { FolderOpen } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { TypeAnimation } from "react-type-animation";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay },
});

const Hero = () => {
  return (
    <section className="relative flex items-center justify-center overflow-hidden px-6 pb-8 pt-32 md:pb-10 md:pt-40">
      {/* soft teal glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 rounded-full bg-teal-500/10 blur-3xl md:h-96 md:w-96" />

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        {/* badge */}
        <motion.div {...fadeUp(0)} className="mb-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-teal-500/30 bg-teal-500/10 px-4 py-1.5 text-sm text-cyan-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
            </span>
            Available for opportunities
          </span>
        </motion.div>

        {/* title */}
        <motion.h1
          {...fadeUp(0.1)}
          className="mb-6 text-4xl font-bold text-white sm:text-5xl md:text-6xl lg:text-7xl"
        >
          Hi, I'm{" "}
          <span className="bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent">
            Aklima Akhter
          </span>
        </motion.h1>

        {/* typewriter */}
        <motion.div
          {...fadeUp(0.2)}
          className="mb-6 min-h-[2.5rem] text-xl font-semibold text-cyan-100 sm:text-2xl md:text-3xl"
        >
          <TypeAnimation
            sequence={[
              "Full-Stack Web Developer", 2000,
              "Next.js & React Developer", 2000,
              "Node.js & Express Developer", 2000,
            ]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
            className="font-mono"
          />
        </motion.div>

        {/* description */}
        <motion.p
          {...fadeUp(0.3)}
          className="mx-auto mb-10 max-w-2xl text-base text-gray-400 md:text-lg"
        >
          I build fast, responsive web apps, from clean interfaces to secure backend APIs.
        </motion.p>

        {/* buttons */}
        <motion.div
          {...fadeUp(0.4)}
          className="flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Button
            size="lg"
            nativeButton={false}
            render={
              <a
                href="https://github.com/aklimaakhter"
                target="_blank"
                rel="noopener noreferrer"
              />
            }
            className="w-fit bg-teal-500 text-black hover:bg-cyan-400"
          >
            <FaGithub className="mr-2 h-5 w-5" />
            Github
          </Button>
          <Button
            size="lg"
            variant="outline"
            nativeButton={false}
            render={<a href="#projects" />}
            className="w-fit border-teal-500/40 bg-transparent text-cyan-400 hover:bg-teal-500/10 hover:text-cyan-300"
          >
            <FolderOpen className="mr-2 h-5 w-5" />
            View Projects
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;