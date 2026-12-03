import SectionHeading from '@/components/Helper/SectionHeading'
import { projects } from '@/public/data'
import React from 'react'
import ProjectCard from './ProjectCard'

const Project = () => {
    return (
        <div className='py-16 bg-gray-100 dark:bg-gray-900'>
            <SectionHeading title_1="Featured" title_2="Projects" description="A selection of my recent work and side projects" />
            {/* <div className=' w-[80%] mx-auto'>
                {projects.map((project, index) => {
                    return (
                        <div key={index}>
                            <ProjectCard {...project}/>
                        </div>
                    )
                })}
            </div> */}
            <div className='w-[80%] mx-auto grid gap-8 md:grid-cols-2 lg:grid-cols-3'>
                {projects.map((project) => (
                    <ProjectCard key={project.title} {...project} />
                ))}
            </div>
        </div>
    )
}

export default Project