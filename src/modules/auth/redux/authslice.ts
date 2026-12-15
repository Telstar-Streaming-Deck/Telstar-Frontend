import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

import { registerUser as registerApi } from "../api/auth.api";
import type { RegisterRequest, RegisterResponse } from "../api/types";

type AuthState = {
  registeredEmail: string | null;
  isLoading: boolean;
  error: string | null;
  accessToken: string | null;
  resetToken: string | null;
  csrfToken: string | null;
  isAuthenticated: boolean;
  isAuthInitialized: boolean;
};

const initialState: AuthState = {
  registeredEmail: null,
  isLoading: false,
  error: null,
  accessToken: null,
  resetToken: null,
  csrfToken: null,
  isAuthenticated: false,
  isAuthInitialized: false,
};

export const registerUser = createAsyncThunk<
  RegisterResponse,
  RegisterRequest,
  { rejectValue: string }
>("auth/register", async (data, { rejectWithValue }) => {
  try {
    return await registerApi(data);
  } catch (error) {
    return rejectWithValue(
      error instanceof Error ? error.message : "Registration failed",
    );
  }
});

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    clearAuthError: (state) => {
      state.error = null;
    },
    clearRegistration: (state) => {
      state.registeredEmail = null;
      state.error = null;
    },
    setAccessToken: (state, action: PayloadAction<string>) => {
      state.accessToken = action.payload;
      state.isAuthenticated = true;
    },
    clearAccessToken: (state) => {
      state.accessToken = null;
      state.isAuthenticated = false;
    },
    setResetToken: (state, action: PayloadAction<string>) => {
      state.resetToken = action.payload;
    },
    clearResetToken: (state) => {
      state.resetToken = null;
    },
    setCsrfToken: (state, action: PayloadAction<string>) => {
      state.csrfToken = action.payload;
    },
    clearCsrfToken: (state) => {
      state.csrfToken = null;
    },
    setAuthInitialized: (state) => {
      state.isAuthInitialized = true;
    },
    clearAuth: (state) => {
      state.accessToken = null;
      state.csrfToken = null;
      state.resetToken = null;
      state.isAuthenticated = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(registerUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.registeredEmail = action.payload.email;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || "Registration failed";
      });
  },
});

export const {
  clearAuthError,
  clearRegistration,
  setAccessToken,
  clearAccessToken,
  setResetToken,
  clearResetToken,
  setCsrfToken,
  clearCsrfToken,
} = authSlice.actions;

export default authSlice.reducer;
