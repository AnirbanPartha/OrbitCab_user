import {createSlice} from '@reduxjs/toolkit';
const initialState = {
  auth_status: '',
  token: null,
  email: null,
  error: null,
  isLoading: true,
  loading: false,
  loginResponse: {},
  OTPVerifyResponse: {},
  resentOtpResponse: {},
  logOutRes: '',
};

const AuthSlice = createSlice({
  name: 'Auth',
  initialState: initialState,
  reducers: {
    tokenRequest(state, action) {
      state.auth_status = action.type;
      state.isLoading = true;
    },
    tokenSuccess(state, action) {
      state.auth_status = action.type;
      state.isLoading = false;
      state.token = action?.payload?.token ?? null;
    },
    tokenFailure(state, action) {
      state.auth_status = action.type;
      state.isLoading = false;
      state.error = action.payload;
    },

    loginRequest(state, action) {
      state.auth_status = action.type;
      state.loading = true;
    },
    loginSuccess(state, action) {
      state.auth_status = action.type;
      state.loginResponse = action.payload;
      state.loading = false;
    },
    loginFailure(state, action) {
      state.auth_status = action.type;
      state.error = action.payload;
      state.loading = false;
    },

    OTPVerifyRequest(state, action) {
      state.auth_status = action.type;
      state.loading = true;
    },
    OTPVerifySuccess(state, action) {
      state.auth_status = action.type;
      state.OTPVerifyResponse = action.payload;
      state.loading = false;
    },
    OTPVerifyFailure(state, action) {
      state.auth_status = action.type;
      state.error = action.payload;
      state.loading = false;
    },

    resentOtpRequest(state, action) {
      state.auth_status = action.type;
      state.loading = true;
    },
    resentOtpSuccess(state, action) {
      state.auth_status = action.type;
      state.loginResponse = action.payload;
      state.loading = false;
    },
    resentOtpFailure(state, action) {
      state.auth_status = action.type;
      state.error = action.payload;
      state.loading = false;
    },

    logOutRequest(state, action) {
      state.auth_status = action.type;
      state.loading = true;
    },
    logOutSuccess(state, action) {
      state.auth_status = action.type;
      state.logOutRes = 'Logout';
      state.loading = false;
    },
    logOutFailure(state, action) {
      state.auth_status = action.type;
      state.error = action.payload;
      state.loading = false;
    },
  },
});

export const {
  tokenRequest,
  tokenSuccess,
  tokenFailure,

  loginRequest,
  loginSuccess,
  loginFailure,

  logOutRequest,
  logOutSuccess,
  logOutFailure,

  OTPVerifyRequest,
  OTPVerifySuccess,
  OTPVerifyFailure,

  resentOtpRequest,
  resentOtpSuccess,
  resentOtpFailure,
} = AuthSlice.actions;
export default AuthSlice.reducer;
