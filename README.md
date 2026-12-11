# Loan EMI Calculator

A small, responsive loan calculator built with React, JavaScript, and Tailwind CSS. Enter a principal amount, annual interest rate, and tenure in months to see an estimated monthly EMI, total interest, and total repayment.

## Features

- Calculates a monthly EMI using the loan principal, annual interest rate, and number of monthly payments.
- Handles a 0% interest rate.
- Shows field-specific messages for missing or invalid values.
- Formats results as Indian rupees.
- Adapts from a stacked layout on smaller screens to two columns on wider screens.
- Runs entirely in the browser. It does not use a backend, API, or database.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local address printed by Vite in the terminal.

## Other commands

```bash
npm run build    # Create a production build in dist/
npm run preview  # Preview the production build locally
npm run lint     # Check the source with ESLint
```

## How the estimate works

The annual percentage rate is converted to a monthly decimal rate:

```text
monthly rate = annual rate / 100 / 12
```

For a non-zero rate, the monthly installment uses the standard reducing-balance EMI formula:

```text
EMI = P × r × (1 + r)^n / ((1 + r)^n - 1)
```

Here, `P` is the principal, `r` is the monthly rate, and `n` is the tenure in months. At 0% interest, the calculator divides the principal evenly across the selected months.

```text
total payment = EMI × number of months
total interest = total payment - principal
```

The calculation retains its full JavaScript precision. Displayed amounts are rounded to the nearest rupee. The result is an estimate and does not include lender fees, taxes, or other charges.

## Validation

- Loan amount must be greater than zero.
- Annual interest rate must be zero or greater. Decimal rates are accepted.
- Tenure must be a positive whole number of months.

## Project structure

```text
src/
├── components/
│   ├── LoanForm.jsx       # Inputs and inline validation messages
│   └── ResultsPanel.jsx   # Formatted estimate cards
├── utils/
│   └── loanCalculator.js  # Validation and EMI calculation
├── App.jsx                # Shared form state and page layout
├── index.css              # Tailwind import and global defaults
└── main.jsx               # React entry point
```

## Main dependencies

- React and React DOM
- Vite
- Tailwind CSS v4 with the Vite plugin
