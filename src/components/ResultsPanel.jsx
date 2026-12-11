const currencyFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

const resultCards = [
  {
    key: 'monthlyEmi',
    label: 'Monthly EMI',
    description: 'Estimated monthly installment',
    className: 'sm:col-span-2 border-emerald-100 bg-emerald-50/70',
    amountClassName: 'text-3xl sm:text-4xl text-emerald-700',
  },
  {
    key: 'totalInterest',
    label: 'Total interest',
    description: 'Interest over the full tenure',
    className: 'border-slate-200 bg-white',
    amountClassName: 'text-2xl text-slate-900',
  },
  {
    key: 'totalPayment',
    label: 'Total payment',
    description: 'Principal plus interest',
    className: 'border-slate-200 bg-white',
    amountClassName: 'text-2xl text-slate-900',
  },
]

function ResultsPanel({ results }) {
  return (
    <section
      className="w-full rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/50 sm:p-9"
      aria-labelledby="results-heading"
    >
      <div>
        <p className="text-xs font-bold tracking-[0.16em] text-emerald-600">YOUR ESTIMATE</p>
        <h2 id="results-heading" className="mt-2 text-2xl font-medium tracking-tight text-slate-900 sm:text-3xl">
          Here’s your monthly plan.
        </h2>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2" aria-live="polite">
        {resultCards.map((card) => {
          const amount = results ? currencyFormatter.format(results[card.key]) : '—'

          return (
            <article key={card.key} className={`rounded-2xl border p-5 ${card.className}`}>
              <h3 className="font-medium text-slate-500">{card.label}</h3>
              <p className={`mt-2 font-semibold tracking-tight ${card.amountClassName} ${results ? '' : 'text-slate-300'}`}>
                {amount}
              </p>
              <p className="mt-2 text-sm text-slate-500">{card.description}</p>
            </article>
          )
        })}
      </div>

      <p className="mt-5 text-sm leading-6 text-slate-500">
        {results
          ? 'This is an estimate. Your lender may apply additional fees or terms.'
          : 'Enter your loan details and calculate to see your estimate.'}
      </p>
    </section>
  )
}

export default ResultsPanel
