import { createElement, useEffect, useState } from 'react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { SiLeetcode } from 'react-icons/si'
import Navbar from './components/Navbar'
import Projects from './components/Projects'
import About from './components/About'
import Hero from './components/Hero'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Contact from './components/Contact'

const links = ['Home', 'Projects', 'About', 'Skills', 'Experience']
const social = [
  [FaGithub, 'GitHub', 'https://github.com/dharsha2005'],
  [FaLinkedin, 'LinkedIn', 'https://linkedin.com/in/dharshan-b-523468291'],
  [SiLeetcode, 'LeetCode', 'https://leetcode.com/u/Dharshanbala'],
]

export default function App() {
  const [paused, setPaused] = useState(
    () => matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [active, setActive] = useState('Home')
  useEffect(() => {
    const sections = links.map((name) =>
      document.getElementById(name.toLowerCase()),
    )
    function scroll() {
      setActive(
        links[
          sections.findLastIndex(
            (el) => el.getBoundingClientRect().top < innerHeight * 0.38,
          )
        ] || 'Home',
      )
      document.documentElement.style.setProperty(
        '--progress',
        scrollY /
          Math.max(1, document.documentElement.scrollHeight - innerHeight),
      )
    }
    const reveal = new IntersectionObserver((entries) =>
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('seen')
          reveal.unobserve(entry.target)
        }
      }),
    )
    document.querySelectorAll('.reveal').forEach((el) => reveal.observe(el))
    scroll()
    window.addEventListener('scroll', scroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', scroll)
      reveal.disconnect()
    }
  }, [])
  const profiles = (
    <div className="profiles">
      {social.map(([icon, name, url]) => (
        <a
          aria-label={name}
          key={name}
          href={url}
          target="_blank"
          rel="noreferrer"
        >
          {createElement(icon)} {name}
        </a>
      ))}
    </div>
  )
  return (
    <div className={paused ? 'paused' : 'moving'}>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <Navbar
        links={links}
        active={active}
        paused={paused}
        setPaused={setPaused}
      />
      <main id="main">
        <Hero>{profiles}</Hero>
        <Projects />
        <About />
        <Skills />
        <Experience />
        <Contact>{profiles}</Contact>
      </main>
    </div>
  )
}
