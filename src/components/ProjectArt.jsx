import { createElement } from 'react'
const names = [
  '',
  'Mill operations',
  'Lead distribution',
  'Nearby homes',
  'Live feed',
  'Grain detection',
  'Colour masks',
]

function Diagram({ index }) {
  switch (index) {
    case 1:
      return (
        <>
          {[42, 58, 45, 86, 70, 108, 96, 129].map((h, i) => (
            <rect
              key={i}
              x={36 + i * 36}
              y={170 - h}
              width="21"
              height={h}
              rx="5"
              opacity={0.35 + i * 0.08}
            />
          ))}
          <path
            d="M40 105L89 73L124 85L168 47L205 61L284 14"
            fill="none"
            stroke="white"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </>
      )
    case 2:
      return (
        <>
          {[30, 90, 150].map((y) => (
            <g key={y}>
              <path
                d={'M65 90 C175 90 150 ' + y + ' 250 ' + y}
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
              />
              <circle cx="254" cy={y} r="19" />
              <circle cx="254" cy={y} r="7" fill="#152132" />
            </g>
          ))}
          <rect x="24" y="59" width="62" height="62" rx="16" />
          <path d="M42 84H68 M42 96H61" stroke="#152132" strokeWidth="5" />
        </>
      )
    case 3:
      return (
        <>
          <g stroke="currentColor" strokeWidth="9" fill="none" opacity=".25">
            <path d="M0 10L320 178M0 105L150 188M80 -20L330 113M53 190L164 -10M168 190L275 0M275 191L334 85M-10 90L42 0" />
          </g>
          <path
            d="M4 102L91 148L154 43L250 95"
            fill="none"
            stroke="white"
            strokeWidth="4"
            strokeDasharray="7 6"
          />
          {[
            [91, 148],
            [250, 95],
          ].map(([x, y]) => (
            <g key={x} transform={'translate(' + x + ' ' + y + ')'}>
              <path d="M0 0Q-27 -29 -27 -45A27 27 0 1 1 27 -45Q27 -29 0 0" />
              <circle cy="-45" r="10" fill="#152132" />
            </g>
          ))}
        </>
      )
    case 4:
      return (
        <>
          {[0, 1, 2].map((i) => (
            <g
              key={i}
              transform={
                'translate(' + (i === 1 ? 62 : 16) + ' ' + (9 + i * 58) + ')'
              }
            >
              <rect width="243" height="46" rx="14" opacity=".22" />
              <circle cx="25" cy="23" r="12" />
              <rect x="50" y="13" width="88" height="6" rx="3" />
              <rect
                x="50"
                y="27"
                width="162"
                height="5"
                rx="2"
                fill="white"
                opacity=".7"
              />
            </g>
          ))}
        </>
      )
    case 5:
      return (
        <>
          <path
            d="M52 47V14H85 M235 14H268V47 M52 133V166H85 M235 166H268V133"
            stroke="currentColor"
            fill="none"
            strokeWidth="4"
          />
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => (
            <ellipse
              key={i}
              transform={
                'translate(' +
                (87 + (i % 4) * 48) +
                ' ' +
                (44 + Math.floor(i / 4) * 46) +
                ') rotate(' +
                i * 73 +
                ')'
              }
              rx="9"
              ry="19"
              opacity={0.62 + (i % 4) * 0.12}
            />
          ))}
          <path d="M35 90H285" stroke="white" strokeWidth="2" />
        </>
      )
    default:
      return (
        <g style={{ isolation: 'isolate' }}>
          {['#fc4776', '#42e9a8', '#5183ff'].map((color, i) => (
            <circle
              key={color}
              fill={color}
              cx={[160, 120, 200][i]}
              cy={i === 0 ? 63 : 111}
              r="59"
              style={{ mixBlendMode: 'screen' }}
            />
          ))}
        </g>
      )
  }
}
export default function ProjectArt({ index, icon: Icon }) {
  return (
    <div className={'art tone' + index} aria-hidden="true">
      <div className="artTitle">
        {createElement(Icon)} {names[index]}
      </div>
      <svg className="diagram" viewBox="0 0 320 180" fill="currentColor">
        <Diagram index={index} />
      </svg>
    </div>
  )
}
