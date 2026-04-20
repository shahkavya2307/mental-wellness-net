import { useState } from 'react'
import HabitForm from './HabitForm.jsx'
import { getTodayDate } from '../utils/date.js'

function HabitList({ habits, onDelete, onSave, onToggle }) {
  const [editingHabitId, setEditingHabitId] = useState('')

  return (
    <div className="space-y-4">
      {habits.length ? (
        habits.map((habit) => {
          const isEditing = editingHabitId === habit.id
          const completedToday = habit.completedDates.includes(getTodayDate())

          return (
            <div key={habit.id} className="rounded-[28px] border border-slate-200 bg-slate-50 p-4">
              {isEditing ? (
                <HabitForm
                  habit={habit}
                  onCancel={() => setEditingHabitId('')}
                  onSubmit={async (payload) => {
                    await onSave(habit.id, payload)
                    setEditingHabitId('')
                  }}
                />
              ) : (
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  <div className="flex items-start gap-4">
                    <span
                      className="mt-1 h-4 w-4 rounded-full"
                      style={{ backgroundColor: habit.color }}
                    />
                    <div>
                      <p className="text-lg font-semibold text-slate-900">{habit.name}</p>
                      <p className="mt-1 text-sm text-slate-500">
                        {habit.category} • {habit.completedDates.length} total completions • {habit.targetDays}/week target
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <button
                      className={`rounded-2xl px-4 py-2 text-sm font-medium ${
                        completedToday
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-slate-900 text-white'
                      }`}
                      onClick={() => onToggle(habit.id, getTodayDate())}
                      type="button"
                    >
                      {completedToday ? 'Completed today' : 'Mark today'}
                    </button>
                    <button
                      className="rounded-2xl border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700"
                      onClick={() => setEditingHabitId(habit.id)}
                      type="button"
                    >
                      Edit
                    </button>
                    <button
                      className="rounded-2xl border border-rose-200 px-4 py-2 text-sm font-medium text-rose-700"
                      onClick={() => onDelete(habit.id)}
                      type="button"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              )}
            </div>
          )
        })
      ) : (
        <div className="rounded-[28px] border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-slate-500">
          No habits yet. Add one with a weekly target so the insight engine has something meaningful to compare.
        </div>
      )}
    </div>
  )
}

export default HabitList
