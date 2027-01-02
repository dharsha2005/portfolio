import { useState } from 'react'
import { FiArrowUpRight, FiCopy, FiCheck } from 'react-icons/fi'

const email = 'baladharshan1972@gmail.com'
export default function Contact({ children }) {
  const [feedback, setFeedback] = useState('')
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setFeedback('Email copied')
    } catch {
      setFeedback('Select the address above to copy it manually.')
    }
  }
  return (
    <section id="contact">
      <div className="wrap chapter">
        <div className="label">Contact</div>
        <h2>
          Let’s talk<span>.</span>
        </h2>
        <p>
          Hiring a full-stack developer or curious about a project? Send me an
          email.
        </p>
        <a className="email" href={'mailto:' + email}>
          {email} <FiArrowUpRight />
        </a>
        <div className="emailTools">
          <button className="btn outline" onClick={copyEmail}>
            {feedback === 'Email copied' ? <FiCheck /> : <FiCopy />} Copy email
          </button>
          <a
            className="btn outline"
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
          >
            View résumé <FiArrowUpRight />
          </a>
          <span role="status">{feedback}</span>
        </div>
        <div className="end">
          {children}
          <a href="#home">Back to top ↑</a>
        </div>
      </div>
    </section>
  )
}
