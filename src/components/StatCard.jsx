function StatCard({ label, value, accent }) {
  return (
    <div className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-sm text-slate-500">{label}</p>
      <div className="mt-4 flex items-end justify-between gap-3">
        <p className="text-3xl font-semibold text-slate-900">{value}</p>
        <div className="h-10 w-10 rounded-2xl" style={{ backgroundColor: accent }} />
      </div>
    </div>
  )
}

export default StatCard
