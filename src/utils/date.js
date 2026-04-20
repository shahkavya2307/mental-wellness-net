export function getTodayDate() {
  return new Date().toISOString().slice(0, 10)
}

export function formatDate(dateString, options = {}) {
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    ...options,
  }).format(new Date(dateString))
}

export function getRecentDates(days) {
  return Array.from({ length: days }, (_, index) => {
    const date = new Date()
    date.setDate(date.getDate() - (days - index - 1))
    return date.toISOString().slice(0, 10)
  })
}

export function isDateInLastNDays(dateString, days) {
  const target = new Date(dateString)
  const minDate = new Date()
  minDate.setDate(minDate.getDate() - (days - 1))
  minDate.setHours(0, 0, 0, 0)

  return target >= minDate
}
