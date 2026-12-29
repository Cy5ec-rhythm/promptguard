import { Link } from 'react-router'

function NotFound() {
  return (
    <div className="max-w-3xl">
      <h1 className="text-3xl font-semibold text-white">Page not found</h1>

      <p className="mt-4 text-slate-400">
        There is nothing at this address. The link may be wrong or out of date.
      </p>

      <Link
        to="/"
        className="mt-6 inline-block text-emerald-400 underline underline-offset-4 hover:text-emerald-300"
      >
        Go to the overview
      </Link>
    </div>
  )
}

export default NotFound
