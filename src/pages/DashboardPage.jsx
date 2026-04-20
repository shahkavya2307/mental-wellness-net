import { useState } from 'react'
import useAppContext from '../hooks/useAppContext.js'
import ChartsPanel from '../components/ChartsPanel.jsx'
import HabitForm from '../components/HabitForm.jsx'
import HabitList from '../components/HabitList.jsx'
import InsightList from '../components/InsightList.jsx'
import MoodForm from '../components/MoodForm.jsx'
import SectionCard from '../components/SectionCard.jsx'
import StatCard from '../components/StatCard.jsx'
import WeeklyReport from '../components/WeeklyReport.jsx'

function DashboardPage() {
  const {
    addHabit,
    addMoodLog,
    error,
    habits,
    insights,
    loading,
    metrics,
    removeHabit,
    saveHabit,
    toggleHabit,
    weeklyReport,
  } = useAppContext()
  const [showHabitForm, setShowHabitForm] = useState(false)

  if (loading) {
    return <div className="rounded-[28px] bg-white p-10 text-center text-slate-500">Loading wellness data...</div>
  }

  return (
    <div className="space-y-6">
      <section className="rounded-[32px] bg-gradient-to-r from-teal-900 via-teal-800 to-emerald-700 p-6 text-white shadow-lg">
        <p className="text-sm uppercase tracking-[0.3em] text-emerald-100">Overview</p>
        <h2 className="mt-3 max-w-2xl text-3xl font-semibold">
          Understand why a week felt heavy, not just whether you checked a box.
        </h2>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-emerald-50">
          MindTrack combines daily mood, sleep, habits, and reflections to surface patterns like
          low-mood days after poor sleep or stronger energy after consistent routines.
        </p>
      </section>

      {error ? (
        <div className="rounded-[24px] border border-rose-200 bg-rose-50 px-5 py-4 text-sm text-rose-700">
          {error}
        </div>
      ) : null}

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Avg mood (7d)" value={metrics.averageMood} accent="#99f6e4" />
        <StatCard label="Avg sleep (7d)" value={`${metrics.averageSleep}h`} accent="#c4b5fd" />
        <StatCard label="Mood check-ins" value={metrics.checkIns} accent="#fdba74" />
        <StatCard label="Habit completions" value={metrics.habitCompletions} accent="#86efac" />
      </div>

      <InsightList cards={insights.cards} />

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <SectionCard title="Daily mood logging" subtitle="Capture emotional state, sleep, energy, stress, and triggers.">
          <MoodForm onSubmit={addMoodLog} />
        </SectionCard>

        <SectionCard title="Pattern trends" subtitle="Seven-day view of mood, sleep, and stress.">
          <ChartsPanel data={insights.chartData} />
        </SectionCard>
      </div>

      <SectionCard
        title="Habit tracker"
        subtitle="Create habits with weekly targets, then mark daily completions."
        action={
          <button
            className="rounded-2xl bg-slate-900 px-4 py-2 text-sm font-medium text-white"
            onClick={() => setShowHabitForm((current) => !current)}
            type="button"
          >
            {showHabitForm ? 'Hide form' : 'Add habit'}
          </button>
        }
      >
        <div className="space-y-4">
          {showHabitForm ? (
            <HabitForm
              onSubmit={async (payload) => {
                await addHabit(payload)
                setShowHabitForm(false)
              }}
            />
          ) : null}
          <HabitList habits={habits} onDelete={removeHabit} onSave={saveHabit} onToggle={toggleHabit} />
        </div>
      </SectionCard>

      <WeeklyReport report={weeklyReport} />
    </div>
  )
}

export default DashboardPage
