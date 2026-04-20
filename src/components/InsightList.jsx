function InsightList({ cards }) {
  const toneClasses = {
    positive: 'from-emerald-50 to-white border-emerald-200',
    warning: 'from-amber-50 to-white border-amber-200',
    neutral: 'from-slate-50 to-white border-slate-200',
  }

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {cards.map((card) => (
        <article
          key={card.title}
          className={`rounded-[28px] border bg-gradient-to-br p-5 ${toneClasses[card.tone] || toneClasses.neutral}`}
        >
          <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Insight</p>
          <h3 className="mt-3 text-lg font-semibold text-slate-900">{card.title}</h3>
          <p className="mt-3 text-sm leading-6 text-slate-600">{card.description}</p>
        </article>
      ))}
    </div>
  )
}

export default InsightList
