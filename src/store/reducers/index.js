import { combineReducers } from "@reduxjs/toolkit";
import authReducer from "./authReducer";
import contactReducer from "./contactReducer"; 
import appointmentReducer from "./appoitmentReducer";

const rootReducer= combineReducers({
    auth:authReducer,
    contact:contactReducer,
    appointment:appointmentReducer,
});

export default rootReducer;