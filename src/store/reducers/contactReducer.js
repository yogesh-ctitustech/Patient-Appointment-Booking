import {
  CONTACT_START,
  CONTACT_SUCCESS,
  CONTACT_FAILURE,

} from "../action-types/ContactActionTypes";

const initialState = {
  user: {},
  erorr: "",
  loader: false,
  success: false,
};

const contactReducer = (state = initialState, action) => {
  switch (action.type) {
    case CONTACT_START:   
      return {
        ...state,
        user: action.payload,
        loader: true,
      };     
    case CONTACT_SUCCESS:          
      return {
        ...state,
        user: action.payload.user,
        isSignedIn: true,
        loader: false,
        success: true,
      };
    case CONTACT_FAILURE:          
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

export default contactReducer;
