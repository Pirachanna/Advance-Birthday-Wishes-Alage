import { useEffect, useState } from 'react'
import './Model4.css'

const targetTime = Date.parse('2027-02-02T18:30:00Z')
const backgroundImage = `${import.meta.env.BASE_URL}model-3-background.jpg`
const messages = [
  'Every second brings me closer to celebrating you. ♥',
  'You make ordinary moments feel magical.',
  "If I could choose again, I'd still choose you.",
  'Some people make the whole world feel brighter.',
  'Counting every moment until your special day.',
  'You deserve all the happiness in this universe.',
]

const petals = [
  ['7%', 'a', '-2s'], ['14%', 'b', '-11s'], ['22%', 'c', '-7s'],
  ['31%', 'a', '-9s'], ['39%', 'b', '-3s'], ['47%', 'c', '-16s'],
  ['56%', 'a', '-13s'], ['64%', 'b', '-6s'], ['73%', 'c', '-18s'],
  ['81%', 'a', '-4s'], ['89%', 'b', '-14s'], ['96%', 'c', '-10s'],
]

function Petal({ className, style }) {
  return (
    <svg className={className} style={style} viewBox="0 0 28 32" aria-hidden="true">
      <path d="M14 2C20 5 25 11 23 19C21.5 25.5 16.5 29 12.5 29C8.5 29 4.5 24.5 4.5 18.5C4.5 12 8.5 7 12.5 3.5C13.1 2.9 13.5 2.4 14 2Z" />
    </svg>
  )
}

function App() {
  const [remaining, setRemaining] = useState(() => Math.max(0, targetTime - Date.now()))
  const [messageIndex, setMessageIndex] = useState(0)
  const [messageVisible, setMessageVisible] = useState(true)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRemaining(Math.max(0, targetTime - Date.now()))
    }, 1000)

    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    const rotation = window.setInterval(() => {
      setMessageVisible(false)
      window.setTimeout(() => {
        setMessageIndex((current) => (current + 1) % messages.length)
        setMessageVisible(true)
      }, 800)
    }, 4500)

    return () => window.clearInterval(rotation)
  }, [])

  const totalSeconds = Math.floor(remaining / 1000)
  const units = [
    ['DAYS', Math.floor(totalSeconds / 86400)],
    ['HOURS', Math.floor((totalSeconds % 86400) / 3600)],
    ['MINUTES', Math.floor((totalSeconds % 3600) / 60)],
    ['SECONDS', totalSeconds % 60],
  ]

  return (
    <main className="model-three">
      <div className="image-backdrop" aria-hidden="true">
        <img className="image-backdrop-fill" src={backgroundImage} alt="" />
        <img className="image-backdrop-full" src={backgroundImage} alt="" />
      </div>
      <div className="scene-shade" aria-hidden="true" />
      <div className="petal-field" aria-hidden="true">
        {petals.map(([left, style, delay], index) => (
          <Petal
            className={`petal petal-${style}`}
            key={`${left}-${index}`}
            style={{ left, animationDelay: delay }}
          />
        ))}
      </div>

      <header className="scene-heading">
        <p className="scene-eyebrow">A LITTLE SOMETHING SPECIAL</p>
        <h1>Someone special&apos;s day is getting closer...</h1>
      </header>

      <section className="countdown-dock" aria-label="Birthday countdown">
        <p className={messageVisible ? 'scene-message is-visible' : 'scene-message'} aria-live="polite">“{messages[messageIndex]}”</p>
        <div className="scene-timer-grid" aria-label="Time remaining">
          {units.map(([label, value]) => (
            <article className="scene-timer-unit" key={label} aria-label={`${value} ${label.toLowerCase()}`}>
              <span className="scene-timer-number">{String(value).padStart(2, '0')}</span>
              <span className="scene-timer-label">{label}</span>
            </article>
          ))}
        </div>
        <p className="scene-target-date">3 February 2027 <span aria-hidden="true">·</span> 12:00 AM IST</p>
      </section>
    </main>
  )
}

export default App
