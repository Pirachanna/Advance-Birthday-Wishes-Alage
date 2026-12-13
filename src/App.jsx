import { useEffect, useRef, useState } from 'react'
import './Model4.css'

const targetTime = Date.parse('2027-02-02T18:30:00Z')
const backgroundImage = `${import.meta.env.BASE_URL}p-model-2-background-hd-v2.jpg`
const messages = [
  'Advance Happy Birthday Di En Alagu Bhuvaneswari',
  'Advance Happy Birthday Di En Alagu Bhuvanavey',
  'Advance Happy Birthday Di En Alagu Pondatiyeee',
  'Advance Happy Birthday Alage',
  'Advance Happy Birthday Chellame',
  'Advance Happy Birthday Thangame',
  'Advance Happy Birthday Hermy Alagi',
  'Advance Happy Birthday Prachu Bhuvana',
  'Advance Happy Birthday Pirachanna Bhuvaneswari',
  'Advance Happy Birthday En Alagi',
  'Advance Happy Birthday Ennavaley',
  'Advance Happy Birthday En Alagu Chellame',
  'Advance Happy Birthday En Alagu Thangame',
  'Advance Happy Birthday Papaaaaaa',
  'Advance Happy Birthday Kutty Pisku',
  'Ummmmmmmmmmmaaaaa Papaaaaaaaa',
  'Oiii Angaium Ummmmmaa Papaaaaaaaaaa',
  'Ma Love You',
  'Love You Alage',
  'Love You Di En Alagu Pondatiyeeeeeeeeeee',
]
const initialMessageEmojis = [
  '💖', '🥰', '💞', '💝', '💗', '💓', '😘', '💕', '😍', '💋',
  '❤️', '💘', '❣️', '💓', '💖', '💞', '💗', '❤️', '💝', '💕',
]

function shuffleEmojis(previous, previousLastEmoji) {
  for (let attempt = 0; attempt < 100; attempt += 1) {
    const shuffled = [...previous]
    for (let index = shuffled.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(Math.random() * (index + 1))
      ;[shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]]
    }

    const hasNoAdjacentRepeats = shuffled.every((emoji, index) => index === 0 || emoji !== shuffled[index - 1])
    if (
      shuffled[0] !== previousLastEmoji
      && hasNoAdjacentRepeats
      && shuffled.every((emoji, index) => emoji !== previous[index])
    ) {
      return shuffled
    }
  }

  return [...previous.slice(1), previous[0]]
}

const petals = [
  ['7%', 'a', '-2s'], ['14%', 'b', '-11s'], ['22%', 'c', '-7s'],
  ['31%', 'a', '-9s'], ['39%', 'b', '-3s'], ['47%', 'c', '-16s'],
  ['56%', 'a', '-13s'], ['64%', 'b', '-6s'], ['73%', 'c', '-18s'],
  ['81%', 'a', '-4s'], ['89%', 'b', '-14s'], ['96%', 'c', '-10s'],
]

function Heart({ className, style }) {
  return (
    <svg className={className} style={style} viewBox="0 0 28 32" aria-hidden="true">
      <path d="M14 29.5 3.4 19.1C-2 12.6 1.1 4.1 8 4.1c2.7 0 4.8 1.4 6 3.4 1.2-2 3.3-3.4 6-3.4 6.9 0 10 8.5 4.6 15L14 29.5Z" />
    </svg>
  )
}

function App() {
  const [remaining, setRemaining] = useState(() => Math.max(0, targetTime - Date.now()))
  const [messageIndex, setMessageIndex] = useState(0)
  const [messageEmojis, setMessageEmojis] = useState(initialMessageEmojis)
  const [messageVisible, setMessageVisible] = useState(true)
  const messageIndexRef = useRef(0)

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
        const nextIndex = (messageIndexRef.current + 1) % messages.length
        if (nextIndex === 0) {
          setMessageEmojis((current) => shuffleEmojis(current, current[current.length - 1]))
        }
        messageIndexRef.current = nextIndex
        setMessageIndex(nextIndex)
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
          <Heart
            className={`petal petal-${style}`}
            key={`${left}-${index}`}
            style={{ left, animationDelay: delay }}
          />
        ))}
      </div>

      <header className="scene-heading">
        <h1>Mine&apos;s special day is getting <span className="heading-ending">closer 💖</span></h1>
      </header>

      <section className="countdown-dock" aria-label="Birthday countdown">
        <p className={messageVisible ? 'scene-message is-visible' : 'scene-message'} aria-live="polite">
          “{messages[messageIndex]} <span className="scene-message-emoji" aria-hidden="true">{messageEmojis[messageIndex]}</span>”
        </p>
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
