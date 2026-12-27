import { apiBaseUrl } from "../config/api";

export type ReminderVerificationStatus = "pending" | "verified";

export interface ReminderSubscriptionStatus {
  channel: "email" | "telegram";
  verification_status: ReminderVerificationStatus;
  enabled: boolean;
  timezone: string;
}

export interface StartEmailVerificationResponse {
  device_token: string;
  verification_status: "pending";
  enabled: false;
  otp_expires_in_seconds: number;
}

export interface ResendEmailVerificationResponse {
  otp_expires_in_seconds: number;
}

export class ReminderApiError extends Error {
  readonly status: number;
  readonly code: string | null;
  readonly retryAfterSeconds: number | null;

  constructor(
    status: number,
    options: { code?: string | null; retryAfterSeconds?: number | null } = {},
  ) {
    super(`Reminder API request failed with status ${status}`);
    this.name = "ReminderApiError";
    this.status = status;
    this.code = options.code ?? null;
    this.retryAfterSeconds = options.retryAfterSeconds ?? null;
  }
}

const normalizedApiBaseUrl = apiBaseUrl.replace(/\/+$/u, "");
const apiNamespaceUrl = normalizedApiBaseUrl.endsWith("/api")
  ? normalizedApiBaseUrl
  : `${normalizedApiBaseUrl}/api`;
const reminderSubscriptionsUrl = `${apiNamespaceUrl}/reminders/subscriptions`;

const authorizationHeaders = (deviceToken: string): Record<string, string> => ({
  Authorization: `Bearer ${deviceToken}`,
});

const parseJson = async (response: Response): Promise<unknown> => {
  try {
    return await response.json();
  } catch {
    return null;
  }
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const responseData = (payload: unknown): Record<string, unknown> | null => {
  if (!isRecord(payload)) return null;
  return isRecord(payload.data) ? payload.data : payload;
};

const errorFromResponse = async (response: Response): Promise<ReminderApiError> => {
  const payload = responseData(await parseJson(response));
  return new ReminderApiError(response.status, {
    code: typeof payload?.code === "string" ? payload.code : null,
    retryAfterSeconds:
      typeof payload?.retry_after_seconds === "number" ? payload.retry_after_seconds : null,
  });
};

const isVerificationStatus = (value: unknown): value is ReminderVerificationStatus =>
  value === "pending" || value === "verified";

const parseOtpExpiry = (value: unknown): number | null =>
  typeof value === "number" && Number.isInteger(value) && value > 0 ? value : null;

const parseTelegramStartUrl = (value: unknown): string => {
  if (typeof value !== "string") throw new Error("Missing Telegram link");
  const url = new URL(value);
  if (
    url.protocol !== "https:" ||
    url.hostname !== "t.me" ||
    url.port ||
    url.username ||
    url.password
  ) {
    throw new Error("Invalid Telegram link");
  }
  return url.href;
};

export const startTelegramVerification = async (
  timezone: string,
): Promise<{ deviceToken: string; startUrl: string }> => {
  const response = await fetch(reminderSubscriptionsUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ channel: "telegram", timezone }),
  });
  if (!response.ok) throw await errorFromResponse(response);
  const payload = responseData(await parseJson(response));
  if (
    !payload ||
    typeof payload.device_token !== "string" ||
    !payload.device_token ||
    payload.verification_status !== "pending" ||
    payload.enabled !== false
  ) {
    throw new Error("Telegram subscription response has an unexpected shape");
  }
  return {
    deviceToken: payload.device_token,
    startUrl: parseTelegramStartUrl(payload.telegram_start_url),
  };
};

export const refreshTelegramVerification = async (deviceToken: string): Promise<string> => {
  const response = await fetch(`${reminderSubscriptionsUrl}/current/verification`, {
    method: "POST",
    headers: authorizationHeaders(deviceToken),
  });
  if (!response.ok) throw await errorFromResponse(response);
  const payload = responseData(await parseJson(response));
  if (payload?.channel !== "telegram" || payload.verification_status !== "pending") {
    throw new Error("Telegram verification response has an unexpected shape");
  }
  return parseTelegramStartUrl(payload.telegram_start_url);
};

