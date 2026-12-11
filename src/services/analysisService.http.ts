import type { ScanErrorKind } from '../features/scan/scanState'
import type { ScanPreferences } from '../features/preferences/scanPreferences'
import type { FoodLabelData } from './foodLabelTypes'

interface AnalyzeResponse {
  success: boolean
  message?: string
  errors?: Record<string, string[]>
  data?: FoodLabelData
}

export class AnalysisRequestError extends Error {
  constructor(
    public readonly kind: ScanErrorKind,
    message: string,
    public readonly details: string[] = [],
    public readonly retryAfter: string | null = null,
  ) {
    super(message)
    this.name = 'AnalysisRequestError'
  }
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

const isLabelText = (value: unknown): value is string | null =>
  typeof value === 'string' || value === null

const isStringArray = (value: unknown): value is string[] =>
  Array.isArray(value) && value.every((item) => typeof item === 'string')

const isFoodLabelData = (value: unknown): value is FoodLabelData => {
  if (!isRecord(value) || !isRecord(value.nutrition)) return false

  return (
    isLabelText(value.product_name) &&
    isLabelText(value.brand) &&
    isLabelText(value.serving_size) &&
    isLabelText(value.servings_per_container) &&
    Object.values(value.nutrition).every(isLabelText) &&
    Array.isArray(value.ingredients) &&
    value.ingredients.every(
      (ingredient) =>
        isRecord(ingredient) &&
        typeof ingredient.original_name === 'string' &&
        isLabelText(ingredient.myanmar_explanation),
    ) &&
    isStringArray(value.additives) &&
    isStringArray(value.allergens) &&
    isLabelText(value.country_of_origin) &&
    (value.health_concerns === undefined || Array.isArray(value.health_concerns)) &&
    isStringArray(value.unreadable_fields) &&
    isStringArray(value.warnings)
  )
}

const getValidationDetails = (errors: unknown): string[] => {
  if (!isRecord(errors)) return []
  return Object.values(errors).flatMap((value) =>
    Array.isArray(value)
      ? value.filter((message): message is string => typeof message === 'string')
      : [],
  )
}

const getResponseBody = async (response: Response): Promise<AnalyzeResponse | null> => {
  try {
    const body: unknown = await response.json()
    return isRecord(body) ? (body as unknown as AnalyzeResponse) : null
  } catch {
    return null
  }
}

export const analyzeFoodLabel = async (
  image: File,
  preferences: ScanPreferences,
): Promise<FoodLabelData> => {
  const apiBaseUrl = import.meta.env.VITE_API_BASE_URL?.trim().replace(/\/+$/, '')
  if (!apiBaseUrl) {
    throw new AnalysisRequestError('api-config', 'VITE_API_BASE_URL is not configured')
  }

  const formData = new FormData()
  formData.append('image', image)
  for (const preference of preferences.dietaryPreferences) {
    formData.append('dietary_preferences[]', preference)
  }
  for (const allergen of preferences.allergensToAvoid) {
    formData.append('allergens_to_avoid[]', allergen)
  }

  let response: Response
  try {
    response = await fetch(`${apiBaseUrl}/api/analyze-food-label`, {
      method: 'POST',
      body: formData,
    })
  } catch {
    throw new AnalysisRequestError('network-error', 'Network request failed')
  }

  const body = await getResponseBody(response)

  if (response.status === 422) {
    throw new AnalysisRequestError(
      'validation-error',
      body?.message ?? 'The uploaded image was rejected',
      getValidationDetails(body?.errors),
    )
  }
  if (response.status === 429) {
    throw new AnalysisRequestError(
      'rate-limit',
      'The analysis endpoint is rate limited',
      [],
      response.headers.get('Retry-After'),
    )
  }
  if (response.status === 502) {
    throw new AnalysisRequestError(
      'analysis-failure',
      'The backend analysis failed',
      body?.message ? [body.message] : [],
    )
  }
  if (response.status === 503) {
    throw new AnalysisRequestError('backend-config', 'Backend Gemini configuration is unavailable')
  }
  if (!response.ok || !body?.success || !isFoodLabelData(body.data)) {
    throw new AnalysisRequestError('service-error', 'The analysis response was unavailable')
  }

  return body.data
}
