import { FiArrowUpRight } from 'react-icons/fi'
export default function Contact({ children }) {
  return (
    <section id="contact">
      <div className="wrap chapter">
        <h2>Let's talk!</h2>
        <p>I'm open to full stack and software developer roles.</p>
        <a className="email" href="mailto:baladharshan1972@gmail.com">
          baladharshan1972@gmail.com <FiArrowUpRight />
        </a>
        <div className="end">
          {children}
          <a href="#home">Back to top ↑</a>
        </div>
      </div>
    </section>
  )
}
