import Hero from './Hero/Hero'
import About from './About/About'
import Project from './Project/Project'
import Skills from './Skills/Skills'
import Education from './Education/Education'
import Contact from './Contact/Contact'
import AnimatedBackground from '../Helper/AnimatedBackground'

const Home = () => {
  return (
    <div className="relative">
      <AnimatedBackground />
      <section id="home"><Hero /></section>
      <section id="about"><About /></section>
      <section id="projects"><Project /></section>
      <section id="skills"><Skills /></section>
      <section id="education"><Education /></section>
      <section id="contact"><Contact /></section>
    </div>
  )
}

export default Home
