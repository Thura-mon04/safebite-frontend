const defaultApiBaseUrl = 'safebite-backend-staging-0f4ae66c.reverhost.com'

export const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL ?? defaultApiBaseUrl).trim();
