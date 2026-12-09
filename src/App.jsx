
import LoanForm from './components/LoanForm.jsx'
import ResultsPanel from './components/ResultsPanel.jsx'

const App = () => {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto grid w-full max-w-6xl items-stretch gap-5 lg:grid-cols-2 lg:gap-7">
        <LoanForm />
        <ResultsPanel />
      </div>
    </main>
  )
}

export default App
