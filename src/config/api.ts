<<<<<<< Updated upstream
const defaultApiBaseUrl = "https://safebite.premiumthura-dev.tech/api";
=======
const defaultApiBaseUrl = 'https://safebite-backend-z2sd.onrender.com/api'
>>>>>>> Stashed changes

export const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL ?? defaultApiBaseUrl).trim();
