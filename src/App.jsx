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

const links = ['Home', 'Projects', 'About', 'Experience']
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
          {createElement(icon)}
        </a>
      ))}
    </div>
  )
  return (
    <div className={paused ? 'paused' : 'moving'}>
      <Navbar
        links={links}
        active={active}
        paused={paused}
        setPaused={setPaused}
      />
      <main>
        <Hero>{profiles}</Hero>
        <SwingEntry />
        <Projects />
        <SwingEntry reverse />
        <About />
        <Skills />
        <SwingEntry />
        <Experience />
        <Contact>{profiles}</Contact>
      </main>
    </div>
  )
}

function SwingEntry({ reverse = false }) {
  return <div className={`swing-entry reveal ${reverse ? 'reverse' : ''}`} aria-hidden="true">
    <svg viewBox="0 0 160 210" width="120" height="158">
      <g className="swing-rider" strokeLinejoin="round" strokeLinecap="round">
        <path d="M80 0L80 94" stroke="#fff8e8" strokeWidth="2" />
        <g transform="translate(80 130) rotate(180)">
          <path d="M-10 0L-32 26 -10 47 M10 0L32 26 10 47" fill="none" stroke="#365caa" strokeWidth="13" />
          <path d="M-12 -12L-37 -26 -22 -43 M12 -12L37 -26 22 -43" fill="none" stroke="#ff344b" strokeWidth="10" />
          <path d="M-15 -18L15 -18 12 14 -12 14Z" fill="#ff344b" stroke="#090c16" strokeWidth="3" />
          <ellipse cy="-32" rx="16" ry="20" fill="#ff344b" stroke="#090c16" strokeWidth="3" />
          <path d="M-12 -38L-3 -29 -12 -27Z M12 -38L3 -29 12 -27Z" fill="white" stroke="#090c16" strokeWidth="2" />
          <path d="M0 -51V-13 M-15 -33H15 M-11 -46L11 -19 M11 -46L-11 -19" stroke="#090c16" opacity=".55" fill="none" />
        </g>
      </g>
    </svg>
  </div>
}
