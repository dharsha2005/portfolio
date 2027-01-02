import {
  FiCode,
  FiLayout,
  FiServer,
  FiDatabase,
  FiGitBranch,
  FiCheckCircle,
} from 'react-icons/fi'
const icons = {
  Languages: FiCode,
  Frontend: FiLayout,
  Backend: FiServer,
  Databases: FiDatabase,
  Delivery: FiGitBranch,
  Testing: FiCheckCircle,
}
const skills = {
  Languages: 'JavaScript, TypeScript, Python, Java, SQL',
  Frontend: 'React, Next.js, HTML, CSS, Vite',
  Backend: 'Node.js, Express, REST APIs, JWT, Frappe, ERPNext',
  Databases: 'MongoDB, MySQL, MariaDB, PostgreSQL',
  Delivery: 'Git, GitHub, Docker, Vercel, Render',
  Testing: 'Integration tests, concurrency tests',
}
export default function Skills() {
  return (
    <section className="wrap chapter reveal" id="skills">
      <h2>
        My <span>toolkit</span>
      </h2>
      <dl>
        {Object.entries(skills).map(([label, list]) => {
          const Icon = icons[label]
          return (
            <div key={label}>
              <dt>
                <Icon /> {label}
              </dt>
              <dd>
                {list.split(', ').map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </dd>
            </div>
          )
        })}
      </dl>
    </section>
  )
}
