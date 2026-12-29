const range = (n) => Array.from({ length: n }, (_, i) => i)
const polar = (r, i) => [
  r * Math.cos((i * Math.PI) / 9),
  r * Math.sin((i * Math.PI) / 9),
]

function Web() {
  return (
    <g fill="none" stroke="#fff5e8" className="threads">
      {range(18).map((i) => (
        <g key={i}>
          <path d={`M0 0 L${polar(680, i)}`} strokeWidth={i % 3 ? 1.6 : 3} />
          {[58, 105, 165, 240, 340, 474, 630].map((r) => (
            <path
              key={r}
              d={`M${polar(r, i)} Q${polar(r * 0.83, i + 0.5)} ${polar(r, i + 1)}`}
            />
          ))}
        </g>
      ))}
    </g>
  )
}

// Fixed building silhouettes keep the city stable between renders.
function Towers({ heights, ink, windows }) {
  return heights.map((height, i) => {
    const w = 840 / heights.length
    return (
      <g
        transform={`translate(${i * w - 40} ${740 - height})`}
        key={i}
        fill={ink}
      >
        <path
          d={`M0 0h${w + 1}v${height}H0z M8 0v-13h${w * 0.45}v13z M14 0v-${(i % 3) * 24 + 20}h2V0z`}
        />
        <path d={`M0 0h${w * 0.65}v${height}H0z`} fill={windows} />
        <path
          d={`M0 0h${w * 0.65}v${height}`}
          fill="none"
          stroke="#ff5558"
          opacity=".55"
        />
      </g>
    )
  })
}

function Spider() {
  return (
    <g className="spider">
      {[-1, 1].map((side) => (
        <g
          key={side}
          transform={`scale(${side} 1)`}
          stroke="#050711"
          strokeWidth="5"
          strokeLinejoin="round"
        >
          <g fill="#090e21" className="legs">
            <path d="M18-4 96-87 138-220 67-282 115-209 74-99 10-44Z" />
            <path d="M28 0 155-46 222-185 157-224 196-178 137-68 21-28Z" />
            <path d="M23 6 145 53 219 182 142 233 190 174 126 70 13 32Z" />
            <path d="M12 24 81 113 108 227 46 302 131 233 103 101 33 9Z" />
            <path
              fill="#375093"
              stroke="none"
              d="M34-34 80-95 126-206 90-90Z M41-14 144-62 208-179 151-55Z M39 20 138 55 206 169 130 63Z M30 36 97 105 121 221 88 111Z"
            />
            <path
              fill="#f12946"
              stroke="none"
              d="M45-39 94-89 127-188 90-93Z M64-10 152-49 208-158 149-52Z M54 31 132 67 188 161 128 70Z M45 73 83 112 110 219 87 109Z"
            />
          </g>
          <path fill="#151c38" d="M-2-10 -2-126 32-104 50-57 32-8 12 3Z" />
          <path
            fill="#ff3048"
            stroke="none"
            d="M0-119 27-99 42-59 28-31 34-65 0-86Z"
          />
          <path fill="#fcf4df" stroke="none" d="M4-114 26-99 34-78 22-96Z" />
          <path fill="#080916" d="M-2-37 40-10 35 35 14 63 0 65 -4 22Z" />
          <path fill="#4561ac" stroke="none" d="M1-33 36-9 28 21 26-4Z" />
          <path fill="#ef183f" stroke="none" d="M2-18 20 0 2 34Z" />
          <path fill="#080916" d="M9 49 32 69 12 97 17 73 0 62Z" />
          <circle cx="17" cy="41" r="5" fill="#fff" stroke="none" />
        </g>
      ))}
    </g>
  )
}

export default function Skyline() {
  return (
    <svg
      className="scene"
      viewBox="0 0 760 730"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="sky">
          <stop stopColor="#ff7157" />
          <stop offset=".65" stopColor="#ea1639" />
          <stop offset="1" stopColor="#770e34" />
        </radialGradient>
        <pattern
          id="dots"
          width="6"
          height="6"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(25)"
        >
          <circle cx="3" cy="3" r="1.6" opacity=".42" />
        </pattern>
        <pattern
          id="windows"
          width="23"
          height="34"
          patternUnits="userSpaceOnUse"
        >
          <path fill="#4863a1" d="M3 3h5v10H3z M14 19h5v10h-5z" />
          <path fill="#ff4755" d="M14 3h5v10h-5z" />
        </pattern>
      </defs>
      <path fill="url(#sky)" d="M0 0h760v730H0z" />
      <g transform="translate(390 332)">
        {range(64).map((i) => (
          <path
            key={i}
            transform={`rotate(${i * 5.625})`}
            fill={i % 3 ? '#270f31' : '#fff0be'}
            opacity=".32"
            d={`M${178 + (i % 7) * 33} 0 700 -${(i % 5) * 8} 700 4Z`}
          />
        ))}
        <circle r="204" fill="#fff0cc" stroke="#120e20" strokeWidth="7" />
        <circle r="196" fill="none" stroke="#fe725c" strokeWidth="3" />
      </g>
      <path fill="url(#dots)" d="M0 0h760v730H0z" opacity=".6" />
      <Towers
        heights={[
          300, 240, 175, 210, 130, 90, 110, 85, 93, 130, 125, 98, 141, 195, 155,
          215, 320, 263, 350, 310,
        ]}
        ink="#571439"
        windows="#97203e"
      />
      <Towers
        heights={[
          340, 284, 202, 139, 115, 72, 46, 68, 89, 163, 129, 254, 395, 470,
        ]}
        ink="#0b1021"
        windows="url(#windows)"
      />
      <g transform="translate(390 332) rotate(-14)">
        <Web />
        <g transform="translate(15 0) scale(.82)">
          <Spider />
        </g>
      </g>
    </svg>
  )
}
