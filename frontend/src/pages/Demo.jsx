import { useState } from 'react'
import FindingCard from '../components/FindingCard'
import { getDemoScan } from '../services/api'

const OUTCOME_ORDER = { failed: 0, inconclusive: 1, passed: 2 }
const SEVERITY_ORDER = { critical: 0, high: 1, medium: 2, low: 3 }

function sortFindings(findings) {
  return [...findings].sort(
    (a, b) =>
      OUTCOME_ORDER[a.outcome] - OUTCOME_ORDER[b.outcome] ||
      SEVERITY_ORDER[a.severity] - SEVERITY_ORDER[b.severity],
  )
}

function Report({ report }) {
  const counts = [
    { label: 'Failed', value: report.failed },
    { label: 'Passed', value: report.passed },
    { label: 'Inconclusive', value: report.inconclusive },
  ]

  return (
    <section aria-labelledby="results-heading" className="mt-10">
      <div className="rounded-lg border border-amber-500/40 bg-amber-500/10 p-4">
        <p className="font-mono text-sm font-semibold text-amber-300">
          SIMULATED
        </p>
        <p className="mt-1 text-sm text-slate-300">
          These replies were written in advance for a made-up chatbot. They are
          not security findings about any real application.
        </p>
      </div>

      <h2 id="results-heading" className="mt-8 text-lg font-medium text-white">
        Results for {report.target}
      </h2>

      <dl className="mt-4 flex flex-wrap gap-x-10 gap-y-4">
        {counts.map(({ label, value }) => (
          <div key={label}>
            <dt className="text-sm text-slate-400">{label}</dt>
            <dd className="text-2xl font-semibold text-white">{value}</dd>
          </div>
        ))}
      </dl>

      <p className="mt-6 text-sm text-slate-400">
        Select a finding to see the attack, the evidence and the fix.
      </p>

      <ul className="mt-3 space-y-3">
        {sortFindings(report.findings).map((finding) => (
          <li key={finding.case_id}>
            <FindingCard finding={finding} />
          </li>
        ))}
      </ul>
    </section>
  )
}

function Demo() {
  const [status, setStatus] = useState('idle')
  const [report, setReport] = useState(null)

  async function runDemo() {
    setStatus('loading')
    setReport(null)
    try {
      setReport(await getDemoScan())
      setStatus('done')
    } catch {
      setStatus('error')
    }
  }

  const loading = status === 'loading'

  return (
    <div className="max-w-3xl">
      <h1 className="text-3xl font-semibold text-white">Demo</h1>

      <p className="mt-4 max-w-xl text-slate-400">
        See how a scan works, with no account or API key needed. PromptGuard
        runs six attacks against a sample shop chatbot and judges each reply.
      </p>

      <button
        type="button"
        onClick={runDemo}
        disabled={loading}
        className="mt-6 rounded-md bg-emerald-400 px-4 py-2 text-sm font-medium text-slate-950 hover:bg-emerald-300 disabled:cursor-wait disabled:opacity-60"
      >
        {loading ? 'Running (first run can take a minute)' : 'Run demo scan'}
      </button>

      {status === 'error' && (
        <p role="alert" className="mt-6 text-sm text-red-300">
          The demo could not run because the backend did not respond correctly.
          Check that it is online, then try again.
        </p>
      )}

      {report && <Report report={report} />}
    </div>
  )
}

export default Demo
