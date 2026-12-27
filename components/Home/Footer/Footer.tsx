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

const headingStyle = 'mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400'
const linkStyle = 'text-gray-300 transition-colors hover:text-cyan-400'

const Footer = () => {
    const elsewhere = footerSocialLinks.filter((s) => !s.href.startsWith('mailto:'))

    return (
        <footer className='overflow-hidden border-t border-teal-500/20'>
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
                        <h4 className={headingStyle}>Sections</h4>
                        <ul className='space-y-3'>
                            {sections.map((s) => (
                                <li key={s.name}>
                                    <a href={s.href} className={linkStyle}>{s.name}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className={headingStyle}>Elsewhere</h4>
                        <ul className='space-y-3'>
                            {elsewhere.map((s) => (
                                <li key={s.label}>
                                    <a href={s.href} target='_blank' rel='noopener noreferrer' className={linkStyle}>
                                        {s.label}
                                    </a>
                                </li>
                            ))}
                            <li>
                                <a href='mailto:aklima00191@gmail.com' className={linkStyle}>Email</a>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h4 className={headingStyle}>Files</h4>
                        <ul className='space-y-3'>
                            <li>
                                <a href='/Aklima-Akhter-CV.pdf' download className={linkStyle}>
                                    Resume 
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
                {/* bottom bar */}
                <div className='mt-8 flex flex-col items-center justify-between gap-4 border-t border-teal-500/20 py-6 text-xs uppercase tracking-[0.15em] text-gray-400 md:flex-row'>
                    <p>&copy; {new Date().getFullYear()} Aklima Akhter</p>
                    <p>Built with Next.js · Tailwind</p>
                    <a href='#home' className='inline-flex items-center gap-2 transition-colors hover:text-cyan-400'>
                        Back to top <ArrowUp className='h-3 w-3' />
                    </a>
                </div>
            </div>
        </footer>
    )
}

export default Footer