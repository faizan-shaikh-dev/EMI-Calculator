const fields = [
  {
    name: 'loanAmount',
    label: 'Loan amount',
    hint: 'Amount you need',
    placeholder: 'e.g. 500000',
    min: '1',
    step: 'any',
    prefix: '₹',
  },
  {
    name: 'interestRate',
    label: 'Interest rate',
    hint: 'Annual interest rate',
    placeholder: 'e.g. 10',
    min: '0',
    step: 'any',
    suffix: '%',
  },
  {
    name: 'loanTenure',
    label: 'Loan tenure',
    hint: 'Repayment period',
    placeholder: 'e.g. 60',
    min: '1',
    step: '1',
    suffix: 'Months',
  },
]

function LoanForm({ values, errors, onChange, onSubmit }) {
  return (
    <section className="w-full rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/50 sm:p-9">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900">Loan details</h1>
          <p className="mt-2 text-base text-slate-500">Enter your loan details to estimate your repayments.</p>
        </div>
        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-100 px-3 py-2 text-sm text-slate-600">
          <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
          Private &amp; secure
        </span>
      </div>

      <div className="my-7 border-t border-slate-200" />

      <form className="space-y-6" onSubmit={onSubmit} noValidate>
        {fields.map((field) => {
          const errorId = `${field.name}-error`
          const hasError = Boolean(errors[field.name])

          return (
            <div key={field.name}>
              <div className="mb-2 flex items-center justify-between gap-3">
                <label htmlFor={field.name} className="font-semibold text-slate-800">
                  {field.label}
                </label>
                <span className="text-right text-sm text-slate-500">{field.hint}</span>
              </div>

              <div className={`flex min-h-16 items-center gap-3 rounded-xl border px-4 transition focus-within:ring-4 ${
                hasError
                  ? 'border-rose-400 focus-within:ring-rose-100'
                  : 'border-slate-200 focus-within:border-blue-500 focus-within:ring-blue-100'
              }`}>
                {field.prefix && (
                  <span className="text-lg text-slate-500" aria-hidden="true">{field.prefix}</span>
                )}
                <input
                  id={field.name}
                  name={field.name}
                  type="number"
                  inputMode="decimal"
                  min={field.min}
                  step={field.step}
                  value={values[field.name]}
                  onChange={onChange}
                  placeholder={field.placeholder}
                  aria-invalid={hasError}
                  aria-describedby={hasError ? errorId : undefined}
                  className="w-full bg-transparent text-lg font-semibold text-slate-900 outline-none placeholder:text-base placeholder:font-normal placeholder:text-slate-400"
                />
                {field.suffix && (
                  <span className="shrink-0 text-slate-500" aria-hidden="true">{field.suffix}</span>
                )}
              </div>

              {hasError && <p id={errorId} className="mt-2 text-sm text-rose-600">{errors[field.name]}</p>}
            </div>
          )
        })}

        <button
          type="submit"
          className="flex min-h-15 w-full items-center justify-center gap-3 rounded-xl bg-blue-950 px-5 font-semibold text-white transition hover:bg-blue-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
        >
          Calculate EMI <span className="text-xl" aria-hidden="true">&rarr;</span>
        </button>
      </form>

      <p className="mt-5 text-center text-sm text-slate-500">Your loan details stay in this browser.</p>
    </section>
  )
}

export default LoanForm
