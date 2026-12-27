const defaultApiBaseUrl = "https://safebite.premiumthura-dev.tech/api";

export const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL ?? defaultApiBaseUrl).trim();
