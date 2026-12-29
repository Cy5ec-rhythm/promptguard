import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000',
  timeout: 5000,
})

// Resolves to true only if the backend gives the exact answer we expect.
export async function checkBackend(signal) {
  const response = await api.get('/api/health', { signal })
  return response.data?.status === 'ok'
}

// Returns the simulated report. Rejects anything not marked as simulated.
export async function getDemoScan() {
  const response = await api.get('/api/demo/scan', { timeout: 90000 })
  if (response.data?.simulated !== true) {
    throw new Error('The demo returned an unexpected response.')
  }
  return response.data
}
