import { useRef, useState } from 'react'
import { FiArrowUpRight, FiBookOpen, FiX } from 'react-icons/fi'

const studies = {
  MockForge: [
    'How can a practice interview react to the answer a student just gave?',
    'I use the résumé and job description to shape the questions. MiniLM runs in the browser to highlight relevant passages in an answer and suggest a follow-up.',
    'The coding workspace runs Python, Java and JavaScript tests and shows output and errors for each one. I also tested the save limit by sending 24 concurrent requests to a single account in a local PostgreSQL database.',
    'Try a second answer to the same question. Compare the highlighted passages and the suggested follow-up.',
  ],
  'Rice-Mill-System': [
    'How can a mill owner trace a profit figure back to daily operations?',
    'I connected procurement, milling, inventory, sales and expenses through reusable React components. Role-based permissions control which operations a user can perform.',
    'The dashboard read different field names from the ones returned by the API. I corrected the mapping in a shared client so the profit and loss report uses the right values.',
    'Check a reporting period against its recorded sales and expenses. Then change the date range and compare the totals again.',
  ],
  'prowider-test': [
    'What happens when several enquiries compete for the last available provider slots?',
    'Across three services, I check subscriptions and remaining quotas before rotating through eight providers. An enquiry stays pending if fewer than three providers qualify.',
    'One MongoDB transaction commits the enquiry, rotation, quotas, assignments and notification queue together. Notifications go out after the commit. My integration tests cover duplicate requests and 20 simultaneous submissions.',
    'Move the slider below the three-provider threshold. This local example illustrates the rule without submitting a real enquiry.',
  ],
  'perundurai-rentals': [
    'How can renters find nearby homes and complete a booking from the same page?',
    'I use a MongoDB geospatial index to find properties near the selected location. Leaflet plots those results on an interactive map, and Express handles listings and bookings.',
    'JWT authentication identifies the renter. The API creates the Razorpay order and verifies the payment on the server so a browser response alone cannot establish a successful payment.',
    'Compare the map and the property list for the same neighbourhood. Each result should correspond to a location.',
  ],
  '3w-Fullstack-internship': [
    'How can two readers see the same conversation evolve without repeatedly reloading the page?',
    'I stream new posts to the React feed using server-sent events. Visitors can read the feed before signing in. Publishing, liking and commenting require an account.',
    'The server converts uploaded images to WebP. Atomic updates prevent a rapid second click from recording another like for the same user.',
    'Open the public feed in two tabs. When a new post appears, watch the second tab for the update.',
  ],
  'Rice-Classifier': [
    'When should a rice classifier decline to make a prediction?',
    'The FastAPI service checks whether the upload contains grain before it attempts to classify a variety. That separates input validation from prediction.',
    'The trained model and its feature scaler work as a pair. The API checks that both are available before it serves a prediction.',
    'Compare the validation path for a grain image with a photo of an unrelated object. The second case should stop before variety prediction.',
  ],
  Image_Filter_Detection: [
    'How do you measure colour coverage when two selected ranges overlap?',
    'OpenCV produces a binary mask for each selected colour range. I combine those masks before counting matching pixels.',
    'Adding the counts directly would count some pixels twice. Taking the union first keeps the coverage at or below 100% even when the ranges are identical.',
    'Select the same range twice. The resulting coverage should stay the same as it was for one range.',
  ],
}

function RoutingExample() {
  const [count, setCount] = useState(3)
  return (
    <div className="routing">
      <label>
        Eligible providers · {count} of 8
        <input
          type="range"
          min="0"
          max="8"
          value={count}
          onChange={(e) => setCount(Number(e.target.value))}
        />
      </label>
      <output aria-live="polite">
        {count < 3
          ? 'Pending · waiting for more providers'
          : 'Assigned to 3 providers'}
      </output>
    </div>
  )
}

export default function Study({ project }) {
  const dialog = useRef(null)
  const { name, repo, demo, stack } = project
  const [question, design, detail, check] = studies[repo]
  return (
    <>
      <button
        className="study"
        aria-label={'Case study for ' + name}
        aria-haspopup="dialog"
        onClick={() => dialog.current.showModal()}
      >
        <FiBookOpen /> Case study
      </button>
      <dialog
        ref={dialog}
        aria-labelledby={'title-' + repo}
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current.close()
        }}
      >
        <div className="paper">
          <div className="studyBar">
            <small>Case study</small>
            <button
              aria-label="Close case study"
              onClick={() => dialog.current.close()}
            >
              <FiX />
            </button>
          </div>
          <h3 id={'title-' + repo}>{name}</h3>
          <small>{stack}</small>
          <h4>{question}</h4>
          <p>{design}</p>
          <p>{detail}</p>
          <strong>What to check</strong>
          <p>{check}</p>
          {repo === 'prowider-test' && <RoutingExample />}
          <a
            className="btn"
            href={demo || 'https://github.com/dharsha2005/' + repo}
            target="_blank"
            rel="noreferrer"
          >
            {demo ? 'Open live demo' : 'Explore source'} <FiArrowUpRight />
          </a>
        </div>
      </dialog>
    </>
  )
}
