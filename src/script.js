// Плавный скролл к элементу по ID
export function scrollToElementById(id) {
    const el = document.getElementById(id)
    if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
    }
}

// Генерация случайного ID (например, для товара)
export function generateRandomId(prefix = 'id') {
    return `${prefix}-${Math.random().toString(36).substr(2, 9)}`
}

// Проверка, является ли строка числом
export function isValidNumber(value) {
    return !isNaN(parseFloat(value)) && isFinite(value)
}
