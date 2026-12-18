import About from "@/components/Home/About/About"
import Contact from "@/components/Home/Contact/Contact"
import Education from "@/components/Home/Education/Education"
import Hero from "@/components/Home/Hero/Hero"
import Project from "@/components/Home/Project/Project"
import Skills from "@/components/Home/Skills/Skills"

const Home = () => {
  return (
    <div>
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