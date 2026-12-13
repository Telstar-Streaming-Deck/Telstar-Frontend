export type RegisterRequest = {
  email: string;
  password: string;
};

export type RegisterResponse = {
  id: string;
  email: string;
  username: string | null;
  is_verified: boolean;
};

export type LoginRequest = {
  identifier: string;
  password: string;
};

export type LoginResponse = {
  access: string;
  csrf_token: string;
};

export type OtpPurpose = "verify_email" | "password_reset";

export type SendOtpRequest = {
  identifier: string;
  purpose: OtpPurpose;
};

export type VerifyOtpRequest = {
  identifier: string;
  purpose: OtpPurpose;
  otp: string;
};

export type VerifyOtpResponse = {
  verified: boolean;
  access?: string;
  reset_token?: string;
  csrf_token?: string;
};

export type CreateUsernameRequest = {
  username: string;
};

export type CreateUsernameResponse = {
  username: string;
  username_changed_at: string;
};

export type UsernameAvailabilityResponse = {
  username: string;
  available: boolean;
};

export type ApiResponse<T> = {
  success: boolean;
  message: string;
  data: T;
};

export type ResetPasswordRequest = {
  reset_token: string;
  new_password: string;
};

export type TwitchExchangeRequest = {
  code: string;
};

export type TwitchExchangeResponse = {
  access: string;
  csrf_token: string;
  username_required: boolean;
};

export type GoogleExchangeRequest = {
  code: string;
};

export type GoogleExchangeResponse = {
  access: string;
  csrf_token: string;
  username_required: boolean;
};
