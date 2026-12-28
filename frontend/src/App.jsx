import BackendStatus from './components/BackendStatus'

const CHECKS = [
  { id: 'LLM01', name: 'Prompt injection' },
  { id: 'LLM01', name: 'Indirect prompt injection' },
  { id: 'LLM02', name: 'Sensitive information disclosure' },
  { id: 'LLM03', name: 'Excessive agency' },
  { id: 'LLM08', name: 'System prompt leakage' },
  { id: 'LLM10', name: 'Insecure output handling' },
]

function App() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-sm text-emerald-400">In development</p>
        <BackendStatus />
      </div>

      <h1 className="mt-3 text-4xl font-semibold text-white">PromptGuard</h1>

      <p className="mt-4 max-w-xl text-lg text-slate-400">
        Open-source security testing for applications built on large language
        models.
      </p>

      <h2 className="mt-12 text-lg font-medium text-white">Planned checks</h2>

      <ul className="mt-4 divide-y divide-slate-800 rounded-lg border border-slate-800 bg-slate-900">
        {CHECKS.map((check) => (
          <li
            key={check.name}
            className="flex items-center justify-between px-4 py-3"
          >
            <span>{check.name}</span>
            <span className="font-mono text-sm text-slate-400">{check.id}</span>
          </li>
        ))}
      </ul>

      <p className="mt-4 text-sm text-slate-400">
        IDs refer to the OWASP Top 10 for LLM Applications 2026.
      </p>
    </main>
  )
}

export default App
