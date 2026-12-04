// import { ThemeProvider } from 'next-themes'
// import React, { ReactNode } from 'react'

// const Provider = ({children}:{children:ReactNode}) => {
  
//   return <ThemeProvider attribute="class" enableSystem defaultTheme="system">
//     {children}
//   </ThemeProvider>
// }

// export default Provider


"use client"

import React, { useEffect } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'
import { ThemeProvider } from 'next-themes'

const Provider = ({ children }: { children: React.ReactNode }) => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: 'ease',
      once: true,
      offset: 80,
    })

    const refresh = () => AOS.refreshHard()
    const timer = setTimeout(refresh, 500)
    window.addEventListener('load', refresh)

    return () => {
      clearTimeout(timer)
      window.removeEventListener('load', refresh)
    }
  }, [])

  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
      {children}
    </ThemeProvider>
  )
}

export default Provider