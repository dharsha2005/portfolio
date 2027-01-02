import Study from './Study'
import ProjectArt from './ProjectArt'
import { useState } from 'react'
import { FaGithub } from 'react-icons/fa'
import {
  FiMic,
  FiLayers,
  FiShare2,
  FiMapPin,
  FiMessageCircle,
  FiFeather,
  FiAperture,
  FiArrowUpRight,
} from 'react-icons/fi'

const projects = [
  {
    name: 'MockForge',
    repo: 'MockForge',
    privateRepo: true,
    icon: FiMic,
    featured: true,
    demo: 'https://mockforge-dharshan.vercel.app/',
    summary:
      'Practise interview questions tailored to your résumé and a job description. Get follow-up questions based on your answers and run Python, Java or JavaScript coding tests in the browser.',
    stack: 'React · TypeScript · Supabase · PostgreSQL',
  },
  {
    name: 'Rice Mill Management',
    repo: 'Rice-Mill-System',
    icon: FiLayers,
    demo: 'https://rice-mill-system-61l4.vercel.app/',
    summary:
      'Tracks paddy purchases, milling, stock, sales and expenses. I fixed the profit and loss report by mapping API responses to the right dashboard fields.',
    stack: 'Next.js · TypeScript · MongoDB',
  },
  {
    name: 'Prowider',
    repo: 'prowider-test',
    icon: FiShare2,
    demo: 'https://prowider-test.vercel.app/dashboard',
    summary:
      'Routes leads across eight providers. If fewer than three qualify, the enquiry waits. I tested 20 simultaneous submissions to check quota limits.',
    stack: 'Next.js · Node.js · MongoDB',
  },
  {
    name: 'Perundurai Rentals',
    repo: 'perundurai-rentals',
    icon: FiMapPin,
    demo: 'https://perundurai-rentals-3.onrender.com/',
    summary:
      'Find nearby homes on a map, book a property and pay through Razorpay. The API uses a geospatial index for search and verifies each payment.',
    stack: 'React · Express · MongoDB · Leaflet',
  },
  {
    name: 'Orbit Social Feed',
    repo: '3w-Fullstack-internship',
    icon: FiMessageCircle,
    demo: 'https://frontend-chi-lake-35.vercel.app/',
    summary:
      'Streams new posts to the feed using server-sent events. The backend converts uploads to WebP and uses atomic updates to prevent duplicate likes.',
    stack: 'React · Vite · Express · MongoDB',
  },
  {
    name: 'Rice Classifier',
    repo: 'Rice-Classifier',
    icon: FiFeather,
    summary:
      'Checks an uploaded image for grain, then predicts the rice variety. The API checks for the model and scaler before serving predictions.',
    stack: 'Python · FastAPI · Machine learning',
  },
  {
    name: 'Image Filter Detection',
    repo: 'Image_Filter_Detection',
    icon: FiAperture,
    summary:
      'Highlights colour ranges in an image and measures their coverage. Combining overlapping masks keeps each pixel from being counted twice.',
    stack: 'Python · OpenCV · NumPy',
  },
]
const prompts = [
  [
    'React',
    'A search page shows results for an older query. How would you fix it?',
    'Cancel the previous request or ignore stale responses. Debouncing alone can still leave two requests in flight.',
  ],
  [
    'Databases',
    'Two customers try to book the same home. How do you prevent a double booking?',
    'Enforce the booking constraint in the database. For fixed slots, use a unique key on the property and slot, then handle a conflict in the UI.',
  ],
  [
    'APIs',
    'What happens if a client retries a payment request?',
    'Use an idempotency key for each purchase. Store the outcome so the same key returns the first result without charging twice.',
  ],
]

function Interview() {
  const [index, setIndex] = useState(0)
  const [hint, setHint] = useState(false)
  const [topic, question, answer] = prompts[index]
  return (
    <div className="interview">
      <div className="screen">
        <div className="screenHead">
          <FiMic /> Sample interview <span>0{index + 1} / 03</span>
        </div>
        <div aria-live="polite">
          <small>{topic}</small>
          <p>{question}</p>
          {hint && <div className="hint">{answer}</div>}
        </div>
        <div className="controls">
          <button aria-expanded={hint} onClick={() => setHint(!hint)}>
            {hint ? 'Hide hint' : 'Show hint'}
          </button>
          <button
            onClick={() => {
              setIndex((index + 1) % prompts.length)
              setHint(false)
            }}
          >
            Next question →
          </button>
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const [query, setQuery] = useState('')
  const matches = projects.filter(
    ({ name, stack, summary, demo }) =>
      (filter === 'All' ||
        filter === (demo ? 'Full stack' : 'Computer vision')) &&
      [name, stack, summary]
        .join(' ')
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  )
  return (
    <section className="wrap chapter reveal" id="projects">
      <div className="sectionHead">
        <h2>
          Selected work<span>.</span>
        </h2>
        <div className="filters" role="group" aria-label="Filter projects">
          {['All', 'Full stack', 'Computer vision'].map((f) => (
            <button
              key={f}
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
      </div>
      <div className="searchBar">
        <input
          type="search"
          placeholder="Search projects or technologies"
          aria-label="Search projects"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <span role="status">
          {matches.length} of {projects.length} projects
        </span>
        {(query || filter !== 'All') && (
          <button
            onClick={() => {
              setQuery('')
              setFilter('All')
            }}
          >
            Reset
          </button>
        )}
      </div>
      {!matches.length && (
        <p>No matching projects. Try Python, React or MongoDB.</p>
      )}
      <div className="grid">
        {projects.map((project, i) => {
          const { name, repo, icon, demo, summary, stack, featured } = project
          if (!matches.includes(project)) return null
          return (
            <article key={name} className={featured ? 'featured' : undefined}>
              {featured ? <Interview /> : <ProjectArt index={i} icon={icon} />}
              <div className="details">
                {featured && <div className="label">Featured project</div>}
                <h3>{name}</h3>
                <small>{stack}</small>
                <p>{summary}</p>
                <div className="actions">
                  <Study project={project} />
                  {demo && (
                    <a
                      href={demo}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={name + ' demo'}
                    >
                      Live demo <FiArrowUpRight />
                    </a>
                  )}
                  {repo && (
                    <a
                      href={'https://github.com/dharsha2005/' + repo}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={
                        project.privateRepo
                          ? name + ' source code (private GitHub repository)'
                          : name + ' source code'
                      }
                      title={
                        project.privateRepo
                          ? 'Sign in to GitHub with an account that has access.'
                          : undefined
                      }
                    >
                      <FaGithub /> Code
                      {project.privateRepo && (
                        <span className="repoVisibility">Private</span>
                      )}
                    </a>
                  )}
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
