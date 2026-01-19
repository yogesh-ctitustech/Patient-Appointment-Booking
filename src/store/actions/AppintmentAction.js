import { LOAD_APPOINMENT_FAILURE, LOAD_APPOINMENT_START, LOAD_APPOINMENT_SUCCESS, SCHEDULE_APPOINMENT_FAILURE, SCHEDULE_APPOINMENT_START, SCHEDULE_APPOINMENT_SUCCESS } from "../action-types/AppointmentActionTypes";

 

 export const scheduleAppoinmentStart = (payload) => ({
   type: SCHEDULE_APPOINMENT_START,
   payload: payload,
 });
 
 export const scheduleAppoinmentSuccess = (data) => ({
   type: SCHEDULE_APPOINMENT_SUCCESS,
   payload: data,
 });
 
 export const scheduleAppoinmentFailure = (error) => ({
   type: SCHEDULE_APPOINMENT_FAILURE,
   payload: error,
 });
 
export const loadAppoinmentStart = (payload) => ({
   type: LOAD_APPOINMENT_START,
   payload: payload,
 });
 
 export const loadAppoinmentSuccess = (data) => ({
   type: LOAD_APPOINMENT_SUCCESS,
   payload: data,
 });
 
 export const loadAppoinmentFailure = (error) => ({
   type: LOAD_APPOINMENT_FAILURE,
   payload: error,
 });

