// calendar.js

// Простой календарь на input[type="date"]
export function initCalendar(selector) {
    const input = document.querySelector(selector)
    if (!input) return

    input.addEventListener('change', (e) => {
        console.log('Выбрана дата:', e.target.value)
    })
}

// Пример: установка сегодняшней даты
export function setToday(selector) {
    const input = document.querySelector(selector)
    if (!input) return

    const today = new Date().toISOString().split('T')[0]
    input.value = today
}
