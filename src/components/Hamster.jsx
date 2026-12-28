import { useRef, useState } from 'react'
import { vibrate } from '../telegram.js'

export default function Hamster({ amount, canTap, onTap }) {
  const [pressed, setPressed] = useState(false)
  const [pluses, setPluses] = useState([]) // вылетающие «+1»
  const nextId = useRef(0)

  function tapAt(x, y) {
    if (!canTap) return // энергия кончилась, ждём
    onTap()
    vibrate()
    nextId.current += 1
    const plus = { id: nextId.current, text: `+${amount}`, x, y }
    setPluses((prev) => [...prev, plus])
  }

  function removePlus(id) {
    setPluses((prev) => prev.filter((plus) => plus.id !== id))
  }

  // Срабатывает для каждого пальца отдельно
  function handlePointerDown(event) {
    setPressed(true)
    tapAt(event.clientX, event.clientY)
  }

  // Тап с клавиатуры (Enter или пробел)
  function handleClick(event) {
    if (event.detail !== 0) return
    const box = event.currentTarget.getBoundingClientRect()
    tapAt(box.left + box.width / 2, box.top + box.height / 2)
  }

  return (
    <div className="stage">
      <button
        className={pressed ? 'hero pressed' : 'hero'}
        aria-label="Тапнуть по хомяку"
        onPointerDown={handlePointerDown}
        onPointerUp={() => setPressed(false)}
        onPointerCancel={() => setPressed(false)}
        onPointerLeave={() => setPressed(false)}
        onClick={handleClick}
      >
    <svg viewBox="0 0 200 200" aria-hidden="true">
      {/* уши */}
      <circle cx="52" cy="72" r="20" fill="#b9682c"/><circle cx="52" cy="72" r="11" fill="#f2a7a0"/>
      <circle cx="148" cy="72" r="20" fill="#b9682c"/><circle cx="148" cy="72" r="11" fill="#f2a7a0"/>
      {/* голова и щёки */}
      <ellipse cx="100" cy="112" rx="66" ry="60" fill="#d9853b"/>
      <ellipse cx="68" cy="132" rx="32" ry="28" fill="#fff0d8"/>
      <ellipse cx="132" cy="132" rx="32" ry="28" fill="#fff0d8"/>
      <ellipse cx="100" cy="142" rx="30" ry="27" fill="#fff0d8"/>
      <circle cx="52" cy="130" r="9" fill="#f7a394"/><circle cx="148" cy="130" r="9" fill="#f7a394"/>
      {/* глаза */}
      <circle cx="76" cy="104" r="10" fill="#2a1410"/><circle cx="79" cy="100" r="3.5" fill="#fff"/>
      <circle cx="124" cy="104" r="10" fill="#2a1410"/><circle cx="127" cy="100" r="3.5" fill="#fff"/>
      {/* нос, рот, зубы */}
      <ellipse cx="100" cy="121" rx="7" ry="5" fill="#c2475a"/>
      <rect x="94" y="135" width="12" height="12" rx="2" fill="#fff" stroke="#2a1410" strokeWidth="1.5"/>
      <path d="M84 131 Q92 140 100 131 Q108 140 116 131" fill="none" stroke="#2a1410" strokeWidth="3" strokeLinecap="round"/>
      {/* тюбетейка */}
      <path d="M55 70 Q60 28 100 26 Q140 28 145 70 Q100 54 55 70Z" fill="#14473f"/>
      <path d="M55 70 Q100 54 145 70 L143 59 Q100 43 57 59Z" fill="#fff4e2"/>
      <path d="M80 47 q-7 -8 1 -14 q8 6 -1 14Z M100 43 q-7 -8 0 -14 q7 6 0 14Z M120 47 q-9 -8 -1 -14 q8 6 1 14Z" fill="#fff4e2"/>
      <path d="M66 59 l5 -4 5 4 -5 4Z M95 53 l5 -4 5 4 -5 4Z M124 58 l5 -4 5 4 -5 4Z" fill="#c2273f"/>
    </svg>
      </button>

      {pluses.map((plus) => (
        <div
          key={plus.id}
          className="plus"
          style={{ left: plus.x, top: plus.y }}
          onAnimationEnd={() => removePlus(plus.id)}
        >
          {plus.text}
        </div>
      ))}
    </div>
  )
}
