import { useEffect, useState } from 'react'
import { ENERGY_PER_SECOND, OFFLINE_LIMIT, PRICE_GROWTH, UPGRADES } from './settings.js'

// ---------- Правила игры ----------

export const perTap = (game) => 1 + game.levels.paw
export const perSecond = (game) => game.levels.tea + game.levels.plov * 5
export const maxEnergy = (game) => 500 + game.levels.battery * 250
export const priceOf = (game, id) => Math.round(UPGRADES[id].price * PRICE_GROWTH ** game.levels[id])

// ---------- Загрузка сохранённой игры ----------

function loadGame() {
  const start = {
    coins: 0, // монеты сейчас
    total: 0, // заработано за всё время (для уровня)
    energy: 500,
    levels: { paw: 0, battery: 0, tea: 0, plov: 0 },
    savedAt: Date.now(), // до какого момента уже начислен доход
  }
  try {
    const saved = JSON.parse(localStorage.getItem('hamster'))
    return { ...start, ...saved, levels: { ...start.levels, ...saved?.levels } }
  } catch {
    return start
  }
}

// Начисляем доход и энергию за прошедшие секунды
function passTime(game, now) {
  const seconds = Math.floor((now - game.savedAt) / 1000)
  if (seconds <= 0) return game
  const income = perSecond(game) * Math.min(seconds, OFFLINE_LIMIT)
  return {
    ...game,
    coins: game.coins + income,
    total: game.total + income,
    energy: Math.min(maxEnergy(game), game.energy + ENERGY_PER_SECOND * seconds),
    savedAt: game.savedAt + seconds * 1000,
  }
}

// ---------- Свой хук: состояние игры и действия ----------

export function useGame() {
  const [game, setGame] = useState(loadGame)

  // Сохраняем игру при каждом изменении
  useEffect(() => {
    try {
      localStorage.setItem('hamster', JSON.stringify(game))
    } catch {
      // Хранилище недоступно: играть можно, но без сохранения
    }
  }, [game])

  // Каждую секунду начисляем доход и энергию
  useEffect(() => {
    function tick() {
      const now = Date.now()
      setGame((prev) => passTime(prev, now))
    }
    tick()
    const timer = setInterval(tick, 1000)
    return () => clearInterval(timer)
  }, [])

  function tap() {
    setGame((prev) => {
      if (prev.energy < 1) return prev
      const amount = perTap(prev)
      return {
        ...prev,
        coins: prev.coins + amount,
        total: prev.total + amount,
        energy: prev.energy - 1,
      }
    })
  }

  function buy(id) {
    setGame((prev) => {
      const price = priceOf(prev, id)
      if (prev.coins < price) return prev
      return {
        ...prev,
        coins: prev.coins - price,
        levels: { ...prev.levels, [id]: prev.levels[id] + 1 },
      }
    })
  }

  return { game, tap, buy }
}
