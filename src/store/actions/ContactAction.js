import { CONTACT_FAILURE, CONTACT_START, CONTACT_SUCCESS } from "../action-types/ContactActionTypes";
 

export const contactStart = (payload) => ({
  type: CONTACT_START,
  payload: payload,
});

export const contactSuccess = (data) => ({
  type: CONTACT_SUCCESS,
  payload: data,
});

export const contactFailure = (error) => ({
  type: CONTACT_FAILURE,
  payload: error,
});

