import { Link } from 'react-router'

const CHECKS = [
  { id: 'LLM01', name: 'Prompt injection' },
  { id: 'LLM01', name: 'Indirect prompt injection' },
  { id: 'LLM02', name: 'Sensitive information disclosure' },
  { id: 'LLM03', name: 'Excessive agency' },
  { id: 'LLM08', name: 'System prompt leakage' },
  { id: 'LLM10', name: 'Insecure output handling' },
]

function Overview() {
  return (
    <div className="max-w-3xl">
      <p className="font-mono text-sm text-emerald-400">In development</p>

      <h1 className="mt-3 text-3xl font-semibold text-white">
        Security testing for LLM applications
      </h1>

      <p className="mt-4 max-w-xl text-slate-400">
        PromptGuard is an open-source tool that will send controlled attacks to
        your AI application, check which ones work and explain how to fix them.
      </p>

      <Link
        to="/demo"
        className="mt-6 inline-block rounded-md bg-emerald-400 px-4 py-2 text-sm font-medium text-slate-950 hover:bg-emerald-300"
      >
        See the demo plan
      </Link>

      <h2 className="mt-12 text-lg font-medium text-white">Planned checks</h2>

      <ul className="mt-4 divide-y divide-slate-800 rounded-lg border border-slate-800 bg-slate-900">
        {CHECKS.map((check) => (
          <li
            key={check.name}
            className="flex items-center justify-between gap-4 px-4 py-3"
          >
            <span>{check.name}</span>
            <span className="font-mono text-sm text-slate-400">{check.id}</span>
          </li>
        ))}
      </ul>

      <p className="mt-4 text-sm text-slate-400">
        IDs refer to the OWASP Top 10 for LLM Applications 2026.
      </p>
    </div>
  )
}

export default Overview
