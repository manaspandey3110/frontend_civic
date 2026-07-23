const configuredApiUrl = import.meta.env.VITE_API_URL?.replace(/\/$/, '')

const isLocalhost = typeof window !== 'undefined' && /^(localhost|127\.0\.0\.1)$/.test(window.location.hostname)

export const apiBaseUrl = configuredApiUrl || (isLocalhost ? '' : 'https://backend-civic-beta.vercel.app')
