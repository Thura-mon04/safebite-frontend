const defaultApiBaseUrl = 'https://safebite-backend-staging-0f4ae66c.reverhost.com/api'

export const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL ?? defaultApiBaseUrl).trim();
