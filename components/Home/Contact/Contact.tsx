'use client'
/* eslint-disable react/no-unescaped-entities */
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import SectionHeading from '@/components/Helper/SectionHeading'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { contactInfo, socialLinks } from '@/public/data'
import { Send } from 'lucide-react'

const ACCESS_KEY = 'c8f655be-53f2-4360-ba4e-89421dbfec6a'

const inputStyle =
    'border-teal-500/20 bg-white/5 text-white placeholder:text-gray-500 focus-visible:border-cyan-400 focus-visible:ring-teal-500/30'

const Contact = () => {
    const [loading, setLoading] = useState(false)
    const [status, setStatus] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        const form = e.currentTarget
        const formData = new FormData(form)
        formData.append('access_key', ACCESS_KEY)
        formData.append('from_name', `${formData.get('name')} `)
        formData.set('subject', `New message from ${formData.get('name')}: ${formData.get('subject')}`)

        setLoading(true)
        setStatus(null)
        try {
            const res = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                body: formData,
            })
            const result = await res.json()
            if (!result.success) throw new Error(result.message)

            setStatus({ type: 'success', text: "Message sent! I'll get back to you soon." })
            form.reset()
        } catch {
            setStatus({
                type: 'error',
                text: 'Something went wrong. Please try again or email me directly.',
            })
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        if (!status) return
        const timer = setTimeout(() => setStatus(null), 5000)
        return () => clearTimeout(timer)
    }, [status])

    return (
        <div className='py-12 md:py-16'>
            <SectionHeading
                title_1="Get In"
                title_2="Touch"
                description="Have a project in mind or just want to say hi? I'd love to hear from you."
            />
            <div className='mx-auto w-[80%] lg:w-[70%]'>
                <div className='grid gap-12 lg:grid-cols-2'>
                    {/* contact info */}
                    <motion.div
                        initial={{ opacity: 0, x: -24 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <div className='space-y-8'>
                            <div>
                                <h3 className='mb-4 text-2xl font-semibold text-white'>Let's talk</h3>
                                <p className='text-gray-400'>
                                    I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
                                </p>
                            </div>
                            <div className='space-y-4'>
                                {contactInfo.map((item) => (
                                    <a
                                        href={item.href}
                                        key={item.label}
                                        target='_blank'
                                        rel='noopener noreferrer'
                                        className='group flex items-center gap-4 rounded-xl border border-teal-500/20 bg-white/5 p-4 transition-colors hover:border-cyan-400 hover:shadow-lg hover:shadow-teal-500/20'
                                    >
                                        <div className='flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-teal-500/10 transition-colors group-hover:bg-teal-500/20'>
                                            <item.icon className='h-5 w-5 text-cyan-400' />
                                        </div>
                                        <div className='min-w-0'>
                                            <p className='text-sm text-gray-400'>{item.label}</p>
                                            <p className='break-words font-medium text-white'>{item.value}</p>
                                        </div>
                                    </a>
                                ))}
                            </div>
                            {/* social icons */}
                            <div>
                                <h4 className='mb-4 text-lg font-medium text-white'>Follow Me</h4>
                                <div className='flex gap-3'>
                                    {socialLinks.map((link) => (
                                        <a
                                            href={link.href}
                                            key={link.label}
                                            target='_blank'
                                            rel='noopener noreferrer'
                                            aria-label={link.label}
                                            className='flex h-12 w-12 items-center justify-center rounded-xl border border-teal-500/20 bg-white/5 text-cyan-400 transition-colors hover:border-cyan-400 hover:bg-teal-500/10'
                                        >
                                            <link.icon className='h-5 w-5' />
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* contact form */}
                    <motion.div
                        initial={{ opacity: 0, x: 24 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.15 }}
                    >
                        <form
                            onSubmit={handleSubmit}
                            className='space-y-6 rounded-2xl border border-teal-500/20 bg-white/5 p-8'
                        >
                            {/* spam protection (hidden) */}
                            <input type='checkbox' name='botcheck' className='hidden' tabIndex={-1} autoComplete='off' />

                            <div className='grid gap-4 sm:grid-cols-2'>
                                <div className='space-y-2'>
                                    <label htmlFor='name' className='text-sm font-medium text-gray-200'>
                                        Name
                                    </label>
                                    <Input id='name' name='name' placeholder='John Smith' required className={inputStyle} />
                                </div>
                                <div className='space-y-2'>
                                    <label htmlFor='email' className='text-sm font-medium text-gray-200'>
                                        Email
                                    </label>
                                    <Input id='email' name='email' type='email' placeholder='john@example.com' required className={inputStyle} />
                                </div>
                            </div>
                            <div className='space-y-2'>
                                <label htmlFor='subject' className='text-sm font-medium text-gray-200'>
                                    Subject
                                </label>
                                <Input id='subject' name='subject' placeholder='Project Inquiry' required className={inputStyle} />
                            </div>
                            <div className='space-y-2'>
                                <label htmlFor='message' className='text-sm font-medium text-gray-200'>
                                    Message
                                </label>
                                <Textarea
                                    id='message'
                                    name='message'
                                    placeholder='Tell me about your project...'
                                    rows={5}
                                    required
                                    className={`${inputStyle} h-40`}
                                />
                            </div>
                            <Button
                                type='submit'
                                size={'lg'}
                                disabled={loading}
                                className='w-full cursor-pointer bg-teal-500 text-black hover:bg-cyan-400'
                            >
                                <Send className='mr-2 h-4 w-4' />
                                {loading ? 'Sending...' : 'Send Message'}
                            </Button>

                            {status && (
                                <p
                                    className={
                                        status.type === 'success'
                                            ? 'text-sm text-cyan-400'
                                            : 'text-sm text-red-400'
                                    }
                                >
                                    {status.text}
                                </p>
                            )}
                        </form>
                    </motion.div>
                </div>
            </div>
        </div>
    )
}

export default Contact