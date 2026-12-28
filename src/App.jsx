import { useRef } from 'react'
import Hamster from './components/Hamster.jsx'
import Level from './components/Level.jsx'
import Shop from './components/Shop.jsx'
import { playerName } from './telegram.js'
import { maxEnergy, perSecond, perTap, useGame } from './useGame.js'

export default function App() {
  const { game, tap, buy } = useGame()
  const shop = useRef(null)

  return (
    <>
      <main className="game">
        <div className="top">
          <span className="player">{playerName}</span>
          <span className="income">+{perSecond(game).toLocaleString('ru-RU')} в секунду</span>
        </div>

        <div className="coins">
          <span className="coin" />
          <span>{game.coins.toLocaleString('ru-RU')}</span>
        </div>

        <Level total={game.total} />

        <Hamster amount={perTap(game)} canTap={game.energy >= 1} onTap={tap} />

        <div className="bottom">
          <span className="energy">
            ⚡ {game.energy} / {maxEnergy(game)}
          </span>
          <button className="open-shop" onClick={() => shop.current.showModal()}>
            Улучшения
          </button>
        </div>
      </main>

      <Shop ref={shop} game={game} onBuy={buy} />
    </>
  )
}
