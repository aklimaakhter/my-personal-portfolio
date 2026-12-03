// "use client"

// import React, { useEffect } from 'react'
// import Hero from './Hero/Hero'
// import About from './About/About'
// import Skills from './Skills/Skills'
// import Project from './Project/Project'
// import Experience from './Experience/Experience'
// import Contact from './Contact/Contact'
// import AOS from 'aos';
// import 'aos/dist/aos.css';

// const Home = () => {
//   useEffect(()=>{
//     const initAOS = async()=>{
//       await import ("aos");
//       AOS.init({
//         duration:1000,
//         easing:"ease",
//         once:true,
//         anchorPlacement:"top-bottom"
//       });
//     };
//     initAOS();
//   },[])
//   return (
//     <div className='overflow-hidden '>
//         <Hero/>
//         <About/>
//         <Project/>
//         <Skills/>
//         <Experience/>
//         <Contact/>
//     </div>
//   )
// }

// export default Home

import React from 'react'
import Hero from './Hero/Hero'
import About from './About/About'
import Project from './Project/Project'
import Skills from './Skills/Skills'
import Experience from './Education/Education'
import Contact from './Contact/Contact'

const Home = () => {
  return (
    <div className="overflow-hidden">
      <Hero />
      <About />
      <Project />
      <Skills />
      <Experience />
      <Contact />
    </div>
  )
}

export default Home