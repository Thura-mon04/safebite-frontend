import { apiBaseUrl } from "../config/api";

export type ReminderVerificationStatus = "pending" | "verified";

export interface ReminderSubscriptionStatus {
  channel: "email";
  verification_status: ReminderVerificationStatus;
  enabled: boolean;
  timezone: string;
}

export interface CreateEmailReminderSubscriptionInput {
  email: string;
  timezone: string;
}

export interface CreateEmailReminderSubscriptionResponse {
  device_token: string;
  channel: "email";
  verification_status: ReminderVerificationStatus;
}

export class ReminderApiError extends Error {
  readonly status: number;

  constructor(status: number) {
    super(`Reminder API request failed with status ${status}`);
    this.name = "ReminderApiError";
    this.status = status;
  }
}

const reminderSubscriptionsUrl = `${apiBaseUrl.replace(/\/$/u, "")}/reminders/subscriptions`;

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

const isVerificationStatus = (value: unknown): value is ReminderVerificationStatus =>
  value === "pending" || value === "verified";

export const createEmailReminderSubscription = async (
  input: CreateEmailReminderSubscriptionInput,
): Promise<CreateEmailReminderSubscriptionResponse> => {
  const response = await fetch(reminderSubscriptionsUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      channel: "email",
      email: input.email,
      timezone: input.timezone,
    }),
  });

  if (!response.ok) throw new ReminderApiError(response.status);

  const payload = await parseJson(response);
  if (
    !isRecord(payload) ||
    typeof payload.device_token !== "string" ||
    payload.device_token.length === 0
  ) {
    throw new Error("Reminder subscription response did not include a device token");
  }

  return {
    device_token: payload.device_token,
    channel: "email",
    verification_status: isVerificationStatus(payload.verification_status)
      ? payload.verification_status
      : "pending",
  };
};

export const readCurrentReminderSubscription = async (
  deviceToken: string,
): Promise<ReminderSubscriptionStatus> => {
  const response = await fetch(`${reminderSubscriptionsUrl}/current`, {
    headers: authorizationHeaders(deviceToken),
  });

  if (!response.ok) throw new ReminderApiError(response.status);

  const payload = await parseJson(response);
  if (
    !isRecord(payload) ||
    payload.channel !== "email" ||
    !isVerificationStatus(payload.verification_status) ||
    typeof payload.enabled !== "boolean" ||
    typeof payload.timezone !== "string"
  ) {
    throw new Error("Reminder subscription response has an unexpected shape");
  }

  return {
    channel: "email",
    verification_status: payload.verification_status,
    enabled: payload.enabled,
    timezone: payload.timezone,
  };
};

export const updateCurrentReminderSubscription = async (
  deviceToken: string,
  settings: { enabled: boolean; timezone: string },
): Promise<void> => {
  const response = await fetch(`${reminderSubscriptionsUrl}/current`, {
    method: "PATCH",
    headers: {
      ...authorizationHeaders(deviceToken),
      "Content-Type": "application/json",
    },
    body: JSON.stringify(settings),
  });

  if (!response.ok) throw new ReminderApiError(response.status);
};

export const deleteCurrentReminderSubscription = async (
  deviceToken: string,
): Promise<void> => {
  const response = await fetch(`${reminderSubscriptionsUrl}/current`, {
    method: "DELETE",
    headers: authorizationHeaders(deviceToken),
  });

  // Treat an already missing subscription as revoked so deletion remains safe
  // to retry after a network interruption.
  if (!response.ok && response.status !== 404) {
    throw new ReminderApiError(response.status);
  }
};

export const recordReminderIntakeActivity = async (
  deviceToken: string,
): Promise<void> => {
  const response = await fetch(
    `${reminderSubscriptionsUrl}/current/intake-activity`,
    {
      method: "POST",
      headers: authorizationHeaders(deviceToken),
    },
  );

  if (!response.ok) throw new ReminderApiError(response.status);
};
