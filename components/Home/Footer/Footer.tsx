import Logo from '@/components/Helper/Logo'
import { footerSocialLinks } from '@/public/data'
import { Heart } from 'lucide-react'
import React from 'react'

const Footer = () => {
    return (
        <footer className='bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700'>
            <div className='max-w-6xl mx-auto px-6 py-12'>
                <div className='flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-gray-200 dark:border-gray-700'>
                    {/* logo */}
                    
                    <h2 className='text-2xl font-bold text-indigo-600'><Logo></Logo></h2>

                    {/* social links */}
                    <div className='flex gap-3'>
                        {footerSocialLinks.map((social, index) => {
                            const isMail = social.href.startsWith('mailto:')
                            return (
                                <a
                                    key={index}
                                    href={social.href}
                                    target={isMail ? undefined : '_blank'}
                                    rel={isMail ? undefined : 'noopener noreferrer'}
                                    aria-label={social.label}
                                    className='w-10 h-10 flex items-center justify-center rounded-lg bg-white dark:bg-gray-700 shadow-md text-gray-600 dark:text-gray-300 hover:text-blue-500 hover:scale-105 transition-all duration-300'
                                >
                                    <social.icon className='w-5 h-5' />
                                </a>
                            )
                        })}
                    </div>

                    {/* made with love */}
                    <p className='flex items-center gap-1 text-muted-foreground text-sm'>
                        Made with
                        <Heart className='w-4 h-4 text-red-500 fill-red-500' />
                        by Aklima Akter
                    </p>
                </div>

                {/* copyright */}
                <p className='text-center text-muted-foreground text-sm pt-8'>
                    &copy; {new Date().getFullYear()} All rights reserved.
                </p>
            </div>
        </footer>
    )
}

export default Footer