import React from 'react'
import Hero from './Hero/Hero'
import About from './About/About'
import Skills from './Skills/Skills'
import Project from './Project/Project'
import Experience from './Experience/Experience'
import Contact from './Contact/Contact'

const Home = () => {
  return (
    <div className='overflow-hidden '>
        <Hero/>
        <About/>
        <Skills/>
        <Project/>
        <Experience/>
        <Contact/>
    </div>
  )
}

export default Home


// import Hero from './Hero/Hero'
// import About from './About/About'
// import Skills from './Hero/Skills/Skills'

// const Home = () => {
//   return (
//     <div>
//         <Hero/>
//         <About/>
//         <Skills/>
//     </div>
//   )
// }

// export default Home