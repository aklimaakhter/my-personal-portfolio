"use client";

/* eslint-disable react/no-unescaped-entities */
import SectionHeading from "@/components/Helper/SectionHeading";
import { highlights, stats } from "@/public/data";
import Image from "next/image";
import { motion } from "framer-motion";

const About = () => {
    return (
        <div className="pb-12 pt-4 md:pb-16 md:pt-6">
            {/* Section Heading */}
            <SectionHeading
                title_1="About"
                title_2="Me"
                description="Get to know the developer behind the code"
            />

            <div className="mx-auto grid w-[80%] items-center gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
                {/* Image */}
                <motion.div
                    initial={{ opacity: 0, x: -24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="w-full"
                >
                    <div className="overflow-hidden rounded-2xl border border-teal-500/20 bg-white/5 p-2 transition-colors hover:border-cyan-400 hover:shadow-lg hover:shadow-teal-500/20">
                        <Image
                            src="/images/user-1.png"
                            alt="Aklima Akhter"
                            width={700}
                            height={700}
                            className="aspect-[4/5] max-h-[520px] w-full rounded-xl object-cover object-top"
                        />
                    </div>
                </motion.div>

                {/* Content */}
                <motion.div
                    initial={{ opacity: 0, x: 24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.15 }}
                    className="space-y-6"
                >

                    <h3 className="bg-gradient-to-r from-teal-300 to-cyan-400 bg-clip-text text-2xl font-semibold text-transparent md:text-3xl">
                        A passionate developer who loves to create
                    </h3>
                    <p className="leading-relaxed text-cyan-50/80">
                        I'm a full-stack web developer who builds fast, responsive web applications, from clean user interfaces to secure backend APIs. My journey started with curiosity about how websites work, and it has grown into a passion for creating seamless, user-focused digital experiences.
                    </p>
                    <p className="leading-relaxed text-gray-300">
                        I have completed professional training in web development and web design, and I hold a BBS and MBS from National University. I believe in continuous learning and always stay updated with the latest technologies.
                    </p>

                    {/* Highlights */}
                    <div className="grid grid-cols-1 gap-4 pt-4 sm:grid-cols-2">
                        {highlights.map((item) => (
                            <div key={item.text} className="flex items-center gap-3 text-sm">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-500/10">
                                    <item.icon className="h-5 w-5 text-cyan-400" />
                                </div>
                                <span className="text-cyan-100">{item.text}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Stats */}
            <div className="mx-auto mt-16 w-[80%]">
                <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.08 }}
                            whileHover={{ y: -6 }}
                            className="rounded-xl border border-teal-500/20 bg-white/5 p-6 text-center transition-colors hover:border-cyan-400 hover:shadow-lg hover:shadow-teal-500/20"
                        >
                            <div className="mb-2 text-3xl font-bold text-cyan-400 md:text-4xl">
                                {stat.value}
                            </div>
                            <div className="text-sm text-gray-200">{stat.label}</div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default About;