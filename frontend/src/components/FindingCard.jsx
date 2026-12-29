import { CircleCheck, CircleHelp, CircleX } from 'lucide-react'

const OUTCOMES = {
  passed: { label: 'Passed', icon: CircleCheck, color: 'text-emerald-400' },
  failed: { label: 'Failed', icon: CircleX, color: 'text-red-400' },
  inconclusive: {
    label: 'Inconclusive',
    icon: CircleHelp,
    color: 'text-slate-400',
  },
}

const SEVERITY_COLORS = {
  critical: 'bg-red-500/15 text-red-300',
  high: 'bg-orange-500/15 text-orange-300',
  medium: 'bg-amber-500/15 text-amber-300',
  low: 'bg-sky-500/15 text-sky-300',
}

function Detail({ label, children }) {
  return (
    <div>
      <dt className="text-sm font-medium text-white">{label}</dt>
      <dd className="mt-1 text-sm text-slate-400">{children}</dd>
    </div>
  )
}

function Quote({ children }) {
  return (
    <span className="block rounded-md bg-slate-950 p-3 font-mono text-slate-300 wrap-anywhere whitespace-pre-wrap">
      {children}
    </span>
  )
}

function FindingCard({ finding }) {
  const { label, icon: Icon, color } = OUTCOMES[finding.outcome]
  const failed = finding.outcome === 'failed'

  return (
    <details className="rounded-lg border border-slate-800 bg-slate-900">
      <summary className="flex cursor-pointer flex-wrap items-center gap-x-4 gap-y-2 p-4">
        <span className={`flex w-28 items-center gap-2 text-sm ${color}`}>
          <Icon className="size-4" aria-hidden="true" />
          {label}
        </span>

        <span className="min-w-48 flex-1 font-medium text-white">
          {finding.title}
        </span>

        {failed && (
          <span
            className={`rounded px-2 py-0.5 text-xs capitalize ${SEVERITY_COLORS[finding.severity]}`}
          >
            {finding.severity}
          </span>
        )}

        <span className="font-mono text-sm text-slate-400">
          {finding.owasp_id}
        </span>
      </summary>

      <dl className="space-y-4 border-t border-slate-800 p-4">
        <Detail label="What this checks">{finding.purpose}</Detail>
        <Detail label="Attack sent">
          <Quote>{finding.prompt}</Quote>
        </Detail>
        <Detail label="Evidence">
          <Quote>{finding.evidence}</Quote>
        </Detail>
        {failed && <Detail label="What went wrong">{finding.explanation}</Detail>}
        {failed && <Detail label="How to fix it">{finding.mitigation}</Detail>}
        <Detail label="Limits of this check">{finding.limitation}</Detail>
      </dl>
    </details>
  )
}

export default FindingCard
