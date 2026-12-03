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

const Provider = ({ children }: { children: React.ReactNode }) => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: "ease",
      once: true,
      anchorPlacement: "top-bottom",
    })
  }, [])

  return <>{children}</>
}

export default Provider