export const startEmailVerification = async (input: {
  email: string;
  timezone: string;
}): Promise<StartEmailVerificationResponse> => {
  const response = await fetch(reminderSubscriptionsUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      channel: "email",
      email: input.email,
      timezone: input.timezone,
    }),
  });

  if (!response.ok) throw await errorFromResponse(response);

  const payload = responseData(await parseJson(response));
  const expiresIn = parseOtpExpiry(payload?.otp_expires_in_seconds);
  if (
    !payload ||
    typeof payload.device_token !== "string" ||
    payload.device_token.length === 0 ||
    payload.verification_status !== "pending" ||
    payload.enabled !== false ||
    expiresIn === null
  ) {
    throw new Error("Email verification response has an unexpected shape");
  }

  return {
    device_token: payload.device_token,
    verification_status: "pending",
    enabled: false,
    otp_expires_in_seconds: expiresIn,
  };
};

export const confirmEmailVerification = async (
  deviceToken: string,
  otp: string,
): Promise<ReminderVerificationStatus> => {
  const response = await fetch(`${reminderSubscriptionsUrl}/current/verification/confirm`, {
    method: "POST",
    headers: {
      ...authorizationHeaders(deviceToken),
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ otp }),
  });

  if (!response.ok) throw await errorFromResponse(response);

  const payload = responseData(await parseJson(response));
  if (payload?.verification_status !== "verified") {
    throw new Error("Email verification response has an unexpected shape");
  }
  return "verified";
};

export const resendEmailVerification = async (
  deviceToken: string,
): Promise<ResendEmailVerificationResponse> => {
  const response = await fetch(`${reminderSubscriptionsUrl}/current/verification`, {
    method: "POST",
    headers: authorizationHeaders(deviceToken),
  });

  if (!response.ok) throw await errorFromResponse(response);

  const payload = responseData(await parseJson(response));
  const expiresIn = parseOtpExpiry(payload?.otp_expires_in_seconds);
  if (expiresIn === null) {
    throw new Error("Resent verification response has an unexpected shape");
  }

  return { otp_expires_in_seconds: expiresIn };
};

export const readCurrentReminderSubscription = async (
  deviceToken: string,
): Promise<ReminderSubscriptionStatus> => {
  const response = await fetch(`${reminderSubscriptionsUrl}/current`, {
    headers: authorizationHeaders(deviceToken),
  });

  if (!response.ok) throw await errorFromResponse(response);

  const payload = responseData(await parseJson(response));
  if (
    !payload ||
    (payload.channel !== "email" && payload.channel !== "telegram") ||
    !isVerificationStatus(payload.verification_status) ||
    typeof payload.enabled !== "boolean" ||
    typeof payload.timezone !== "string"
  ) {
    throw new Error("Reminder subscription response has an unexpected shape");
  }

  return {
    channel: payload.channel,
    verification_status: payload.verification_status,
    enabled: payload.enabled,
    timezone: payload.timezone,
  };
};

export const updateCurrentReminderSubscription = async (
  deviceToken: string,
  enabled: boolean,
): Promise<void> => {
  const response = await fetch(`${reminderSubscriptionsUrl}/current`, {
    method: "PATCH",
    headers: {
      ...authorizationHeaders(deviceToken),
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ enabled }),
  });

  if (!response.ok) throw await errorFromResponse(response);
};

export const deleteCurrentReminderSubscription = async (deviceToken: string): Promise<void> => {
  const response = await fetch(`${reminderSubscriptionsUrl}/current`, {
    method: "DELETE",
    headers: authorizationHeaders(deviceToken),
  });

  if (!response.ok && response.status !== 404) {
    throw await errorFromResponse(response);
  }
};

export const recordReminderIntakeActivity = async (deviceToken: string): Promise<void> => {
  const response = await fetch(`${reminderSubscriptionsUrl}/current/intake-activity`, {
    method: "POST",
    headers: authorizationHeaders(deviceToken),
  });

  if (!response.ok) throw await errorFromResponse(response);
};
