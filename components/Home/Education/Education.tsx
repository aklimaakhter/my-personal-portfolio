"use client";

import SectionHeading from "@/components/Helper/SectionHeading";
import { educations } from "@/public/data";
import { motion } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";

const Education = () => {
  return (
    <div className="py-12 md:py-16">
      <SectionHeading
        title_1="Experience &"
        title_2="Education"
        description="My professional journey and academic background"
      />

      <div className="relative mx-auto w-[80%] max-w-5xl">
        {/* timeline line */}
        <div className="absolute bottom-0 left-4 top-0 w-px bg-gradient-to-b from-cyan-400 to-teal-900 md:left-1/2 md:-translate-x-1/2" />

        {educations.map((item, index) => {
          const isLeft = index % 2 === 1;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className={`relative mb-10 flex last:mb-0 md:items-start ${
                isLeft ? "md:justify-start" : "md:justify-end"
              }`}
            >
              {/* timeline node */}
              <div className="absolute left-4 top-6 z-10 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border-2 border-cyan-400 bg-black md:left-1/2">
                {item.type === "work" ? (
                  <Briefcase className="h-4 w-4 text-cyan-400" />
                ) : (
                  <GraduationCap className="h-4 w-4 text-cyan-400" />
                )}
              </div>

              {/* card */}
              <div className="ml-12 w-full md:ml-0 md:w-[calc(50%-2.5rem)]">
                <div className="rounded-2xl border border-teal-500/20 bg-white/5 p-6 transition-colors hover:border-cyan-400 hover:shadow-lg hover:shadow-teal-500/20">
                  <span className="inline-block rounded-full bg-teal-500/10 px-3 py-1 text-sm font-medium text-cyan-400">
                    {item.period}
                  </span>
                  <h3 className="mb-1 mt-3 text-xl font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mb-3 text-sm font-medium text-teal-400">
                    {item.company}
                  </p>
                  <p className="mb-4 text-sm leading-relaxed text-gray-400">
                    {item.description}
                  </p>

                  {/* technology tags */}
                  <div className="flex flex-wrap gap-2">
                    {item.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-teal-500/30 bg-teal-500/10 px-3 py-1 text-xs font-medium text-cyan-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default Education;