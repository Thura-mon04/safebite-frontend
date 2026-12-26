import { apiBaseUrl } from "../config/api";

export type FeedbackField = "message" | "name" | "email";
export type FeedbackFieldErrors = Partial<Record<FeedbackField, string[]>>;

export class FeedbackApiError extends Error {
  constructor(
    readonly status: number,
    readonly fieldErrors: FeedbackFieldErrors = {},
  ) {
    super(`Feedback request failed with status ${status}`);
    this.name = "FeedbackApiError";
  }
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const readFieldErrors = (payload: unknown): FeedbackFieldErrors => {
  if (!isRecord(payload) || !isRecord(payload.errors)) return {};
  const errors: FeedbackFieldErrors = {};
  for (const field of ["message", "name", "email"] as const) {
    const value = payload.errors[field];
    const messages = Array.isArray(value) ? value : [value];
    const validMessages = messages.filter(
      (message): message is string => typeof message === "string" && message.length > 0,
    );
    if (validMessages.length > 0) errors[field] = validMessages;
  }
  return errors;
};

export const submitFeedback = async (input: {
  message: string;
  name?: string;
  email?: string;
}): Promise<void> => {
  const base = apiBaseUrl.replace(/\/+$/u, "");
  if (!base) throw new Error("Feedback API is not configured");
  const apiUrl = base.endsWith("/api") ? base : `${base}/api`;
  const response = await fetch(`${apiUrl}/feedback`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  let payload: unknown = null;
  try {
    payload = await response.json();
  } catch {
    // A response without valid JSON cannot confirm success or field errors.
  }
  if (!response.ok) {
    throw new FeedbackApiError(response.status, readFieldErrors(payload));
  }
  if (response.status !== 200 || !isRecord(payload) || payload.success !== true) {
    throw new Error("Feedback response did not confirm delivery");
  }
};
