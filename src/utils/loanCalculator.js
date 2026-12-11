export function validateLoanDetails(values) {
  const errors = {}
  const loanAmount = Number(values.loanAmount)
  const interestRate = Number(values.interestRate)
  const loanTenure = Number(values.loanTenure)

  if (values.loanAmount.trim() === '') {
    errors.loanAmount = 'Enter a loan amount.'
  } else if (!Number.isFinite(loanAmount) || loanAmount <= 0) {
    errors.loanAmount = 'Loan amount must be greater than zero.'
  }

  if (values.interestRate.trim() === '') {
    errors.interestRate = 'Enter an annual interest rate.'
  } else if (!Number.isFinite(interestRate) || interestRate < 0) {
    errors.interestRate = 'Interest rate cannot be negative.'
  }

  if (values.loanTenure.trim() === '') {
    errors.loanTenure = 'Enter the loan tenure in months.'
  } else if (!Number.isInteger(loanTenure) || loanTenure <= 0) {
    errors.loanTenure = 'Tenure must be a whole number of months.'
  }

  return errors
}

export function calculateLoanDetails(values) {
  const principal = Number(values.loanAmount)
  const annualRate = Number(values.interestRate)
  const months = Number(values.loanTenure)
  const monthlyRate = annualRate / 100 / 12

  // With no interest, the principal is simply divided across the selected months.
  const monthlyEmi = monthlyRate === 0
    ? principal / months
    : (principal * monthlyRate * (1 + monthlyRate) ** months)
      / ((1 + monthlyRate) ** months - 1)

  const totalPayment = monthlyRate === 0 ? principal : monthlyEmi * months

  return {
    monthlyEmi,
    totalInterest: totalPayment - principal,
    totalPayment,
  }
}
