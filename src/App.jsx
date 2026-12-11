import { useState } from 'react'
import LoanForm from './components/LoanForm.jsx'
import ResultsPanel from './components/ResultsPanel.jsx'
import { calculateLoanDetails, validateLoanDetails } from './utils/loanCalculator.js'

const emptyForm = {
  loanAmount: '',
  interestRate: '',
  loanTenure: '',
}

function App() {
  const [formValues, setFormValues] = useState(emptyForm)
  const [formErrors, setFormErrors] = useState({})
  const [loanResults, setLoanResults] = useState(null)

  function handleChange(event) {
    const { name, value } = event.target

    setFormValues((currentValues) => ({ ...currentValues, [name]: value }))
    setFormErrors((currentErrors) => ({ ...currentErrors, [name]: '' }))
    // A previous estimate is stale as soon as an input changes.
    setLoanResults(null)
  }

  function handleSubmit(event) {
    event.preventDefault()

    const errors = validateLoanDetails(formValues)
    setFormErrors(errors)

    if (Object.keys(errors).length > 0) {
      setLoanResults(null)
      return
    }

    setLoanResults(calculateLoanDetails(formValues))
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto grid w-full max-w-6xl items-stretch gap-5 lg:grid-cols-2 lg:gap-7">
        <LoanForm
          values={formValues}
          errors={formErrors}
          onChange={handleChange}
          onSubmit={handleSubmit}
        />
        <ResultsPanel results={loanResults} />
      </div>
    </main>
  )
}

export default App
