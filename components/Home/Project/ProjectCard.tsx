import Image from 'next/image';
import { title } from 'process';
import React from 'react'

type Props ={
    title:string;
    description:string;
    image:string;
    techStack:string[];
    demoUrl?:string;
    githubUrl?:string;
}
const ProjectCard = ({description, image, techStack, demoUrl, githubUrl}:Props) => {
  return (
    <div className='group relative bg-white dark:bg-gray-800 shadow-md rounded-2xl overflow-hidden'>
        {/* Image container */}
        <div className='relative h-48 overflow-hidden'>
            <Image
            src={image}
            alt={title}
            width={400}
            height={400}
            className='w-full h-full object-cover'
            />
        </div>
        {/* main content */}
        
    </div>
  )
}

export default ProjectCard