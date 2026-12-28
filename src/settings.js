// Настройки игры: меняй смело!

export const UPGRADES = {
  paw: { icon: '🐾', name: 'Сильная лапа', info: '+1 монета за тап', price: 50 },
  battery: { icon: '🔋', name: 'Батарейка', info: '+250 к запасу энергии', price: 100 },
  tea: { icon: '🍵', name: 'Чайхана', info: '+1 монета в секунду', price: 200 },
  plov: { icon: '🍚', name: 'Плов-центр', info: '+5 монет в секунду', price: 900 },
}

export const LEVELS = [
  { name: 'Малыш', from: 0 },
  { name: 'Торговец', from: 500 },
  { name: 'Хозяин лавки', from: 5000 },
  { name: 'Богач', from: 25000 },
  { name: 'Король Памира', from: 100000 },
]

export const PRICE_GROWTH = 1.6 // во сколько раз дорожает каждая покупка
export const ENERGY_PER_SECOND = 3 // как быстро возвращается энергия
export const OFFLINE_LIMIT = 3 * 3600 // пока игра закрыта, доход копится не больше 3 часов
