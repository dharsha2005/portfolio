import { useState } from 'react'
import { FaPause, FaPlay, FaBars, FaTimes } from 'react-icons/fa'
import { FiArrowUpRight } from 'react-icons/fi'

export default function Navbar({ links, active, paused, setPaused }) {
  const [open, setOpen] = useState(false)
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === 'Escape') setOpen(false)
      }}
    >
      <div className="wrap bar">
        <a
          className="logo"
          href="#home"
          aria-label="Dharshan B home"
          onClick={() => setOpen(false)}
        >
          D<span>B</span>
          <i>.</i>
        </a>
        <nav id="navigation" className={open ? 'open' : ''}>
          {links.map((name) => (
            <a
              key={name}
              href={'#' + name.toLowerCase()}
              aria-current={name === active ? 'location' : undefined}
              onClick={() => setOpen(false)}
            >
              {name}
            </a>
          ))}
        </nav>
        <button
          className="motion"
          aria-label={paused ? 'Play animations' : 'Pause animations'}
          title={paused ? 'Play animations' : 'Pause animations'}
          onClick={() => setPaused(!paused)}
        >
          {paused ? <FaPlay /> : <FaPause />}
        </button>
        <a
          className="btn compact"
          href="#contact"
          onClick={() => setOpen(false)}
        >
          Let's talk <FiArrowUpRight />
        </a>
        <button
          className="menu"
          aria-label="Navigation"
          aria-controls="navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>
    </header>
  )
}
