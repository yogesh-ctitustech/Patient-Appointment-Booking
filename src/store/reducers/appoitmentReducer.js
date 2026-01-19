import { LOAD_APPOINMENT_FAILURE, LOAD_APPOINMENT_START, LOAD_APPOINMENT_SUCCESS, SCHEDULE_APPOINMENT_FAILURE, SCHEDULE_APPOINMENT_START, SCHEDULE_APPOINMENT_SUCCESS } from "../action-types/AppointmentActionTypes";

 

const initialState = {
  appointments: [],
  appointment: {},
  erorr: "",
  loader: false,
  success: false,
};

const appointmentReducer = (state = initialState, action) => {
  switch (action.type) {
    case LOAD_APPOINMENT_START:   
      return {
        ...state,
        appointment: action.payload,
        loader: true,
      }; 
    case SCHEDULE_APPOINMENT_START:   
      return {
        ...state,
        appointments: action.payload,
        loader: true,
      };     
    case LOAD_APPOINMENT_SUCCESS:          
      return {
        ...state,
        appointment: action.payload,       
        loader: false,
        success: true,
      };
    case SCHEDULE_APPOINMENT_SUCCESS:          
      return {
        ...state,
        appointments: action.payload,       
        loader: false,
        success: true,
      };  
    case LOAD_APPOINMENT_FAILURE:
    case SCHEDULE_APPOINMENT_FAILURE:            
      return {
        ...state,
        erorr: action.payload,
        loader: false,
        success: false,
      };

    default:
      return state;
  }
};

export default appointmentReducer;
