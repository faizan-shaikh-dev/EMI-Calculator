import { useState } from 'react'

const initialForm = {
  loanAmount: '',
  interestRate: '',
  loanTenure: '',
}

function LoanForm() {
  const [formData, setFormData] = useState(initialForm)

  function handleChange(event) {
    const { name, value } = event.target
    setFormData((currentData) => ({ ...currentData, [name]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()
  }

  return (
    <section className="w-full max-w-xl rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/50 sm:p-9">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900">Loan details</h1>
          <p className="mt-2 text-base text-slate-500">Enter your loan details to get started.</p>
        </div>
        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-100 px-3 py-2 text-sm text-slate-600">
          <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
          Private &amp; secure
        </span>
      </div>

      <div className="my-7 border-t border-slate-200" />

      <form className="space-y-6" onSubmit={handleSubmit}>
        <div>
          <div className="mb-2 flex items-center justify-between gap-3">
            <label htmlFor="loanAmount" className="font-semibold text-slate-800">Loan amount</label>
            <span className="text-right text-sm text-slate-500">Amount you need</span>
          </div>
          <div className="flex min-h-16 items-center gap-3 rounded-xl border border-slate-200 px-4 transition focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-100">
            <span className="text-lg text-slate-500" aria-hidden="true">₹</span>
            <input
              id="loanAmount"
              name="loanAmount"
              type="number"
              min="1"
              required
              value={formData.loanAmount}
              onChange={handleChange}
              placeholder="e.g. 500000"
              className="w-full bg-transparent text-lg font-semibold text-slate-900 outline-none placeholder:text-base placeholder:font-normal placeholder:text-slate-400"
            />
          </div>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between gap-3">
            <label htmlFor="interestRate" className="font-semibold text-slate-800">Interest rate</label>
            <span className="text-right text-sm text-slate-500">Annual interest rate</span>
          </div>
          <div className="flex min-h-16 items-center gap-3 rounded-xl border border-slate-200 px-4 transition focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-100">
            <input
              id="interestRate"
              name="interestRate"
              type="number"
              min="0"
              step="any"
              required
              value={formData.interestRate}
              onChange={handleChange}
              placeholder="e.g. 10"
              className="w-full bg-transparent text-lg font-semibold text-slate-900 outline-none placeholder:text-base placeholder:font-normal placeholder:text-slate-400"
            />
            <span className="text-lg text-slate-500" aria-hidden="true">%</span>
          </div>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between gap-3">
            <label htmlFor="loanTenure" className="font-semibold text-slate-800">Loan tenure</label>
            <span className="text-right text-sm text-slate-500">Repayment period</span>
          </div>
          <div className="flex min-h-16 items-center gap-3 rounded-xl border border-slate-200 px-4 transition focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-100">
            <input
              id="loanTenure"
              name="loanTenure"
              type="number"
              min="1"
              required
              value={formData.loanTenure}
              onChange={handleChange}
              placeholder="e.g. 60"
              className="w-full bg-transparent text-lg font-semibold text-slate-900 outline-none placeholder:text-base placeholder:font-normal placeholder:text-slate-400"
            />
            <span className="text-slate-500">Months</span>
          </div>
        </div>

        <button
          type="submit"
          className="flex min-h-15 w-full items-center justify-center gap-3 rounded-xl bg-blue-950 px-5 font-semibold text-white transition hover:bg-blue-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
        >
          Calculate EMI <span className="text-xl" aria-hidden="true">→</span>
        </button>
      </form>

      <p className="mt-5 text-center text-sm text-slate-500">No sign-up required. Your inputs stay in this browser.</p>
    </section>
  )
}

export default LoanForm
