import axios from 'axios'

// Centralised Axios instance. Set VITE_API_BASE_URL in .env for a real backend.
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  headers: { 'Content-Type': 'application/json' },
  timeout: 15000,
})

// Example service — wire ContactForm.onSubmit to this when backend is ready.
export const submitLead = (variant, payload) =>
  api.post(`/${variant}`, payload).then((r) => r.data)
