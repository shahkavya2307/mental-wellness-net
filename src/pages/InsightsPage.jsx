import useAppContext from '../hooks/useAppContext.js'
import SectionCard from '../components/SectionCard.jsx'

function InsightsPage() {
  const { insights, weeklyReport } = useAppContext()

  return (
    <div className="space-y-6">
      <SectionCard
        title="Correlation insights"
        subtitle="Simple logic, meaningful interpretation. No heavy AI needed."
      >
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-[28px] bg-slate-50 p-5">
            <h3 className="text-lg font-semibold text-slate-900">Mood trend summary</h3>
            <div className="mt-4 space-y-3 text-sm text-slate-600">
              {insights.moodTrend.map((trend) => (
                <p key={trend} className="rounded-2xl bg-white px-4 py-3 shadow-sm">
                  {trend}
                </p>
              ))}
            </div>
          </div>

          <div className="rounded-[28px] bg-slate-50 p-5">
            <h3 className="text-lg font-semibold text-slate-900">Top emotional triggers</h3>
            <div className="mt-4 space-y-3">
              {insights.triggerSummary.length ? (
                insights.triggerSummary.map((item) => (
                  <div key={item.trigger} className="flex items-center justify-between rounded-2xl bg-white px-4 py-3 shadow-sm">
                    <span className="text-sm font-medium text-slate-700">{item.trigger}</span>
                    <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
                      {item.count} low-mood day(s)
                    </span>
                  </div>
                ))
              ) : (
                <p className="rounded-2xl bg-white px-4 py-3 text-sm text-slate-500 shadow-sm">
                  Add trigger tags on mood logs to generate this section.
                </p>
              )}
            </div>
          </div>
        </div>
      </SectionCard>

      <SectionCard title="Habit consistency" subtitle="Weekly target versus actual completion.">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {insights.habitConsistency.map((habit) => (
            <div key={habit.name} className="rounded-[28px] border border-slate-200 bg-white p-5">
              <p className="text-lg font-semibold text-slate-900">{habit.name}</p>
              <p className="mt-2 text-sm text-slate-500">
                {habit.completed}/{habit.targetDays} target days this week
              </p>
              <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-teal-700"
                  style={{
                    width: `${Math.min((habit.completed / habit.targetDays) * 100, 100)}%`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="Weekly report architecture" subtitle="A clean talking point for your README and viva/demo.">
        <div className="rounded-[28px] bg-slate-900 p-6 text-sm leading-7 text-slate-200">
          <p>{weeklyReport.headline}</p>
          <p className="mt-4">
            The app stores mood logs, habits, and journal entries separately, then computes derived
            insight cards through memoized utilities. This creates a strong explanation for
            architecture decisions: storage layer, context layer, and interpretation layer.
          </p>
        </div>
      </SectionCard>
    </div>
  )
}

export default InsightsPage
