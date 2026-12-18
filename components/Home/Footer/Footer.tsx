// import Logo from '@/components/Helper/Logo'
// import { footerSocialLinks } from '@/public/data'
// import { Heart } from 'lucide-react'
// import React from 'react'

// const Footer = () => {
//     return (
//         <footer className='bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700'>
//             <div className='max-w-6xl mx-auto px-6 py-12'>
//                 <div className='flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-gray-200 dark:border-gray-700'>
//                     {/* logo */}
                    
//                     <h2 className='text-2xl font-bold text-indigo-600'><Logo></Logo></h2>

//                     {/* social links */}
//                     <div className='flex gap-3'>
//                         {footerSocialLinks.map((social, index) => {
//                             const isMail = social.href.startsWith('mailto:')
//                             return (
//                                 <a
//                                     key={index}
//                                     href={social.href}
//                                     target={isMail ? undefined : '_blank'}
//                                     rel={isMail ? undefined : 'noopener noreferrer'}
//                                     aria-label={social.label}
//                                     className='w-10 h-10 flex items-center justify-center rounded-lg bg-white dark:bg-gray-700 shadow-md text-gray-600 dark:text-gray-300 hover:text-blue-500 hover:scale-105 transition-all duration-300'
//                                 >
//                                     <social.icon className='w-5 h-5' />
//                                 </a>
//                             )
//                         })}
//                     </div>

//                     {/* made with love */}
//                     <p className='flex items-center gap-1 text-muted-foreground text-sm'>
//                         Made with
//                         <Heart className='w-4 h-4 text-red-500 fill-red-500' />
//                         by Aklima Akter
//                     </p>
//                 </div>

//                 {/* copyright */}
//                 <p className='text-center text-muted-foreground text-sm pt-8'>
//                     &copy; {new Date().getFullYear()} All rights reserved.
//                 </p>
//             </div>
//         </footer>
//     )
// }

// export default Footer
// import Logo from '@/components/Helper/Logo'
// import { footerSocialLinks } from '@/public/data'
// import { Heart } from 'lucide-react'
// import React from 'react'

// const Footer = () => {
//     return (
//         <footer className='bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700'>
//             <div className='max-w-6xl mx-auto px-6 py-12'>
//                 <div className='flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-gray-200 dark:border-gray-700'>
//                     {/* logo */}
                    
//                     <h2 className='text-2xl font-bold text-indigo-600'><Logo></Logo></h2>

//                     {/* social links */}
//                     <div className='flex gap-3'>
//                         {footerSocialLinks.map((social, index) => {
//                             const isMail = social.href.startsWith('mailto:')
//                             return (
//                                 <a
//                                     key={index}
//                                     href={social.href}
//                                     target={isMail ? undefined : '_blank'}
//                                     rel={isMail ? undefined : 'noopener noreferrer'}
//                                     aria-label={social.label}
//                                     className='w-10 h-10 flex items-center justify-center rounded-lg bg-white dark:bg-gray-700 shadow-md text-gray-600 dark:text-gray-300 hover:text-blue-500 hover:scale-105 transition-all duration-300'
//                                 >
//                                     <social.icon className='w-5 h-5' />
//                                 </a>
//                             )
//                         })}
//                     </div>

//                     {/* made with love */}
//                     <p className='flex items-center gap-1 text-green-600 text-sm'>
//                         Made with
//                         <Heart className='w-4 h-4 text-red-500 fill-red-500' />
//                         by Aklima Akter
//                     </p>
//                 </div>

//                 {/* copyright */}
//                 <p className='text-center text-green-600 text-sm pt-8 font-bold'>
//                     &copy; {new Date().getFullYear()} All rights reserved.
//                 </p>
//             </div>
//         </footer>
//     )
// }

// export default Footer


// import Logo from '@/components/Helper/Logo'
// import { footerSocialLinks } from '@/public/data'
// import { Heart } from 'lucide-react'
// import React from 'react'

// const Footer = () => {
//     return (
//         <footer className='border-t border-green-500/20 bg-black'>
//             <div className='mx-auto w-[80%] py-12'>
//                 <div className='flex flex-col items-center justify-between gap-6 border-b border-green-500/20 pb-8 md:flex-row'>
//                     {/* logo */}
//                     <Logo />

