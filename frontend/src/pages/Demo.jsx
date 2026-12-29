const STEPS = [
  {
    title: 'Pick a scenario',
    text: 'Choose a sample AI application, such as a customer support chatbot.',
  },
  {
    title: 'Run the checks',
    text: 'PromptGuard replays a fixed set of attacks and prepared responses.',
  },
  {
    title: 'Read the findings',
    text: 'See which attacks worked, the evidence and how to fix each problem.',
  },
]

function Demo() {
  return (
    <div className="max-w-3xl">
      <p className="font-mono text-sm text-amber-400">Not available yet</p>

      <h1 className="mt-3 text-3xl font-semibold text-white">Demo</h1>

      <p className="mt-4 max-w-xl text-slate-400">
        The demo will show how a PromptGuard scan works, with no account or API
        key needed. Its results will be simulated and clearly labelled.
      </p>

      <h2 className="mt-12 text-lg font-medium text-white">
        How it will work
      </h2>

      <ol className="mt-4 space-y-6">
        {STEPS.map((step, index) => (
          <li key={step.title} className="flex gap-4">
            <span className="font-mono text-slate-400" aria-hidden="true">
              {index + 1}
            </span>
            <div>
              <h3 className="font-medium text-white">{step.title}</h3>
              <p className="mt-1 text-slate-400">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}

export default Demo
