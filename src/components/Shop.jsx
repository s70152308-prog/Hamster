import { UPGRADES } from '../settings.js'
import { priceOf } from '../useGame.js'

export default function Shop({ ref, game, onBuy }) {
  // Нажали мимо окна: закрываем
  function handleClick(event) {
    if (event.target === ref.current) ref.current.close()
  }

  return (
    <dialog ref={ref} aria-labelledby="shop-title" onClick={handleClick}>
      <div className="shop-head">
        <h2 id="shop-title">Улучшения</h2>
        <button className="close-shop" aria-label="Закрыть" onClick={() => ref.current.close()}>
          ×
        </button>
      </div>

      {Object.entries(UPGRADES).map(([id, upgrade]) => {
        const price = priceOf(game, id)
        return (
          <div className="item" key={id}>
            <span className="icon">{upgrade.icon}</span>
            <div className="info">
              <b>{upgrade.name}</b>
              <small>
                {upgrade.info}, уровень {game.levels[id]}
              </small>
            </div>
            <button
              className="buy"
              aria-label={`Купить: ${upgrade.name}`}
              disabled={game.coins < price}
              onClick={() => onBuy(id)}
            >
              {price.toLocaleString('ru-RU')}
            </button>
          </div>
        )
      })}
    </dialog>
  )
}
