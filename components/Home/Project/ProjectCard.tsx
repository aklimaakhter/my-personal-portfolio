"use client";
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import Image from 'next/image';
import { FaGithubAlt } from 'react-icons/fa6';

type Props = {
    title: string;
    description: string;
    image: string;
    techStack: string[];
    demoUrl?: string;
    githubUrl?: string;
}

const ProjectCard = ({ title, description, image, techStack, demoUrl, githubUrl }: Props) => {
    return (
        <motion.div
            whileHover={{ y: -6 }}
            transition={{ duration: 0.3 }}
            className='group flex h-full flex-col overflow-hidden rounded-2xl border border-green-500/20 bg-white/5 transition-colors hover:border-green-400 hover:shadow-lg hover:shadow-green-500/20'
        >
            {/* Image */}
            <div className='relative h-48 overflow-hidden'>
                <Image
                    src={image}
                    alt={title}
                    width={600}
                    height={400}
                    className='h-full w-full object-cover transition-transform duration-500 group-hover:scale-105'
                />
                <div className='absolute inset-0 bg-gradient-to-t from-black/60 to-transparent' />
            </div>

            {/* Content */}
            <div className='flex flex-1 flex-col p-6'>
                <h3 className='mb-2 text-xl font-semibold text-white transition-colors group-hover:text-green-400'>
                    {title}
                </h3>
                <p className='mb-4 line-clamp-3 text-sm text-gray-400'>
                    {description}
                </p>

                {/* Tech stack */}
                <div className='mb-6 flex flex-wrap gap-2'>
                    {techStack.map((tech) => (
                        <span
                            key={tech}
                            className='rounded-full border border-green-500/30 bg-green-500/10 px-3 py-1 text-xs font-medium text-green-400'
                        >
                            {tech}
                        </span>
                    ))}
                </div>

                {/* Buttons: mt-auto দিয়ে সব কার্ডে একই লাইনে */}
                <div className='mt-auto flex gap-3'>
                    {demoUrl && (
                        <Button
                            size="sm"
                            nativeButton={false}
                            className='flex-1 bg-green-700 text-white hover:bg-green-500'
                            render={<a href={demoUrl} target='_blank' rel='noopener noreferrer' />}
                        >
                            <ExternalLink className='mr-2 h-4 w-4' />
                            Live Demo
                        </Button>
                    )}
                    {githubUrl && (
                        <Button
                            variant="outline"
                            size="sm"
                            nativeButton={false}
                            className='flex-1 border-green-500/40 bg-transparent text-green-400 hover:bg-green-500/10 hover:text-green-300'
                            render={<a href={githubUrl} target='_blank' rel='noopener noreferrer' />}
                        >
                            <FaGithubAlt className='mr-2 h-4 w-4' />
                            Github
                        </Button>
                    )}
                </div>
            </div>
        </motion.div>
    )
}

export default ProjectCard