import { API_BASE_URL } from "./client";

import type {
  ApiResponse,
  RegisterRequest,
  RegisterResponse,
  LoginRequest,
  LoginResponse,
  SendOtpRequest,
  VerifyOtpRequest,
  VerifyOtpResponse,
  CreateUsernameRequest,
  CreateUsernameResponse,
  UsernameAvailabilityResponse,
  ResetPasswordRequest,
  TwitchExchangeRequest,
  TwitchExchangeResponse,
  GoogleExchangeRequest,
  GoogleExchangeResponse,
} from "./types";

function getCsrfToken() {
  const cookie = document.cookie
    .split("; ")
    .find((row) => row.startsWith("csrf_token="));

  return cookie ? decodeURIComponent(cookie.split("=")[1]) : "";
}

export async function registerUser(data: RegisterRequest) {
  const response = await fetch(`${API_BASE_URL}/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
  const result: ApiResponse<RegisterResponse> = await response.json();
  if (!response.ok) {
    throw new Error(result.message || "Registration failed");
  }
  return result.data;
}

export async function loginUser(data: LoginRequest) {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
    credentials: "include",
  });
  const result: ApiResponse<LoginResponse> = await response.json();
  if (!response.ok) {
    throw new Error(result.message || "Login failed");
  }
  return result.data;
}

export async function sendOtp(data: SendOtpRequest) {
  const response = await fetch(`${API_BASE_URL}/auth/otp/send`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
  const result: ApiResponse<null> = await response.json();
  if (!response.ok) {
    throw new Error(result.message || "Unable to send OTP");
  }
  return result;
}

export async function verifyOtp(data: VerifyOtpRequest) {
  const response = await fetch(`${API_BASE_URL}/auth/otp/verify`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(data),
  });
  const result: ApiResponse<VerifyOtpResponse> = await response.json();
  if (!response.ok) {
    throw new Error(result.message || "OTP verification failed");
  }
  return result.data;
}

export async function checkUsernameAvailability(
  username: string,
  accessToken: string,
) {
  const response = await fetch(
    `${API_BASE_URL}/auth/username/available?username=${encodeURIComponent(username)}`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      credentials: "include",
    },
  );
  const result: ApiResponse<UsernameAvailabilityResponse> =
    await response.json();
  if (!response.ok) {
    throw new Error(result.message || "Unable to check username availability");
  }
  return result.data;
}

export async function createUsername(
  data: CreateUsernameRequest,
  accessToken: string,
) {
  const csrfToken = getCsrfToken();
  const response = await fetch(`${API_BASE_URL}/auth/username`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`,
      "X-CSRF-Token": csrfToken,
    },
    credentials: "include",
    body: JSON.stringify(data),
  });
  const result: ApiResponse<CreateUsernameResponse> = await response.json();
  if (!response.ok) {
    throw new Error(result.message || "Unable to create username");
  }
  return result.data;
}

export async function resetPassword(data: ResetPasswordRequest) {
  const response = await fetch(`${API_BASE_URL}/auth/password/reset`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
  const result: ApiResponse<null> = await response.json();
  if (!response.ok) {
    throw new Error(result.message || "Unable to reset password");
  }
  return result;
}

export async function exchangeTwitchCode(data: TwitchExchangeRequest) {
  const response = await fetch(`${API_BASE_URL}/auth/twitch/exchange`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(data),
  });
  const result: ApiResponse<TwitchExchangeResponse> = await response.json();
  if (!response.ok) {
    throw new Error(result.message || "Twitch login failed");
  }
  return result;
}

export async function exchangeGoogleCode(data: GoogleExchangeRequest) {
  const response = await fetch(`${API_BASE_URL}/auth/google/exchange`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(data),
  });
  const result: ApiResponse<GoogleExchangeResponse> = await response.json();
  if (!response.ok) {
    throw new Error(result.message || "Google login failed");
  }
  return result;
}

export async function refreshAuth() {
  const csrfToken = getCsrfToken();
  const response = await fetch(`${API_BASE_URL}/auth/refresh`, {
    method: "POST",
    credentials: "include",
    headers: {
      "X-CSRF-Token": csrfToken,
    },
  });
  const result: ApiResponse<LoginResponse> = await response.json();
  if (!response.ok) {
    throw new Error(result.message || "Session refresh failed");
  }
  return result.data;
}

export async function logoutUser(accessToken: string, csrfToken: string) {
  const response = await fetch(`${API_BASE_URL}/auth/logout`, {
    method: "POST",
    credentials: "include",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "X-CSRF-Token": csrfToken,
    },
  });
  const result: ApiResponse<null> = await response.json();
  if (!response.ok) {
    throw new Error(result.message || "Logout failed");
  }
  return result;
}
