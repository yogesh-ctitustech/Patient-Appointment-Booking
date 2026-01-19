import {
  FORGOT_PASSWORD_FAILURE,
  FORGOT_PASSWORD_START,
  FORGOT_PASSWORD_SUCCESS,
  LOAD_PROFILE_FAILURE,
  LOAD_PROFILE_START,
  LOAD_PROFILE_SUCCESS,
  RESET_PASSWORD_FAILURE,
  RESET_PASSWORD_START,
  RESET_PASSWORD_SUCCESS,
  SIGN_IN_FAILURE,
  SIGN_IN_START,
  SIGN_IN_SUCCESS,
  SIGN_OUT_FAILURE,
  SIGN_OUT_START,
  SIGN_OUT_SUCCESS,
  SIGN_UP_FAILURE,
  SIGN_UP_START,
  SIGN_UP_SUCCESS,
  UPDATE_PROFILE_FAILURE,
  UPDATE_PROFILE_START,
  UPDATE_PROFILE_SUCCESS,
} from "../action-types/AuthActionTypes";

export const signInStart = (user) => ({
  type: SIGN_IN_START,
  payload: user,
});

export const signInSuccess = (data) => ({
  type: SIGN_IN_SUCCESS,
  payload: data,
});

export const signInFailure = (error) => ({
  type: SIGN_IN_FAILURE,
  payload: error,
});

export const signUpStart = (user) => ({
  type: SIGN_UP_START,
  payload: user,
});

export const signUpSuccess = (data) => ({
  type: SIGN_UP_SUCCESS,
  payload: data,
});

export const signUpFailure = (error) => ({
  type: SIGN_UP_FAILURE,
  payload: error,
});

export const signOutStart = (   ) => ({
  type: SIGN_OUT_START,
});

export const signOutSuccess = (data) => ({
  type: SIGN_OUT_SUCCESS,
  payload: data,
});

export const signOutFailure = (error) => ({
  type: SIGN_OUT_FAILURE,
  payload: error,
});

export const forgotPasswordStart = (email) => ({
  type: FORGOT_PASSWORD_START,
  payload: email,
});

export const forgotPasswordSuccess = (data) => ({
  type: FORGOT_PASSWORD_SUCCESS,
  payload: data,
});

export const forgotPasswordFailure = (error) => ({
  type: FORGOT_PASSWORD_FAILURE,
  payload: error,
});

export const resetPasswordStart = (user) => ({
  type: RESET_PASSWORD_START,
  payload: user,
});

export const resetPasswordSuccess = (data) => ({
  type: RESET_PASSWORD_SUCCESS,
  payload: data,
});

export const resetPasswordFailure = (error) => ({
  type: RESET_PASSWORD_FAILURE,
  payload: error,
});

export const updateProfileStart = (user) => ({
  type: UPDATE_PROFILE_START,
  payload: user,
});

export const updateProfileSuccess = (data) => ({
  type: UPDATE_PROFILE_SUCCESS,
  payload: data,
});

export const updateProfileFailure = (error) => ({
  type: UPDATE_PROFILE_FAILURE,
  payload: error,
});

export const loadProfileStart = (user) => ({
  type: LOAD_PROFILE_START,
  payload: user,
});

export const loadProfileSuccess = (data) => ({
  type: LOAD_PROFILE_SUCCESS,
  payload: data,
});

export const loadProfileFailure = (error) => ({
  type: LOAD_PROFILE_FAILURE,
  payload: error,
});
