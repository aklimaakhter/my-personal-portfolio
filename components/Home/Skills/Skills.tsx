"use client";

import { skills } from "@/public/data";
import { motion } from "framer-motion";


export default function Skills() {
  return (
    <section className="bg-black py-12 md:py-16">
      <h2 className="text-center text-3xl font-bold text-white">
        Technical <span className="text-green-400">Skills</span>
      </h2>
      <p className="mt-2 text-center text-sm text-gray-400">
        Technologies I&apos;ve been working with recently
      </p>
      <div className="mx-auto mt-10 w-[80%] space-y-8">
        {skills.map((group) => (
          <div key={group.title}>
            <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-green-400">
              {/* <span className="h-2 w-2 rounded-full bg-purple-500" /> */}
              {group.title}
            </h3>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {group.items.map((s, i) => (
                <motion.div
                  key={s.name}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  whileHover={{ y: -6 }}
                  className="flex flex-col items-center gap-3 rounded-xl border border-green-500/20
                    bg-white/5 p-6 transition-colors hover:border-green-400
                    hover:shadow-lg hover:shadow-green-500/20"
                >
                  <s.icon className="text-4xl" style={{ color: s.color }} />
                  <span className="text-sm text-gray-200">{s.name}</span>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}