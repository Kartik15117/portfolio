import { MotionConfig } from 'framer-motion';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { About } from './components/sections/About';
import { Achievements } from './components/sections/Achievements';
import { CodingProfiles } from './components/sections/CodingProfiles';
import { Contact } from './components/sections/Contact';
import { Education } from './components/sections/Education';
import { Experience } from './components/sections/Experience';
import { Hero } from './components/sections/Hero';
import { Projects } from './components/sections/Projects';
import { ResumeSection } from './components/sections/ResumeSection';
import { Skills } from './components/sections/Skills';
export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#main-content">
        Skip to content
      </a>
      <Navbar />
      <main className="wrap" id="main-content" tabIndex={-1}>
        <Hero />
        <Projects />
        <section className="split" id="about" tabIndex={-1}>
          <h2>About Me</h2>
          <About />
        </section>
        <section className="split" id="skills" tabIndex={-1}>
          <h2>Technical Skills</h2>
          <Skills />
        </section>
        <section className="split" id="experience" tabIndex={-1}>
          <h2>Experience & Leadership</h2>
          <Experience />
        </section>
        <section className="split" id="profiles" tabIndex={-1}>
          <h2>Coding Profiles</h2>
          <CodingProfiles />
        </section>
        <section className="split" id="education" tabIndex={-1}>
          <h2>Education</h2>
          <Education />
        </section>
        <section className="split" id="achievements" tabIndex={-1}>
          <h2>Certifications & Activities</h2>
          <Achievements />
        </section>
        <section className="split" id="resume" tabIndex={-1}>
          <h2>Resume</h2>
          <ResumeSection />
        </section>
        <section className="split" id="contact" tabIndex={-1}>
          <h2>Contact</h2>
          <Contact />
        </section>
      </main>
      <Footer />
    </MotionConfig>
  );
}
