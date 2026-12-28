import { LEVELS } from '../settings.js'

export default function Level({ total }) {
  const index = LEVELS.findLastIndex((level) => total >= level.from)
  const level = LEVELS[index]
  const next = LEVELS[index + 1]
  const progress = next ? (total - level.from) / (next.from - level.from) : 1

  return (
    <div className="level">
      <div className="level-text">
        <span>
          {index + 1}. {level.name}
        </span>
        <span>
          {next
            ? `${total.toLocaleString('ru-RU')} / ${next.from.toLocaleString('ru-RU')}`
            : 'Высший уровень!'}
        </span>
      </div>
      <div className="track">
        <div style={{ width: `${progress * 100}%` }} />
      </div>
    </div>
  )
}
