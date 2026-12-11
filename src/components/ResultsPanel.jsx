const results = [
  {
    label: 'Monthly EMI',
    description: 'Your estimated monthly installment',
    className: 'sm:col-span-2 border-emerald-100 bg-emerald-50/70',
    valueHeight: 'h-11',
  },
  {
    label: 'Total interest',
    description: 'Interest over the full tenure',
    className: 'border-slate-200 bg-white',
    valueHeight: 'h-8',
  },
  {
    label: 'Total payment',
    description: 'Principal plus interest',
    className: 'border-slate-200 bg-white',
    valueHeight: 'h-8',
  },
]

function ResultsPanel() {
  return (
    <section
      className="w-full max-w-xl rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/50 sm:p-9"
      aria-labelledby="results-heading"
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold tracking-[0.16em] text-emerald-600">YOUR ESTIMATE</p>
          <h2 id="results-heading" className="mt-2 text-2xl font-medium tracking-tight text-slate-900 sm:text-3xl">
            Here’s your monthly plan.
          </h2>
        </div>
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-emerald-50 text-2xl text-emerald-600" aria-hidden="true">
          ✓
        </span>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {results.map((result) => (
          <article
            key={result.label}
            className={`rounded-2xl border p-5 ${result.className}`}
            aria-label={result.label}
          >
            <h3 className="font-medium text-slate-500">{result.label}</h3>
            <div className={`${result.valueHeight} mt-2`} aria-hidden="true" />
            <p className="text-sm text-slate-500">{result.description}</p>
          </article>
        ))}
      </div>

      <p className="mt-5 text-sm leading-6 text-slate-500">
        Enter your loan details to see your estimate here.
      </p>
    </section>
  )
}

export default ResultsPanel
