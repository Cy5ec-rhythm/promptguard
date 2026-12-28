import { useEffect, useState } from 'react'
import { checkBackend } from '../services/api'

const CHECK_EVERY_MS = 5000

const STATES = {
  checking: { label: 'Checking backend', dot: 'bg-slate-500' },
  online: { label: 'Backend online', dot: 'bg-emerald-400' },
  offline: { label: 'Backend offline', dot: 'bg-red-500' },
}

function BackendStatus() {
  const [state, setState] = useState('checking')

  useEffect(() => {
    const controller = new AbortController()
    let timer

    async function check() {
      let online
      try {
        online = await checkBackend(controller.signal)
      } catch {
        online = false
      }

      if (controller.signal.aborted) return

      setState(online ? 'online' : 'offline')
      timer = setTimeout(check, CHECK_EVERY_MS)
    }

    check()

    return () => {
      controller.abort()
      clearTimeout(timer)
    }
  }, [])

  const { label, dot } = STATES[state]

  return (
    <p role="status" className="flex items-center gap-2 text-sm text-slate-300">
      <span className={`size-2 rounded-full ${dot}`} aria-hidden="true" />
      {label}
    </p>
  )
}

export default BackendStatus
