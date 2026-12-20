import { useEffect, useRef, useState } from 'react'
import './Model4.css'
import './GiftExperience.css'
import GiftBox from './components/GiftBox/'

const targetTime = Date.parse('2027-02-02T18:30:00Z')
const backgroundImage = `${import.meta.env.BASE_URL}p-model-2-background-hd-v2.jpg`
const messages = [
  'Advance Happy Birthday Hermy Alagi',
  'Advance Happy Birthday Di En Alagu Bhuvaneswari',
  'Advance Happy Birthday Di En Alagu Bhuvanavey',
  'Advance Happy Birthday Prachu Bhuvana',
  'Advance Happy Birthday Prachu Bhuvaneswari',
  'Advance Happy Birthday Pirachanna Bhuvaneswari',
  'Advance Happy Birthday Pirachanna Bhuvana',
  'Advance Happy Birthday Di En Alagu Pondatiyeee',
  'Advance Happy Birthday Alage',
  'Advance Happy Birthday Chellame',
  'Advance Happy Birthday Thangame',
  'Advance Happy Birthday Di En Alagi',
  'Advance Happy Birthday Di En Hermy Alagi',
  'Advance Happy Birthday Di Ennavaley',
  'Advance Happy Birthday Di En Alagu Chellame',
  'Advance Happy Birthday Di En Alagu Thangame',
  'Advance Happy Birthday Di En Alagu Papaaa',
  'Advance Happy Birthday Papaaaaaa',
  'Advance Happy Birthday Kutty Pisku',
  'Advance Happy Birthday Di En Alagu Kutty Chellame',
  'Advance Happy Birthday Di En Alagu Kutty Thangame',
  'Advance Happy Birthday Di En Uyirey',
  'Advance Happy Birthday Di En Uyirilum Melanavaley',
  'Advance Happy Birthday Di En Alagu Dhevathaiyeee',
  'Advance Happy Birthday Di En Alagiyeee',
  'Ummmmaaaa Papaaaa',
  'Oiii Angaium Ummmmmaa Papaaaaaaaaaa',
  'Ma Love You',
  'Love You Alage',
  'Love You Di En Alagu Pondatiyeeeeeeeeeee',
]
const initialMessageEmojis = [
  '💖', '🥰', '💞', '💝', '💗', '💓', '😘', '💕', '😍', '💋', '❤️', '💘',
  '💌', '💟', '💓', '💖', '💝', '💞', '💗', '💋', '💘', '💐', '💓', '😘',
  '💞', '❤️', '💝', '💕', '💖', '💗',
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

function HeartbeatAccent({ side }) {
  const waveform = 'M0 24H27L35 24L42 18L48 31L55 8L62 30L69 24H71C68 19 71 13 76 13C78 13 80 15 80 17C80 15 82 13 84 13C89 13 92 19 89 24C87 28 82 32 80 34C78 32 73 28 71 24M89 24H96L103 24L110 18L116 31L123 8L130 30L137 24H160'

  return (
    <span className={`scene-heartbeat scene-heartbeat-${side}`} aria-hidden="true">
      <svg className="scene-heartbeat-line" viewBox="0 0 160 48" preserveAspectRatio="none">
        <path className="scene-heartbeat-wave" d={waveform} pathLength="100" />
        <path className="scene-heartbeat-trace" d={waveform} pathLength="100" />
      </svg>
    </span>
  )
}

function App() {
  const [giftOpened, setGiftOpened] = useState(false)
  const [giftTitleVisible, setGiftTitleVisible] = useState(true)
  const hasCompletedGiftRef = useRef(false)
  const [remaining, setRemaining] = useState(() => Math.max(0, targetTime - Date.now()))
  const [messageIndex, setMessageIndex] = useState(0)
  const [messageEmojis, setMessageEmojis] = useState(initialMessageEmojis)
  const [messageVisible, setMessageVisible] = useState(true)
  const messageIndexRef = useRef(0)
  const messageRowRef = useRef(null)
  const messageTextRef = useRef(null)

  const handleGiftOpenComplete = () => {
    if (hasCompletedGiftRef.current) return
    hasCompletedGiftRef.current = true
    setMessageVisible(true)
    setGiftOpened(true)
  }

  const handleGiftStageChange = (stage) => {
    if (stage !== 'closed') setGiftTitleVisible(false)
  }

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRemaining(Math.max(0, targetTime - Date.now()))
    }, 1000)

    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    if (!giftOpened) return undefined

    const rotation = window.setInterval(() => {
      setMessageVisible(false)
      const reveal = window.setTimeout(() => {
        const nextIndex = (messageIndexRef.current + 1) % messages.length
        if (nextIndex === 0) {
          setMessageEmojis((current) => shuffleEmojis(current, current[current.length - 1]))
        }
        messageIndexRef.current = nextIndex
        setMessageIndex(nextIndex)
        setMessageVisible(true)
      }, 800)
      timeouts.push(reveal)
    }, 4500)

    const timeouts = []
    return () => {
      window.clearInterval(rotation)
      timeouts.forEach(window.clearTimeout)
    }
  }, [giftOpened])

  useEffect(() => {
    const row = messageRowRef.current
    const message = messageTextRef.current
    if (!row || !message || typeof ResizeObserver === 'undefined') return undefined

    const alignHeartbeats = () => {
      const range = document.createRange()
      range.selectNodeContents(message)
      const fragments = [...range.getClientRects()].filter((rect) => rect.width > 0 && rect.height > 0)
      const lines = new Map()

      fragments.forEach((rect) => {
        const lineTop = Math.round(rect.top)
        const line = lines.get(lineTop) ?? { left: rect.left, right: rect.right }
        line.left = Math.min(line.left, rect.left)
        line.right = Math.max(line.right, rect.right)
        lines.set(lineTop, line)
      })

      if (lines.size < 2) {
        row.classList.remove('has-multiline-wish')
        row.style.setProperty('--wish-line-inset', '0px')
        return
      }

      const widestLine = Math.max(...[...lines.values()].map((line) => line.right - line.left))
      const unusedSideSpace = Math.max(0, (message.getBoundingClientRect().width - widestLine) / 2)
      row.style.setProperty('--wish-line-inset', `${unusedSideSpace}px`)
      row.classList.add('has-multiline-wish')
    }

    let frame = window.requestAnimationFrame(alignHeartbeats)
    const observer = new ResizeObserver(() => {
      window.cancelAnimationFrame(frame)
      frame = window.requestAnimationFrame(alignHeartbeats)
    })
    observer.observe(row)

    return () => {
      window.cancelAnimationFrame(frame)
      observer.disconnect()
    }
  }, [messageIndex])

  const totalSeconds = Math.floor(remaining / 1000)
  const units = [
    ['DAYS', Math.floor(totalSeconds / 86400)],
    ['HOURS', Math.floor((totalSeconds % 86400) / 3600)],
    ['MINUTES', Math.floor((totalSeconds % 3600) / 60)],
    ['SECONDS', totalSeconds % 60],
  ]

  if (!giftOpened) {
    return (
      <GiftBox
        title={giftTitleVisible ? 'Oii En Alagiye... 🥰' : ' '}
        invitationText="I Love You Di En Alagu Dhevatha Chella Thanga Peralagi Pondatiyeee... 💋"
        buttonLabel="Open Panri Ennavaley... 😍"
        sealMonogram="PB"
        sealLabel="I Love You Alage... 💖"
        hintText=""
        untyingText=""
        openingText=""
        enableSound={false}
        onStageChange={handleGiftStageChange}
        onOpenComplete={handleGiftOpenComplete}
      />
    )
  }

  return (
    <main className="model-three birthday-experience-reveal">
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
        <div
          ref={messageRowRef}
          className="scene-message-row"
          style={{ '--wish-hue': `${330 + ((messageIndex * 11) % 50)}deg` }}
        >
          <HeartbeatAccent side="left" />
          <p
            ref={messageTextRef}
            className={messageVisible ? 'scene-message is-visible' : 'scene-message'}
            aria-live="polite"
          >
            “{messages[messageIndex]} <span className="scene-message-emoji" aria-hidden="true">{messageEmojis[messageIndex]}</span>”
          </p>
          <HeartbeatAccent side="right" />
        </div>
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
