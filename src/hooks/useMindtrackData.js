import { useEffect, useMemo, useState } from 'react'
import { buildWeeklyReport, calculateDashboardMetrics, computeInsights } from '../utils/insights.js'
import {
  createHabit,
  createJournalEntry,
  createMoodLog,
  deleteHabit,
  getAppData,
  toggleHabitCompletion,
  updateHabit,
} from '../services/storageService.js'

function useMindtrackData() {
  const [state, setState] = useState({
    user: null,
    habits: [],
    moodLogs: [],
    journalEntries: [],
  })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    async function loadData() {
      setLoading(true)
      setError('')

      try {
        const data = await getAppData()

        if (active) {
          setState(data)
        }
      } catch (loadError) {
        if (active) {
          setError(loadError.message || 'Unable to load your wellness data.')
        }
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    loadData()

    return () => {
      active = false
    }
  }, [])

  const insights = useMemo(
    () => computeInsights(state.moodLogs, state.habits, state.journalEntries),
    [state.moodLogs, state.habits, state.journalEntries],
  )

  const metrics = useMemo(
    () => calculateDashboardMetrics(state.moodLogs, state.habits),
    [state.moodLogs, state.habits],
  )

  const weeklyReport = useMemo(
    () => buildWeeklyReport(state.moodLogs, state.habits, state.journalEntries, insights),
    [state.moodLogs, state.habits, state.journalEntries, insights],
  )

  async function refreshData() {
    const data = await getAppData()
    setState(data)
  }

  async function addMoodLog(payload) {
    setError('')

    try {
      await createMoodLog(payload)
      await refreshData()
    } catch (actionError) {
      setError(actionError.message || 'Unable to save mood log.')
      throw actionError
    }
  }

  async function addHabit(payload) {
    setError('')

    try {
      await createHabit(payload)
      await refreshData()
    } catch (actionError) {
      setError(actionError.message || 'Unable to create habit.')
      throw actionError
    }
  }

  async function saveHabit(habitId, payload) {
    setError('')

    try {
      await updateHabit(habitId, payload)
      await refreshData()
    } catch (actionError) {
      setError(actionError.message || 'Unable to update habit.')
      throw actionError
    }
  }

  async function removeHabit(habitId) {
    setError('')

    try {
      await deleteHabit(habitId)
      await refreshData()
    } catch (actionError) {
      setError(actionError.message || 'Unable to delete habit.')
      throw actionError
    }
  }

  async function toggleHabit(habitId, date) {
    setError('')

    try {
      await toggleHabitCompletion(habitId, date)
      await refreshData()
    } catch (actionError) {
      setError(actionError.message || 'Unable to update habit status.')
      throw actionError
    }
  }

  async function addJournalEntry(payload) {
    setError('')

    try {
      await createJournalEntry(payload)
      await refreshData()
    } catch (actionError) {
      setError(actionError.message || 'Unable to save journal entry.')
      throw actionError
    }
  }

  return {
    ...state,
    addHabit,
    addJournalEntry,
    addMoodLog,
    error,
    insights,
    loading,
    metrics,
    refreshData,
    removeHabit,
    saveHabit,
    toggleHabit,
    weeklyReport,
  }
}

export default useMindtrackData
