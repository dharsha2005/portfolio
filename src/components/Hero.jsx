import { FiArrowDownRight, FiDownload } from 'react-icons/fi'
import Skyline from './Skyline'

export default function Hero({ children }) {
  function track(e) {
    if (e.pointerType === 'touch') return
    const el = e.currentTarget
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--x', (e.clientX / rect.width - 0.5) * 26 + 'px')
    el.style.setProperty(
      '--y',
      ((e.clientY - rect.top) / rect.height - 0.5) * 20 + 'px',
    )
  }
  return (
    <section id="home" onPointerMove={track}>
      <div className="cover">
        <Skyline />
      </div>
      <div className="wrap intro">
        <div className="copy">
          <div className="tag">Hey, I'm</div>
          <h1>
            Dharshan <span>B.</span>
          </h1>
          <div className="role">Full Stack Developer</div>
          <p>
            I build web apps that handle real work, from routing customer
            enquiries to tracking stock at a rice mill.
          </p>
          <div className="buttons">
            <a className="btn" href="#projects">
              See my work <FiArrowDownRight />
            </a>
            <a
              className="btn outline"
              href="/resume.pdf"
              download="Dharshan-B-Resume.pdf"
            >
              Résumé <FiDownload />
            </a>
          </div>
          {children}
        </div>
      </div>
    </section>
  )
}
