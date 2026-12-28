// Объект Telegram. Его даёт скрипт, подключённый в index.html
export const tg = window.Telegram?.WebApp

const COLOR = '#3a0d1c'

tg?.ready()  // страница загрузилась
tg?.expand() // открыть на всю высоту

if (tg?.isVersionAtLeast('6.1')) {
  tg.setHeaderColor(COLOR)
  tg.setBackgroundColor(COLOR)
}

// Чтобы игра не закрывалась, если палец съехал вниз
if (tg?.isVersionAtLeast('7.7')) tg.disableVerticalSwipes()

// Имя игрока. Оно есть, когда игру открыли кнопкой Play now в боте
export const playerName = tg?.initDataUnsafe?.user?.first_name ?? 'Игрок'

// Телефон чуть вибрирует
export function vibrate() {
  if (tg?.isVersionAtLeast('6.1')) tg.HapticFeedback.impactOccurred('light')
}
