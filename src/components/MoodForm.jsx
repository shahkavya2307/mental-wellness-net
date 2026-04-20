import { useState } from 'react'
import { getTodayDate } from '../utils/date.js'

const initialState = {
  date: getTodayDate(),
  mood: 7,
  energy: 6,
  stress: 4,
  sleepHours: 7,
  notes: '',
  tags: '',
}

function MoodForm({ onSubmit }) {
  const [form, setForm] = useState(initialState)
  const [saving, setSaving] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setSaving(true)

    try {
      await onSubmit(form)
      setForm((current) => ({
        ...initialState,
        date: current.date,
      }))
    } finally {
      setSaving(false)
    }
  }

  return (
    <form className="grid gap-4" onSubmit={handleSubmit}>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <label className="grid gap-2 text-sm text-slate-600">
          Date
          <input
            className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-teal-500"
            type="date"
            value={form.date}
            onChange={(event) => setForm({ ...form, date: event.target.value })}
          />
        </label>

        {[
          ['Mood', 'mood'],
          ['Energy', 'energy'],
          ['Stress', 'stress'],
          ['Sleep hours', 'sleepHours', 'number', 0, 12, 0.5],
        ].map(([label, key, type = 'range', min = 1, max = 10, step = 1]) => (
          <label key={key} className="grid gap-2 text-sm text-slate-600">
            <span className="flex items-center justify-between">
              {label}
              <strong className="text-slate-900">{form[key]}</strong>
            </span>
            <input
              className="accent-teal-700"
              type={type}
              min={min}
              max={max}
              step={step}
              value={form[key]}
              onChange={(event) => setForm({ ...form, [key]: event.target.value })}
            />
          </label>
        ))}
      </div>

      <label className="grid gap-2 text-sm text-slate-600">
        Short note
        <textarea
          className="min-h-24 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-teal-500"
          value={form.notes}
          placeholder="How did the day actually feel?"
          onChange={(event) => setForm({ ...form, notes: event.target.value })}
        />
      </label>

      <label className="grid gap-2 text-sm text-slate-600">
        Trigger tags
        <input
          className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-teal-500"
          value={form.tags}
          placeholder="low sleep, deadline, social, workout"
          onChange={(event) => setForm({ ...form, tags: event.target.value })}
        />
      </label>

      <button
        className="inline-flex items-center justify-center rounded-2xl bg-slate-900 px-5 py-3 font-medium text-white transition hover:bg-slate-800 disabled:opacity-60"
        disabled={saving}
        type="submit"
      >
        {saving ? 'Saving check-in...' : 'Save mood check-in'}
      </button>
    </form>
  )
}

export default MoodForm
