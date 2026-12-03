import React from 'react'
import Hero from './Hero/Hero'
import About from './About/About'

const Home = () => {
  return (
    <div className='overflow-hidden h-[2000px]'>
        <Hero/>
        <About/>
    </div>
  )
}

export default Home