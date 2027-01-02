import { FiArrowDownRight, FiDownload, FiMapPin } from 'react-icons/fi'
import { SiReact, SiNodedotjs, SiTypescript } from 'react-icons/si'

export default function Hero({ children }) {
  return (
    <section id="home">
      <div className="wrap intro">
        <div className="copy">
          <div className="status">Open to full-stack roles</div>
          <h1>
            Dharshan B<span>.</span>
          </h1>
          <div className="role">Full Stack Developer</div>
          <p>
            I build web apps with React, Node.js and Python. My projects help
            students practise interviews and rice mill owners track stock and
            sales.
          </p>
          <div className="buttons">
            <a className="btn" href="#projects">
              Explore projects <FiArrowDownRight />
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
        <figure className="portrait">
          <div className="rings" aria-hidden="true" />
          <img
            src="/portrait.webp"
            fetchPriority="high"
            width="400"
            height="400"
            alt="Dharshan B"
          />
          <div className="orbit" aria-hidden="true">
            <SiReact />
            <SiNodedotjs />
            <SiTypescript />
          </div>
          <figcaption>
            <FiMapPin /> Erode, Tamil Nadu
          </figcaption>
        </figure>
      </div>
      <div className="wrap facts">
        <a href="#projects">
          <b>07</b>Selected projects
        </a>
        <a href="#experience">
          <b>05</b>Months at Aerele
        </a>
        <a href="#about">
          <b>2027</b>Expected graduation
        </a>
      </div>
    </section>
  )
}
