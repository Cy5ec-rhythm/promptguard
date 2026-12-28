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
