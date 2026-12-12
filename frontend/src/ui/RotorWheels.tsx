const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')

interface RotorProps {
  cx: number
  cy: number
  radius: number
  duration: number
  reverse?: boolean
}

function Rotor({ cx, cy, radius, duration, reverse }: RotorProps) {
  return (
    <g>
      <animateTransform
        attributeName="transform"
        type="rotate"
        from={`${reverse ? 360 : 0} ${cx} ${cy}`}
        to={`${reverse ? 0 : 360} ${cx} ${cy}`}
        dur={`${duration}s`}
        repeatCount="indefinite"
      />
      <circle cx={cx} cy={cy} r={radius} fill="rgb(0 0 0 / 0.25)" stroke="currentColor" strokeWidth={2} />
      <circle cx={cx} cy={cy} r={radius - 26} fill="none" stroke="currentColor" strokeWidth={1} strokeDasharray="2 6" />
      <circle cx={cx} cy={cy} r={16} fill="none" stroke="currentColor" strokeWidth={2} />
      {LETTERS.map((letter, index) => {
        const angle = (index / 26) * Math.PI * 2
        const x = cx + Math.sin(angle) * (radius - 13)
        const y = cy - Math.cos(angle) * (radius - 13)
        return (
          <text
            key={letter}
            x={x}
            y={y}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize={12}
            fill="currentColor"
            transform={`rotate(${(index * 360) / 26} ${x} ${y})`}
            className="font-display"
          >
            {letter}
          </text>
        )
      })}
    </g>
  )
}

export function RotorWheels({ className = '', vertical = false }: { className?: string; vertical?: boolean }) {
  if (vertical) {
    return (
      <svg aria-hidden="true" viewBox="-12 -12 424 424" className={className} overflow="visible">
        <Rotor cx={200} cy={108} radius={84} duration={70} />
        <Rotor cx={106} cy={280} radius={84} duration={100} reverse />
        <Rotor cx={294} cy={280} radius={84} duration={50} />
      </svg>
    )
  }
  return (
    <svg aria-hidden="true" viewBox="0 0 900 400" className={className} overflow="visible">
      <Rotor cx={190} cy={200} radius={150} duration={140} />
      <Rotor cx={450} cy={200} radius={150} duration={90} reverse />
      <Rotor cx={710} cy={200} radius={150} duration={60} />
    </svg>
  )
}
