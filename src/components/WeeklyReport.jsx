function WeeklyReport({ report }) {
  return (
    <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
      <div className="rounded-[28px] bg-slate-900 p-6 text-white">
        <p className="text-xs uppercase tracking-[0.3em] text-slate-300">Weekly report</p>
        <h3 className="mt-4 text-2xl font-semibold">{report.headline}</h3>
        <div className="mt-6 space-y-3 text-sm leading-6 text-slate-200">
          {report.highlights.map((highlight) => (
            <p key={highlight}>{highlight}</p>
          ))}
        </div>
      </div>
      <div className="rounded-[28px] border border-slate-200 bg-slate-50 p-6">
        <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Next actions</p>
        <div className="mt-4 space-y-3">
          {report.actions.map((action) => (
            <div key={action} className="rounded-2xl bg-white px-4 py-3 text-sm text-slate-700 shadow-sm">
              {action}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default WeeklyReport
