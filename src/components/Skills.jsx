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
        {Object.entries(skills).map(([label, list]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{list}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