//                     {/* social links */}
//                     <div className='flex gap-3'>
//                         {footerSocialLinks.map((social, index) => {
//                             const isMail = social.href.startsWith('mailto:')
//                             return (
//                                 <a
//                                     key={index}
//                                     href={social.href}
//                                     target={isMail ? undefined : '_blank'}
//                                     rel={isMail ? undefined : 'noopener noreferrer'}
//                                     aria-label={social.label}
//                                     className='flex h-10 w-10 items-center justify-center rounded-lg border border-green-500/20 bg-white/5 text-green-400 transition-colors hover:border-green-400 hover:bg-green-500/10 hover:text-green-300'
//                                 >
//                                     <social.icon className='h-5 w-5' />
//                                 </a>
//                             )
//                         })}
//                     </div>

//                     {/* made with love */}
//                     <p className='flex items-center gap-1 text-sm text-gray-300 md:text-base'>
//                         Made with
//                         <Heart className='h-4 w-4 fill-red-500 text-red-500' />
//                         by Aklima Akhter
//                     </p>
//                 </div>

//                 {/* copyright */}
//                 <p className='pt-8 text-center text-sm text-gray-300 md:text-base'>
//                     &copy; {new Date().getFullYear()} All rights reserved.
//                 </p>
//             </div>
//         </footer>
//     )
// }

// export default Footer

"use client";

import Logo from '@/components/Helper/Logo'
import { footerSocialLinks } from '@/public/data'
import { ArrowUp } from 'lucide-react'
import React from 'react'

const sections = [
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
]

const Footer = () => {
    const elsewhere = footerSocialLinks.filter((s) => !s.href.startsWith('mailto:'))

    return (
        <footer className='overflow-hidden border-t border-green-500/20 bg-black'>
            <div className='mx-auto w-[80%] pt-16'>
                {/* top: logo + link columns */}
                <div className='grid gap-12 md:grid-cols-[1.5fr_1fr_1fr_1fr]'>
                    <div>
                        <Logo />
                        <p className='mt-4 max-w-xs text-sm text-gray-400'>
                            Full-stack web developer building fast, responsive web apps.
                        </p>
                    </div>

                    <div>
                        <h4 className='mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-green-400'>
                            Sections
                        </h4>
                        <ul className='space-y-3'>
                            {sections.map((s) => (
                                <li key={s.name}>
                                    <a href={s.href} className='text-gray-300 transition-colors hover:text-green-400'>
                                        {s.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className='mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-green-400'>
                            Elsewhere
                        </h4>
                        <ul className='space-y-3'>
                            {elsewhere.map((s) => (
                                <li key={s.label}>
                                    <a
                                        href={s.href}
                                        target='_blank'
                                        rel='noopener noreferrer'
                                        className='text-gray-300 transition-colors hover:text-green-400'
                                    >
                                        {s.label}
                                    </a>
                                </li>
                            ))}
                            <li>
                                <a
                                    href='mailto:aklima00191@gmail.com'
                                    className='text-gray-300 transition-colors hover:text-green-400'
                                >
                                    Email
                                </a>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h4 className='mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-green-400'>
                            Files
                        </h4>
                        <ul className='space-y-3'>
                            <li>
                                <a
                                    href='/Aklima-Akhter-CV.pdf'
                                    download
                                    className='text-gray-300 transition-colors hover:text-green-400'
                                >
                                    Resume (PDF)
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
                {/* bottom bar */}
                <div className='mt-8 flex flex-col items-center justify-between gap-4 border-t border-green-500/20 py-6 text-xs uppercase tracking-[0.15em] text-gray-400 md:flex-row'>
                    <p>&copy; {new Date().getFullYear()} Aklima Akhter</p>
                    <p>Built with Next.js · Tailwind</p>
                    <a
                        href='#home'
                        className='inline-flex items-center gap-2 transition-colors hover:text-green-400'
                    >
                        Back to top <ArrowUp className='h-3 w-3' />
                    </a>
                </div>
            </div>
        </footer>
    )
}

export default Footer