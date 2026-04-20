import useAppContext from '../hooks/useAppContext.js'
import JournalForm from '../components/JournalForm.jsx'
import SectionCard from '../components/SectionCard.jsx'
import { formatDate } from '../utils/date.js'

function JournalPage() {
  const { addJournalEntry, journalEntries } = useAppContext()

  return (
    <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
      <SectionCard
        title="Reflection journal"
        subtitle="Capture context behind the numbers so your reports feel human, not robotic."
      >
        <JournalForm onSubmit={addJournalEntry} />
      </SectionCard>

      <SectionCard title="Recent reflections" subtitle="Useful for weekly reports and pattern reviews.">
        <div className="space-y-4">
          {journalEntries.length ? (
            journalEntries.map((entry) => (
              <article key={entry.id} className="rounded-[28px] border border-slate-200 bg-slate-50 p-5">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-lg font-semibold text-slate-900">{entry.title}</h3>
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-600">
                    {formatDate(entry.date)}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-7 text-slate-600">{entry.content}</p>
                <p className="mt-4 text-xs uppercase tracking-[0.25em] text-teal-700">
                  Reflection mood: {entry.mood}/10
                </p>
              </article>
            ))
          ) : (
            <div className="rounded-[28px] border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-slate-500">
              No reflections yet. Add one to improve trigger explanations and weekly summaries.
            </div>
          )}
        </div>
      </SectionCard>
    </div>
  )
}

export default JournalPage
