import {
  SIGN_IN_FAILURE,
  SIGN_IN_START,
  SIGN_IN_SUCCESS,
  SIGN_UP_FAILURE,
  SIGN_UP_START,
  SIGN_UP_SUCCESS,
  SIGN_OUT_START,
  SIGN_OUT_SUCCESS,
  SIGN_OUT_FAILURE,
  UPDATE_PROFILE_START,
  UPDATE_PROFILE_SUCCESS,
  UPDATE_PROFILE_FAILURE,
  FORGOT_PASSWORD_START,
  FORGOT_PASSWORD_SUCCESS,
  FORGOT_PASSWORD_FAILURE,
  RESET_PASSWORD_START,
  RESET_PASSWORD_SUCCESS,
  RESET_PASSWORD_FAILURE,
  LOAD_PROFILE_START,
  LOAD_PROFILE_SUCCESS,
  LOAD_PROFILE_FAILURE,
} from "../action-types/AuthActionTypes";

const initialState = {
  isSignedIn: false,
  user: {},
  erorr: "",
  loader: false,
  success: false,
};

const authReducer = (state = initialState, action) => {
  switch (action.type) {
    case SIGN_IN_START:
    case SIGN_UP_START: 
    case UPDATE_PROFILE_START:
    case FORGOT_PASSWORD_START:
    case RESET_PASSWORD_START:
      return {
        ...state,
        user: action.payload,
        loader: true,
      };
    case SIGN_OUT_START: 
    case LOAD_PROFILE_START:
       return { ...state, loader: true }; 
    case SIGN_IN_SUCCESS:
    case SIGN_UP_SUCCESS:
    case UPDATE_PROFILE_SUCCESS:
    case LOAD_PROFILE_SUCCESS:          
      return {
        ...state,
        user: action.payload.user,
        isSignedIn: true,
        loader: false,
        success: true,
      };
    case RESET_PASSWORD_SUCCESS:   
    case SIGN_OUT_SUCCESS:
       return {
        ...state,
        user: {},
        isSignedIn: false,
        error: "",
        loader: false,
        success: true,
      }; 
    case FORGOT_PASSWORD_SUCCESS:
        return {
        ...state,
        user: action.payload.message,
        error: "",
        loader: false,
        success: true,
      };
    case SIGN_IN_FAILURE:
    case SIGN_UP_FAILURE:
    case SIGN_OUT_FAILURE:
    case FORGOT_PASSWORD_FAILURE:
    case RESET_PASSWORD_FAILURE:
    case LOAD_PROFILE_FAILURE:
    case UPDATE_PROFILE_FAILURE:          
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

export default authReducer;
