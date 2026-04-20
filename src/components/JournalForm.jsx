import { useState } from 'react'
import { getTodayDate } from '../utils/date.js'

function JournalForm({ onSubmit }) {
  const [form, setForm] = useState({
    date: getTodayDate(),
    title: '',
    content: '',
    mood: 7,
  })
  const [saving, setSaving] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setSaving(true)

    try {
      await onSubmit(form)
      setForm((current) => ({ ...current, title: '', content: '', mood: 7 }))
    } finally {
      setSaving(false)
    }
  }

  return (
    <form className="grid gap-4" onSubmit={handleSubmit}>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="grid gap-2 text-sm text-slate-600">
          Date
          <input
            className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-teal-500"
            type="date"
            value={form.date}
            onChange={(event) => setForm({ ...form, date: event.target.value })}
          />
        </label>
        <label className="grid gap-2 text-sm text-slate-600">
          Mood after reflection
          <input
            className="accent-teal-700"
            type="range"
            min="1"
            max="10"
            value={form.mood}
            onChange={(event) => setForm({ ...form, mood: event.target.value })}
          />
        </label>
      </div>
      <label className="grid gap-2 text-sm text-slate-600">
        Title
        <input
          className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-teal-500"
          value={form.title}
          placeholder="What stood out today?"
          onChange={(event) => setForm({ ...form, title: event.target.value })}
          required
        />
      </label>
      <label className="grid gap-2 text-sm text-slate-600">
        Reflection
        <textarea
          className="min-h-32 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-teal-500"
          value={form.content}
          placeholder="Describe what helped, what drained you, and what pattern you noticed."
          onChange={(event) => setForm({ ...form, content: event.target.value })}
          required
        />
      </label>
      <button
        className="inline-flex items-center justify-center rounded-2xl bg-slate-900 px-5 py-3 font-medium text-white transition hover:bg-slate-800 disabled:opacity-60"
        disabled={saving}
        type="submit"
      >
        {saving ? 'Saving reflection...' : 'Save reflection'}
      </button>
    </form>
  )
}

export default JournalForm
