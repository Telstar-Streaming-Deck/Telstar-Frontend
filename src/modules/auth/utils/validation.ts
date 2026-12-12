export const USERNAME_REGEX = /^[a-zA-Z0-9_]{3,30}$/;
export const EMAIL_REGEX = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
export const PASSWORD_REGEX =
  /^(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9\s])\S{8,128}$/;
const PASSWORD_LENGTH_REGEX = /^\S{8,128}$/;
export const MAX_LENGTH = {
  username: 30,
  email: 254,
  identifier: 254,
  password: 128,
} as const;
const EMOJI_REGEX =
  /[\p{Extended_Pictographic}\p{Regional_Indicator}\u200d\u20e3\ufe0e\ufe0f]/gu;

export function stripEmoji(value: string): string {
  return value.replace(EMOJI_REGEX, "");
}

export function containsEmoji(value: string): boolean {
  return stripEmoji(value) !== value;
}
export function sanitizeIdentifier(value: string): string {
  return stripEmoji(value).replace(/\s/g, "");
}
export function sanitizePassword(value: string): string {
  return stripEmoji(value);
}
export const isValidEmail = (v: string) =>
  !containsEmoji(v) && EMAIL_REGEX.test(v);
export const isValidUsername = (v: string) =>
  !containsEmoji(v) && USERNAME_REGEX.test(v);
export const isValidPassword = (v: string) =>
  !containsEmoji(v) && PASSWORD_REGEX.test(v);
export const isValidIdentifier = (v: string) =>
  isValidEmail(v) || isValidUsername(v);
export type PasswordChecks = {
  length: boolean;
  symbol: boolean;
  capital: boolean;
  number: boolean;
};
export function getPasswordChecks(password: string): PasswordChecks {
  return {
    length: !containsEmoji(password) && PASSWORD_LENGTH_REGEX.test(password),
    symbol: /[^A-Za-z0-9\s]/.test(password),
    capital: /[A-Z]/.test(password),
    number: /\d/.test(password),
  };
}
export function isPasswordStrong(password: string): boolean {
  return Object.values(getPasswordChecks(password)).every(Boolean);
}
