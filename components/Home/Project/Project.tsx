import SectionHeading from '@/components/Helper/SectionHeading'
import { projects } from '@/public/data'
import React from 'react'
import ProjectCard from './ProjectCard'

const Project = () => {
    return (
        <div className='py-16 '>
            <SectionHeading title_1="Featured" title_2="Projects" description="A selection of my recent work and side projects" />
            <div className='w-[80%] mx-auto grid gap-8 md:grid-cols-2 lg:grid-cols-3'>
                {projects.map((project, index) => {
                    return (
                        <div
                            data-aos="fade-up"
                            data-aos-delay={index * 100}
                            data-aos-offset="50"
                            key={index}>
                            <ProjectCard key={project.title} {...project} />
                        </div>
                    )
                }
                )}
            </div>
        </div>
    )
}

export default Project