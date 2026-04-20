import { demoData } from '../utils/demoData.js'
import { getTodayDate } from '../utils/date.js'

const STORAGE_KEY = 'mindtrack-app-data'

function simulateDelay() {
  return new Promise((resolve) => {
    window.setTimeout(resolve, 250)
  })
}

function uid(prefix) {
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}`
}

function parseData() {
  const raw = window.localStorage.getItem(STORAGE_KEY)

  if (!raw) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(demoData))
    return structuredClone(demoData)
  }

  return JSON.parse(raw)
}

function saveData(data) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  return data
}

export async function getAppData() {
  await simulateDelay()
  return parseData()
}

export async function createMoodLog(payload) {
  await simulateDelay()

  const data = parseData()
  const logIndex = data.moodLogs.findIndex((log) => log.date === payload.date)
  const entry = {
    id: logIndex >= 0 ? data.moodLogs[logIndex].id : uid('mood'),
    date: payload.date,
    mood: Number(payload.mood),
    energy: Number(payload.energy),
    stress: Number(payload.stress),
    sleepHours: Number(payload.sleepHours),
    notes: payload.notes.trim(),
    tags: payload.tags
      .split(',')
      .map((tag) => tag.trim())
      .filter(Boolean),
  }

  if (logIndex >= 0) {
    data.moodLogs[logIndex] = entry
  } else {
    data.moodLogs.push(entry)
  }

  data.moodLogs.sort((a, b) => a.date.localeCompare(b.date))
  saveData(data)
}

export async function createHabit(payload) {
  await simulateDelay()

  const data = parseData()
  data.habits.unshift({
    id: uid('habit'),
    name: payload.name.trim(),
    category: payload.category,
    color: payload.color,
    targetDays: Number(payload.targetDays),
    createdAt: new Date().toISOString(),
    completedDates: [],
  })
  saveData(data)
}

export async function updateHabit(habitId, payload) {
  await simulateDelay()

  const data = parseData()
  data.habits = data.habits.map((habit) =>
    habit.id === habitId
      ? {
          ...habit,
          name: payload.name.trim(),
          category: payload.category,
          color: payload.color,
          targetDays: Number(payload.targetDays),
        }
      : habit,
  )
  saveData(data)
}

export async function deleteHabit(habitId) {
  await simulateDelay()

  const data = parseData()
  data.habits = data.habits.filter((habit) => habit.id !== habitId)
  saveData(data)
}

export async function toggleHabitCompletion(habitId, date = getTodayDate()) {
  await simulateDelay()

  const data = parseData()
  data.habits = data.habits.map((habit) => {
    if (habit.id !== habitId) {
      return habit
    }

    const completedDates = habit.completedDates.includes(date)
      ? habit.completedDates.filter((entryDate) => entryDate !== date)
      : [...habit.completedDates, date]

    return {
      ...habit,
      completedDates: completedDates.sort(),
    }
  })

  saveData(data)
}

export async function createJournalEntry(payload) {
  await simulateDelay()

  const data = parseData()
  data.journalEntries.unshift({
    id: uid('journal'),
    date: payload.date,
    title: payload.title.trim(),
    content: payload.content.trim(),
    mood: Number(payload.mood),
    createdAt: new Date().toISOString(),
  })
  saveData(data)
}
