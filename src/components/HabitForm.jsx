import { useEffect, useRef, useState } from 'react'

const initialState = {
  name: '',
  category: 'Mindset',
  color: '#0f766e',
  targetDays: 4,
}

function HabitForm({ habit, onCancel, onSubmit }) {
  const [form, setForm] = useState(habit || initialState)
  const [saving, setSaving] = useState(false)
  const nameRef = useRef(null)

  useEffect(() => {
    nameRef.current?.focus()
  }, [])

  async function handleSubmit(event) {
    event.preventDefault()
    setSaving(true)

    try {
      await onSubmit(form)
      if (!habit) {
        setForm(initialState)
      }
    } finally {
      setSaving(false)
    }
  }

  return (
    <form className="grid gap-4 rounded-[28px] border border-dashed border-slate-300 bg-slate-50 p-4" onSubmit={handleSubmit}>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="grid gap-2 text-sm text-slate-600">
          Habit name
          <input
            ref={nameRef}
            className="rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-teal-500"
            value={form.name}
            onChange={(event) => setForm({ ...form, name: event.target.value })}
            placeholder="Example: No phone during breakfast"
            required
          />
        </label>
        <label className="grid gap-2 text-sm text-slate-600">
          Category
          <select
            className="rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-teal-500"
            value={form.category}
            onChange={(event) => setForm({ ...form, category: event.target.value })}
          >
            <option>Mindset</option>
            <option>Recovery</option>
            <option>Movement</option>
            <option>Study</option>
          </select>
        </label>
        <label className="grid gap-2 text-sm text-slate-600">
          Target days per week
          <input
            className="rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-teal-500"
            type="number"
            min="1"
            max="7"
            value={form.targetDays}
            onChange={(event) => setForm({ ...form, targetDays: event.target.value })}
          />
        </label>
        <label className="grid gap-2 text-sm text-slate-600">
          Accent color
          <input
            className="h-12 rounded-2xl border border-slate-200 bg-white px-2 py-2 outline-none focus:border-teal-500"
            type="color"
            value={form.color}
            onChange={(event) => setForm({ ...form, color: event.target.value })}
          />
        </label>
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          className="rounded-2xl bg-slate-900 px-5 py-3 text-sm font-medium text-white disabled:opacity-60"
          disabled={saving}
          type="submit"
        >
          {saving ? 'Saving...' : habit ? 'Update habit' : 'Create habit'}
        </button>
        {habit ? (
          <button
            className="rounded-2xl border border-slate-300 px-5 py-3 text-sm font-medium text-slate-700"
            type="button"
            onClick={onCancel}
          >
            Cancel
          </button>
        ) : null}
      </div>
    </form>
  )
}

export default HabitForm
