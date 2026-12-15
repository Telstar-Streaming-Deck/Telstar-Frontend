import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

import { registerUser as registerApi, refreshAuth } from "../api/auth.api";
import type {
  RegisterRequest,
  RegisterResponse,
  LoginResponse,
} from "../api/types";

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

export const initializeAuth = createAsyncThunk<
  LoginResponse,
  void,
  { rejectValue: string }
>("auth/initialize", async (_, { rejectWithValue }) => {
  try {
    return await refreshAuth();
  } catch (error) {
    return rejectWithValue(
      error instanceof Error ? error.message : "Session restoration failed",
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
      })
      .addCase(initializeAuth.fulfilled, (state, action) => {
        state.accessToken = action.payload.access;
        state.csrfToken = action.payload.csrf_token;
        state.isAuthenticated = true;
        state.isAuthInitialized = true;
      })
      .addCase(initializeAuth.rejected, (state) => {
        state.accessToken = null;
        state.csrfToken = null;
        state.isAuthenticated = false;
        state.isAuthInitialized = true;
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
  setAuthInitialized,
  clearAuth,
} = authSlice.actions;

export default authSlice.reducer;
