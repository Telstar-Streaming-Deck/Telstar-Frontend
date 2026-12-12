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
} from "./types";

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
    body: JSON.stringify(data),
  });
  const result: ApiResponse<VerifyOtpResponse> = await response.json();
  if (!response.ok) {
    throw new Error(result.message || "OTP verification failed");
  }
  return result.data;
}
